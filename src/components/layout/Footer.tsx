import Link from "next/link";
import { site, whatsappHref, hoursText } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "@/components/ui/Logo";
import { CookieSettingsButton } from "./CookieConsent";

const p = site.pagePath;
const explore = [["About Panacea Medcare", `${p}#why-panacea`], ["Contact", `${p}#coordinator`], ["Provider information", `${p}#providers`]];
const legal = [["Privacy Policy", "/privacy-policy"], ["Cookie Policy", "/cookie-policy"], ["Terms and Conditions", "/terms"], ["Medical Disclaimer", "/medical-disclaimer"]];

export function Footer() {
  const c = site.coordinator;
  const a = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  const head = "mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-teal";
  const list = (items: string[][]) => items.map(([label, href]) => <li key={label}><Link href={href} className={a}>{label}</Link></li>);
  return (
    <footer id="footer" className="border-t border-line bg-surface-alt pb-28 pt-8 text-muted lg:pb-10">
      <div className="wrap">
        <div className="flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className={head}>{c.name}, {c.title}</p>
            <a href={c.phoneHref} className="inline-flex min-h-12 items-center text-[clamp(1.625rem,3vw,2.25rem)] font-extrabold tracking-[-0.04em] text-ink underline-offset-8 hover:underline">{c.phoneDisplay}</a>
            <p>{hoursText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary"><WhatsAppIcon /> WhatsApp {c.name}</a>
            <a href={`mailto:${c.email}`} className="btn-secondary min-w-0 break-all">{c.email}</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 pt-6 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo className="w-[220px]" sizes="220px" />
            <p className="mt-4 font-bold text-ink">{site.brand.name}</p>
            <p>{site.brand.tagline}</p>
            {/* TODO(client): company details (legal entity name, ABN / registration number). */}
          </div>
          <nav aria-label="Footer"><p className={head}>Explore</p><ul>{list(explore)}</ul></nav>
          <nav aria-label="Legal"><p className={head}>Legal</p><ul>{list(legal)}<li><CookieSettingsButton /></li></ul></nav>
          <address className="col-span-2 not-italic lg:col-span-1"><p className={head}>Perth office</p><p className="max-w-[32ch]">{c.address}</p></address>
        </div>
        <p className="mt-6 border-t border-line pt-6 text-sm">
          Panacea Medcare coordinates enquiries and access to providers but does not independently diagnose or prescribe dental treatment.
        </p>
      </div>
    </footer>
  );
}
