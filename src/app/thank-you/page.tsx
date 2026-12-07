import type { Metadata } from "next";
import Link from "next/link";
import { site, hoursText, whatsappHref } from "@/config/site";
import { Conversion } from "./Conversion";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

export default function ThankYou() {
  const c = site.coordinator;
  return (
    <div className="wrap section max-w-3xl">
      <svg aria-hidden="true" viewBox="0 0 52 52" className="size-20 text-success" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="26" cy="26" r="24" /><path className="check-draw [animation:draw_.6s_.2s_var(--ease-premium)_forwards] [stroke-dasharray:40] [stroke-dashoffset:40]" d="M15 27l7 7 15-16" />
      </svg>
      <h1 className="mt-6">Enquiry received</h1>
      <p className="mt-4">Thank you for contacting Panacea Medcare. Your enquiry has been received. Our Australian Patient Coordinator will contact you within the stated response timeframe.</p>
      <p className="mt-3 text-muted">{c.name} aims to respond within {c.responseMinutes} minutes during {hoursText}.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={c.phoneHref} className="btn-teal">Call {c.phoneDisplay}</a>
        <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary">WhatsApp {c.name}</a>
        <Link href={site.pagePath} className="link">Back to the page</Link>
      </div>
      <Conversion />
    </div>
  );
}
