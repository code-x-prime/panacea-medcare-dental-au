import { z } from "zod";
import { contactMethods, contactTimes, providerOptions, states, timeframes, treatmentOptions, type ProviderId, type TreatmentId } from "@/data/options";

export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const keys = <T extends string>(o: Record<T, string>) => Object.keys(o) as [T, ...T[]];
const optionalEnum = <T extends readonly [string, ...string[]]>(v: T) => z.enum(v).or(z.literal("")).optional();

export const leadSchema = z
  .object({
    variant: z.enum(["full", "quote"]),
    name: z.string().trim().min(2, "Enter your full name").max(100),
    email: z.string().trim().max(150).pipe(z.email("Enter a valid email address")),
    phone: z.string().trim().regex(/^\+\d[\d ()-]{7,18}$/, "Include the country code, for example +61 400 000 000"),
    state: z.enum(states, "Select your state or territory"),
    postcode: z.string().trim().regex(/^\d{4}$/, "Enter a 4-digit postcode"),
    treatment: z.enum(keys<TreatmentId>(treatmentOptions), "Select a treatment"),
    provider: z.enum(keys<ProviderId>(providerOptions), "Select a provider option").optional(),
    timeframe: optionalEnum(timeframes),
    hasQuote: z.enum(["yes", "no"], "Choose yes or no"),
    description: z.string().trim().max(1500, "Keep this under 1500 characters").optional(),
    contactMethod: optionalEnum(contactMethods),
    contactTime: optionalEnum(contactTimes),
    callback: z.string().optional(),
    consent: z.literal("on", "Please tick this box so we can respond to you"),
    consentShare: z.literal("on").optional(),
    marketing: z.literal("on").optional(),
    hasFile: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (!v.provider) ctx.addIssue({ code: "custom", path: ["provider"], message: "Select a provider option" });
    if (!v.timeframe) ctx.addIssue({ code: "custom", path: ["timeframe"], message: "Select a timeframe" });
    const namedProvider = v.provider && v.provider !== "not-sure";
    if ((v.hasFile || namedProvider) && !v.consentShare)
      ctx.addIssue({ code: "custom", path: ["consentShare"], message: "Consent is needed to share your information with the provider" });
  });

export type Lead = z.infer<typeof leadSchema>;

export function fileError(file: File | null): string | null {
  if (!file || !file.size) return null;
  if (!FILE_TYPES.includes(file.type)) return "Upload a PDF, JPG or PNG file";
  if (file.size > MAX_FILE_BYTES) return "The file must be 4 MB or smaller";
  return null;
}

/** Used by both browser and server so the rules cannot drift apart. */
export function validateForm(data: FormData) {
  const entry = data.get("file");
  const file = entry instanceof File && entry.size > 0 ? entry : null;
  const values = Object.fromEntries([...data.entries()].filter(([, v]) => typeof v === "string"));
  const parsed = leadSchema.safeParse({ ...values, hasFile: Boolean(file) });
  const errors: Record<string, string> = {};
  if (!parsed.success) for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
  const fe = fileError(file);
  if (fe) errors.file = fe;
  return { lead: parsed.success && !fe ? parsed.data : null, errors, file };
}
