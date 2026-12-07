import { site } from "@/config/site";
import type { ProviderId, TreatmentId } from "@/data/options";

type Props = {
  children: React.ReactNode;
  className?: string;
  provider?: Exclude<ProviderId, "not-sure">;
  treatment?: TreatmentId;
  callback?: boolean;
  event?: "assessment_request" | "quote_request";
  /** Form anchor: the full enquiry form, or the existing-quote form. */
  to?: "enquiry" | "quote";
};

/** A link to a form. The query string works without JavaScript; EnquiryForm intercepts it otherwise. */
export function FormCta({ children, className = "btn-primary", provider, treatment, callback, event = "assessment_request", to = "enquiry" }: Props) {
  const q = new URLSearchParams();
  if (provider) q.set("provider", provider);
  if (treatment) q.set("treatment", treatment);
  if (callback) q.set("callback", "1");
  const query = q.size ? `?${q}` : "";
  return (
    <a href={`${site.pagePath}${query}#${to}`} className={className} data-form={to} data-event={event} data-provider={provider} data-treatment={treatment}>
      {children}
    </a>
  );
}
