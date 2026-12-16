import { randomUUID } from "node:crypto";
import { validateForm, MAX_FILE_BYTES } from "@/lib/leadSchema";
import { fileStore, type LeadRecord } from "@/lib/leadStore";
import { sendMail } from "@/lib/mail";
import { uploadToR2 } from "@/lib/r2";
import { leadEmail } from "@/lib/leadEmail";
import { rateLimited } from "@/lib/rateLimit";
import { providerOptions, treatmentOptions } from "@/data/options";

export const runtime = "nodejs";

const MAGIC: Record<string, { ext: string; bytes: number[] }> = {
  "application/pdf": { ext: "pdf", bytes: [0x25, 0x50, 0x44, 0x46] },
  "image/jpeg": { ext: "jpg", bytes: [0xff, 0xd8, 0xff] },
  "image/png": { ext: "png", bytes: [0x89, 0x50, 0x4e, 0x47] },
};

const fail = (status: number, message: string, errors?: Record<string, string>) => Response.json({ ok: false, message, errors }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) return fail(429, "Too many attempts. Please try again later or call us.");
  if (Number(request.headers.get("content-length") || 0) > MAX_FILE_BYTES + 100_000) return fail(413, "The file is too large.");

  const data = await request.formData().catch(() => null);
  if (!data) return fail(400, "We could not read the form.");
  if (data.get("website")) return Response.json({ ok: true }); // honeypot

  const { lead, errors, file } = validateForm(data);
  if (!lead) return fail(422, "Please check the highlighted fields.", errors);

  let upload: { name: string; bytes: Buffer } | undefined;
  const id = randomUUID();
  if (file) {
    const bytes = Buffer.from(await file.arrayBuffer());
    const kind = MAGIC[file.type];
    if (!kind.bytes.every((b, i) => bytes[i] === b)) return fail(422, "Please check the highlighted fields.", { file: "That file does not look like a valid PDF, JPG or PNG" });
    upload = { name: `${id}.${kind.ext}`, bytes };
  }

  let attribution: Record<string, string> = {};
  try {
    const raw = JSON.parse(String(data.get("attribution") || "{}"));
    attribution = Object.fromEntries(
      Object.entries(raw).filter(([k]) => /^(utm_(source|medium|campaign|term|content)|gclid)$/.test(k)).map(([k, v]) => [k, String(v).slice(0, 200)]),
    );
  } catch { /* ignore malformed attribution */ }

  const record: LeadRecord = {
    id,
    createdAt: new Date().toISOString(),
    attribution,
    sourceCampaign: attribution.utm_campaign || (attribution.gclid ? "google-ads" : "direct"),
    treatment: treatmentOptions[lead.treatment],
    provider: providerOptions[lead.provider ?? "not-sure"],
    state: lead.state,
    hasQuote: lead.hasQuote,
    consent: { respond: true, shareWithProvider: lead.consentShare === "on", marketing: lead.marketing === "on" },
    followUpStatus: "new",
    contact: {
      name: lead.name, email: lead.email, phone: lead.phone, postcode: lead.postcode,
      timeframe: lead.timeframe, contactMethod: lead.contactMethod, contactTime: lead.contactTime,
      description: lead.description, callbackRequested: lead.callback ? "yes" : "no", form: lead.variant,
    },
    uploadFile: upload?.name,
  };

  // The document also goes to R2. A failure there is not fatal: the file is still attached to the email.
  let link: string | null = null;
  if (upload && file) {
    link = await uploadToR2(`dental-leads/${id}/${randomUUID()}.${MAGIC[file.type].ext}`, upload.bytes, file.type)
      .catch(() => (console.error(`[lead ${id}] document upload failed`), null));
  }

  // Succeed if the lead is kept in at least one place. Never log lead content.
  const stored = await fileStore.save(record, upload).then(() => true, () => (console.error(`[lead ${id}] storage failed`), false));
  const c = record.contact;
  const yesNo = (v: boolean) => (v ? "Yes" : "No");
  const email = leadEmail({
    title: lead.callback ? "New callback request" : lead.variant === "quote" ? "New quote comparison request" : "New dental assessment enquiry",
    reference: id.slice(0, 8),
    sections: [
      { heading: "Contact", rows: [["Name", c.name], ["Phone", c.phone], ["Email", c.email], ["State / postcode", `${record.state} ${c.postcode}`], ["Preferred contact", c.contactMethod], ["Preferred time", c.contactTime]] },
      { heading: "Treatment", rows: [["Treatment", record.treatment], ["Provider", record.provider], ["Timeframe", c.timeframe], ["Australian quote", record.hasQuote === "yes" ? "Yes" : "No"], ["Description", c.description]] },
      { heading: "Consent", rows: [["Respond to enquiry", "Yes"], ["Share with provider", yesNo(record.consent.shareWithProvider)], ["Marketing", yesNo(record.consent.marketing)]] },
      { heading: "Source", rows: [["Campaign", record.sourceCampaign], ["Received", new Date(record.createdAt).toLocaleString("en-AU", { timeZone: "Australia/Perth" }) + " (Perth)"]] },
    ],
    file: upload && { name: upload.name, link },
  });
  const mailed = await sendMail({
    subject: `New dental enquiry (${record.state}) ${id.slice(0, 8)}`,
    replyTo: lead.email,
    ...email,
    attachment: upload && { filename: upload.name, content: upload.bytes },
  }).catch(() => (console.error(`[lead ${id}] email failed`), false));

  if (!mailed) console.warn(`[lead ${id}] not emailed. Set RESEND_API_KEY or SMTP_* plus FROM_EMAIL.`);
  if (!stored && !mailed) return fail(500, "We could not receive your enquiry. Please call or WhatsApp us.");
  return Response.json({ ok: true });
}
