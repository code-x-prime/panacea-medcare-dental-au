import nodemailer from "nodemailer";

export type Mail = { subject: string; text: string; html?: string; replyTo: string; attachment?: { filename: string; content: Buffer } };

/** Resend if RESEND_API_KEY is set, otherwise SMTP. Returns false when neither is configured. */
export async function sendMail({ subject, text, html, replyTo, attachment }: Mail): Promise<boolean> {
  const { RESEND_API_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER } = process.env;
  const SMTP_PASS = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;
  const LEAD_FROM_EMAIL = process.env.LEAD_FROM_EMAIL || process.env.FROM_EMAIL;
  const to = process.env.LEAD_TO_EMAIL || "care@panaceamedcare.com";
  const from = LEAD_FROM_EMAIL || SMTP_USER;

  if (RESEND_API_KEY && from) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to, subject, text, html, reply_to: replyTo,
        attachments: attachment && [{ filename: attachment.filename, content: attachment.content.toString("base64") }],
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return true;
  }
  if (SMTP_HOST && from) {
    const port = Number(SMTP_PORT || 587);
    await nodemailer
      .createTransport({ host: SMTP_HOST, port, secure: port === 465, connectionTimeout: 15_000, socketTimeout: 30_000, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined })
      .sendMail({ from: { name: "Panacea Medcare Website", address: from }, to, subject, text, html, replyTo, attachments: attachment && [attachment] });
    return true;
  }
  return false;
}
