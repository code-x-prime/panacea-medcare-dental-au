"use client";
import Link from "next/link";
import { Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { contactMethods, contactTimes, providerOptions, states, timeframes, treatmentOptions } from "@/data/options";
import { fileError, validateForm } from "@/lib/leadSchema";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/utm";

type Variant = "full" | "quote";
type Errors = Record<string, string>;
type Reply = { status: number; body: { ok?: boolean; message?: string; errors?: Errors } | null };

/** XMLHttpRequest rather than fetch, because only it reports upload progress. */
const send = (data: FormData, onProgress: (percent: number) => void) =>
  new Promise<Reply>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/lead");
    xhr.timeout = 90_000;
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      let body: Reply["body"] = null;
      try { body = JSON.parse(xhr.responseText); } catch { /* a proxy error page, for example */ }
      resolve({ status: xhr.status, body });
    };
    xhr.onerror = () => reject("network");
    xhr.ontimeout = () => reject("timeout");
    xhr.send(data);
  });

/**
 * The one enquiry form: fields, placeholders and layout are edited here for every place it appears.
 * `variant` only changes the anchor it answers to, the submit label and the tracked event.
 */
export function EnquiryForm({ variant }: { variant: Variant }) {
  const full = variant === "full";
  const id = (n: string) => `${variant}-${n}`;
  const ref = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [callback, setCallback] = useState(false);
  const [progress, setProgress] = useState(0);
  const [picked, setPicked] = useState<File | null>(null);
  const sending = useRef(false);

  useEffect(() => {
    const prefill = (provider?: string | null, treatment?: string | null, wantsCall?: boolean) => {
      const form = ref.current!;
      const set = (name: string, value: string) => {
        const el = form.elements.namedItem(name) as HTMLSelectElement | null;
        if (el && [...el.options].some((o) => o.value === value)) el.value = value;
      };
      if (provider) set("provider", provider);
      if (treatment) set("treatment", treatment);
      if (wantsCall) { setCallback(true); set("contactMethod", "Phone call"); }
    };

    const q = new URLSearchParams(window.location.search);
    if (full || window.location.hash === "#quote") prefill(q.get("provider"), q.get("treatment"), q.get("callback") === "1");

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>(`a[data-form="${full ? "enquiry" : "quote"}"]`);
      if (!a || e.metaKey || e.ctrlKey || !ref.current) return;
      e.preventDefault();
      const params = new URL(a.href).searchParams;
      prefill(params.get("provider"), params.get("treatment"), params.get("callback") === "1");
      // On phones the intro above the form can fill more than a screen, so then go to the form itself.
      const section = document.getElementById(full ? "enquiry" : "quote");
      const gap = ref.current.getBoundingClientRect().top - (section?.getBoundingClientRect().top ?? 0);
      (gap > window.innerHeight * 0.6 ? ref.current : section)?.scrollIntoView();
      ref.current.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [full]);

  const showErrors = (next: Errors) => {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) ref.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return; // blocks a double submit before the button re-renders
    const data = new FormData(e.currentTarget);
    const { lead, errors: found } = validateForm(data);
    if (!lead) { setMessage("Please check the highlighted fields."); showErrors(found); return; }
    data.set("attribution", JSON.stringify(getAttribution()));
    sending.current = true;
    setBusy(true); setMessage(""); setErrors({}); setProgress(0);
    const failed = (text: string, fields: Errors = {}) => {
      sending.current = false;
      setBusy(false); setMessage(text); showErrors(fields);
    };
    const retry = `Please try again, or call ${site.coordinator.phoneDisplay}.`;
    try {
      const res = await send(data, setProgress);
      if (res.status >= 300 || !res.body?.ok) { failed(res.body?.message ?? `We could not send your enquiry. ${retry}`, res.body?.errors); return; }
    } catch (err) {
      failed(err === "timeout" ? `This is taking too long. Check your connection. ${retry}` : `${navigator.onLine ? "Something went wrong." : "You appear to be offline."} ${retry}`);
      return;
    }
    const params = { provider: lead.provider ?? "not-sure", treatment: lead.treatment, section_id: full ? "enquiry" : "quote" };
    track("form_submit", params);
    track(full ? "assessment_request" : "quote_request", params);
    sessionStorage.setItem("pm_submitted", "1");
    router.push("/thank-you");
  }

  const a11y = (name: string) => ({
    id: id(name), name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-error`) : undefined,
  });
  const error = (name: string) => errors[name] && <p id={id(`${name}-error`)} className="animate-shake mt-1 text-sm font-bold text-error">{errors[name]}</p>;
  const group = (title: string) => (
    <p className="mt-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-teal after:h-px after:flex-1 after:bg-line @lg:col-span-2">{title}</p>
  );
  const star = <span aria-hidden className="text-error"> *</span>;

  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={id(name)} className="font-bold">{label}{props.required !== false && star}</label>
      <input {...a11y(name)} className="field" required {...props} />
      {error(name)}
    </div>
  );
  const select = (name: string, label: string, options: [string, string][], required = true, placeholder = "Select…") => (
    <div>
      <label htmlFor={id(name)} className="font-bold">{label}{required ? star : <span className="font-normal text-muted"> (optional)</span>}</label>
      <select {...a11y(name)} className="field" required={required} defaultValue="" onChange={name === "provider" ? (e) => e.target.value && track("provider_selected", { provider: e.target.value }) : undefined}>
        <option value="">{placeholder}</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {error(name)}
    </div>
  );
  const same = (list: readonly string[]) => list.map((v) => [v, v] as [string, string]);
  const checkbox = (name: string, label: React.ReactNode) => (
    <div>
      <label className="flex min-h-11 cursor-pointer items-start gap-3">
        <input type="checkbox" {...a11y(name)} className="mt-1 size-5 shrink-0 accent-brand-teal" />
        <span className="text-sm">{label}</span>
      </label>
      {error(name)}
    </div>
  );

  return (
    <div className="@container">
    <form ref={ref} onSubmit={submit} noValidate tabIndex={-1} data-lead-form aria-label={full ? "Dental assessment enquiry" : "Existing dental quote enquiry"} className="mt-6 scroll-mt-24 grid grid-cols-[minmax(0,1fr)] gap-4 text-ink @lg:grid-cols-2">
      <input type="hidden" name="variant" value={variant} />
      {callback && <input type="hidden" name="callback" value="1" />}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {callback && <p role="status" className="rounded-lg bg-teal-100 p-3 font-bold @lg:col-span-2">Callback requested. Add your phone number and the best time to call.</p>}

      {group("Contact")}
      {input("name", "Full name", { autoComplete: "name", placeholder: "e.g. Jane Smith" })}
      {input("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
      {input("phone", "Phone with country code", { type: "tel", autoComplete: "tel", placeholder: "+61 400 000 000" })}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @xs:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] @xs:gap-3">
        {select("state", "State / territory", same(states), true, "Select state")}
        {input("postcode", "Postcode", { inputMode: "numeric", maxLength: 4, autoComplete: "postal-code", placeholder: "e.g. 6069" })}
      </div>
      {group("Treatment")}
      {select("treatment", "Treatment required", Object.entries(treatmentOptions), true, "Select a treatment")}
      {select("provider", "Preferred provider", Object.entries(providerOptions), true, "Select a provider")}
      {select("timeframe", "Expected treatment timeframe", same(timeframes), true, "Select a timeframe")}

      <fieldset className="min-w-0" aria-describedby={errors.hasQuote ? id("hasQuote-error") : undefined}>
        <legend className="font-bold">Existing Australian dental quotation?{star}</legend>
        <div className="mt-1.5 grid grid-cols-2 gap-3">
          {["yes", "no"].map((v) => (
            <label key={v} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-muted/60 px-3.5 has-[:checked]:border-brand-teal has-[:checked]:bg-teal-50">
              <input type="radio" name="hasQuote" value={v} required className="size-5 accent-brand-teal" /> {v === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
        {error("hasQuote")}
      </fieldset>

      {select("contactMethod", "Preferred contact method", same(contactMethods), false, "No preference")}
      {select("contactTime", "Preferred contact time", same(contactTimes), false, "No preference")}
        <div className="@lg:col-span-2">
          <label htmlFor={id("description")} className="font-bold">Short description <span className="font-normal text-muted">(optional)</span></label>
          <textarea {...a11y("description")} rows={4} maxLength={1500} className="field" placeholder="Tell us about your dental concern or the treatment you are considering" />
          {error("description")}
        </div>
      <div className="rounded-2xl border-2 border-dashed border-brand-teal/40 bg-surface-alt p-4 @lg:col-span-2">
        <Upload aria-hidden className="mb-2 size-6 text-brand-teal" />
        <label htmlFor={id("file")} className="font-bold">Quotation, dental reports or treatment plan <span className="font-normal text-muted">(optional; PDF, JPG or PNG, up to 4 MB)</span></label>
        <input type="file" {...a11y("file")} onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          const problem = fileError(f);
          setPicked(problem ? null : f);
          setErrors((now) => { const next = { ...now }; delete next.file; return problem ? { ...next, file: problem } : next; });
        }} accept=".pdf,.jpg,.jpeg,.png" className="field min-w-0 py-2.5 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-teal-100 file:px-4 file:py-1.5 file:font-bold file:text-teal-900" />
        {picked && <p className="mt-2 break-all text-sm font-semibold text-brand-teal">✓ {picked.name} ({(picked.size / 1024 / 1024).toFixed(2)} MB) ready to upload</p>}
        {error("file")}
      </div>

      {group("Consent")}
      <div className="space-y-2 @lg:col-span-2">
        <p className="text-sm text-muted">Documents you submit are used only to respond to your enquiry and coordinate a review. They are not shared with a provider without your consent. A comparison is not a guarantee of equivalent treatment or savings.</p>
        {checkbox("consent", <>I agree that Panacea Medcare may use the information I provide, including any health information, to respond to me and coordinate my assessment. <Link href="/privacy-policy" target="_blank" className="underline">Privacy policy</Link> (required)</>)}
        {checkbox("consentShare", "I consent to my health information and documents being shared with the selected dental provider in India for review. (Required if you choose a provider or upload a file.)")}
        {checkbox("marketing", "I would like to receive marketing updates from Panacea Medcare. (optional)")}
      </div>

      <div className="@lg:col-span-2">
        <p role="alert" className="font-bold text-error">{message}</p>
        {busy && (
          <div className="mb-3" role="status">
            <div className="flex justify-between text-sm font-bold text-brand-teal">
              <span>{progress < 100 ? (picked ? "Uploading your document…" : "Sending your enquiry…") : "Almost done, please wait…"}</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div role="progressbar" aria-label="Upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="mt-1 h-2 overflow-hidden rounded-full bg-teal-100">
              <div className="h-full rounded-full bg-brand-teal transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
        <button type="submit" disabled={busy} aria-busy={busy} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
          {busy && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {busy ? "Sending…" : full ? "SUBMIT MY DENTAL ENQUIRY" : "REQUEST MY QUOTE ASSESSMENT"}
        </button>
      </div>
    </form>
    </div>
  );
}
