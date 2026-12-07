import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";

export const metadata: Metadata = { title: "Cookie Policy", robots: { index: false } };

// TODO(client): this describes what the site's code does. Have it legally reviewed before launch,
// and update it if tags are added (for example through Google Tag Manager).
const stored = [
  ["pm_consent", "Remembers whether you accepted or declined optional cookies.", "Until you clear your browser data"],
  ["pm_attribution", "If you arrive from an advertisement or campaign link, keeps the campaign details so they can be sent with your enquiry.", "Until you close the tab"],
  ["pm_submitted", "Notes that a form was just sent, so the thank-you page counts it only once.", "Until the thank-you page opens, or you close the tab"],
];

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 border-t border-line pt-6">
      <h2 className="!text-2xl !font-extrabold !tracking-[-0.03em]">{title}</h2>
      <div className="mt-3 space-y-3 text-muted">{children}</div>
    </section>
  );
}

export default function Page() {
  const { email, phoneDisplay, phoneHref, address } = site.coordinator;
  return (
    <div className="wrap section max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal">Legal</p>
      <h1 className="mt-3">Cookie Policy</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 7 December 2026</p>
      <p className="mt-5 text-lg">This policy explains how the {site.brand.name} website uses cookies and similar browser storage, and the choices you have.</p>

      <Part title="What are cookies?">
        <p>Cookies are small text files that a website can save on your device. Browser storage works in a similar way: it lets a website remember information in your browser.</p>
      </Part>

      <Part title="Storage this website needs">
        <p>The website uses the following browser storage to work as you expect.</p>
        <dl>
          {stored.map(([name, use, life]) => (
            <div key={name} className="border-t border-line py-4">
              <dt className="break-words font-bold text-ink">{name}</dt>
              <dd className="mt-1">{use}</dd>
              <dd className="mt-1 text-sm font-semibold">Kept: {life}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Optional analytics and advertising cookies">
        <p>We may use Google Analytics, Google Ads and Google Tag Manager to understand how the website is used and to measure our advertising. Analytics and advertising cookies are switched off unless you choose Accept.</p>
        <p>If you decline, or have not chosen yet, these Google tools may still receive limited signals that do not use cookies.</p>
        <p>We do not send your name, phone number, email address, dental records or health details to these analytics or advertising tools.</p>
        <p>Google handles information under its own <a href="https://policies.google.com/privacy" target="_blank" rel="noopener" className="underline">privacy policy</a>.</p>
      </Part>

      <Part title="Links to other services">
        <p>If you follow a link to another service, such as WhatsApp, that service’s own cookie and privacy terms apply.</p>
      </Part>

      <Part title="Your choices">
        <p>You can change your choice at any time. You can also block or delete cookies and site data in your browser settings.</p>
        <p className="font-bold text-ink"><CookieSettingsButton /></p>
      </Part>

      <Part title="Contact us">
        <p>Questions about this policy can be sent to <a href={`mailto:${email}`} className="break-all underline">{email}</a> or discussed by phone on <a href={phoneHref} className="underline">{phoneDisplay}</a>.</p>
        <p>{site.brand.name}, {address}</p>
        <p>See also our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
      </Part>

      <p className="mt-6"><Link href={site.pagePath} className="link">Back to the main page</Link></p>
    </div>
  );
}
