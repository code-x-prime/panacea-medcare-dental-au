/*
 * Shared layout for the legal pages.
 * TODO(client): every legal page is a draft written from the site's content and code. It needs legal
 * review, plus the legal entity name, ABN, data retention period and governing law.
 */
import Link from "next/link";
import { site } from "@/config/site";

const others = [["Privacy Policy", "/privacy-policy"], ["Cookie Policy", "/cookie-policy"], ["Terms and Conditions", "/terms"], ["Medical Disclaimer", "/medical-disclaimer"]];

export type LegalSection = [title: string, body: React.ReactNode];

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  const { email, phoneDisplay, phoneHref, address } = site.coordinator;
  const all: LegalSection[] = [
    ...sections,
    ["Contact us", <>
      <p>Email <a href={`mailto:${email}`} className="break-all underline">{email}</a> or call <a href={phoneHref} className="underline">{phoneDisplay}</a>.</p>
      <p>{site.brand.name}, {address}</p>
    </>],
  ];
  return (
    <div className="wrap section max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal">Legal</p>
      <h1 className="mt-3">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 7 December 2026</p>
      <p className="mt-5 text-lg">{intro}</p>
      {all.map(([heading, body]) => (
        <section key={heading} className="mt-6 border-t border-line pt-6">
          <h2 className="!text-2xl !font-extrabold !tracking-[-0.03em]">{heading}</h2>
          <div className="mt-3 space-y-3 text-muted [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">{body}</div>
        </section>
      ))}
      <nav aria-label="Other legal pages" className="mt-6 flex flex-wrap gap-x-6 border-t border-line pt-4">
        {others.filter(([t]) => t !== title).map(([t, href]) => <Link key={href} href={href} className="link">{t}</Link>)}
        <Link href={site.pagePath} className="link">Back to the main page</Link>
      </nav>
    </div>
  );
}
