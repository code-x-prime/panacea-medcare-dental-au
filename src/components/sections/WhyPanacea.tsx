/*
 * 17 Why Panacea Medcare: a brand story. One dominant photo, six benefits set as editorial entries
 * of different weights, then a contact strip. Contact facts come from config/site.ts.
 */
import { Icon, type IconName } from "@/components/ui/Icon";
import Image from "next/image";
import { media } from "@/data/media";
import { site, whatsappHref, hoursText, responsePromise } from "@/config/site";
import { FormCta } from "@/components/ui/Cta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ImageReveal, Reveal } from "@/components/motion";

const c = site.coordinator;
const small = "text-xs font-bold uppercase tracking-[0.14em]";
const h3 = "!font-extrabold !leading-snug !tracking-[-0.03em]";

function Entry({ n, icon, title, children, className = "", delay = 0 }: { n: string; icon: IconName; title: string; children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={`border-t-2 border-brand-teal pt-5 ${className}`}>
      <div className="flex items-center justify-between gap-3"><span className="icon-tile"><Icon name={icon} size={36} /></span><p aria-hidden className="text-sm font-extrabold text-brand-teal">{n}</p></div>
      <h3 className={`${h3} mt-2 !text-xl md:!text-2xl`}>{title}</h3>
      <div className="mt-3 text-muted">{children}</div>
    </Reveal>
  );
}

export function WhyPanacea() {
  return (
    <section id="why-panacea" aria-labelledby="why-panacea-title" className="section overflow-hidden bg-surface">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className={`${small} text-brand-teal`}>THE PANACEA DIFFERENCE</p>
            <h2 id="why-panacea-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.05] !tracking-[-0.045em]">Personal Support for <span className="text-brand-teal">Your Dental Journey</span></h2>
          </div>
          <div className="lg:pb-2">
            <p className="text-muted md:text-[1.0625rem]">Panacea Medcare helps Australian patients explore selected dental treatment options in India through personalised coordination, clear information and a familiar point of contact in Australia.</p>
            <p className="mt-3 text-sm font-semibold">We coordinate. Clinical decisions and treatment remain with the treating dental professionals.</p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <figure className="lg:sticky lg:top-28 lg:self-start">
            <ImageReveal>
              <div className="zoom relative aspect-[4/3] overflow-hidden rounded-3xl rounded-tl-[6rem] bg-teal-100 shadow-soft md:rounded-tl-[10rem] lg:aspect-[5/6]">
                <Image src={media.artemisTeamChair.src} alt={media.artemisTeamChair.alt} fill sizes="(min-width: 1024px) 680px, 100vw" placeholder="blur" className="object-cover" />
              </div>
            </ImageReveal>
            <figcaption className="mt-2 text-xs font-semibold text-muted">Dental department, Artemis Hospitals, Gurugram, Delhi NCR</figcaption>
          </figure>

          <Reveal className="on-dark self-start rounded-3xl rounded-br-[5rem] bg-band p-6 text-white md:p-7">
            <p aria-hidden className="text-sm font-extrabold text-teal-100">01</p>
            <h3 className={`${h3} mt-2 !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Your Point of Contact in Australia</h3>
            <p className="mt-4 text-teal-100 md:text-[1.0625rem]">Connect with {c.name}, our Australian Patient Coordinator, for assistance with your enquiry and the next steps.</p>
            <ul className="mt-6">
              {["Based in Perth, Australia", "Contact by phone, WhatsApp or email", `Available: ${hoursText}`, responsePromise].map((x) => (
                <li key={x} className="border-t border-white/20 py-3 font-semibold">{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-12">
          <Entry icon="hospital" n="02" title="Selected Dental Provider Options" className="md:col-span-7">
            <p>Explore dental treatment options through our selected providers in Gurugram, Delhi NCR, India.</p>
            <ul className="mt-4">
              {[[site.providers.artemisName, "#artemis"], ["Kapoor's Safe Hands Dental & Healthcare Centre", "#kapoor"]].map(([name, href]) => (
                <li key={href} className="border-t border-line"><a href={href} className="link link-arrow flex min-h-12 items-center !text-ink md:text-[1.0625rem]">{name}</a></li>
              ))}
            </ul>
          </Entry>
          <Entry icon="imaging" n="03" title="Individual Treatment Enquiries" delay={0.1} className="md:col-span-5">
            <p>Every enquiry is different. Share your requirements and available dental information so your enquiry can be considered individually.</p>
          </Entry>
          <Entry icon="compare" n="04" title="Clear Treatment Cost Information" className="md:col-span-4">
            <p>Explore indicative treatment estimates and understand the information available before deciding how to proceed.</p>
          </Entry>
          <Entry icon="explore" n="05" title="Support Without Pressure" delay={0.08} className="md:col-span-4 md:mt-6">
            <p>Explore your options at your own pace. You are not obligated to proceed with a provider or treatment after making an enquiry.</p>
          </Entry>
          <Entry icon="coordination" n="06" title="A Connected Patient Journey" delay={0.16} className="md:col-span-4 md:mt-10">
            <p>From your first enquiry to understanding provider options and next steps, Panacea Medcare helps keep the process organised and easier to navigate, including practical arrangements where agreed and available.</p>
          </Entry>
        </div>

        <Reveal className="mt-8 rounded-3xl bg-surface-alt p-6 md:p-7">
          <p className={`${small} text-brand-teal`}>Your first point of contact in Australia</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[4fr_8fr] lg:items-center">
            <h3 className={`${h3} !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>{c.name}<span className="block text-base font-semibold tracking-normal text-muted">Australian Patient Coordinator</span></h3>
            <dl className="grid gap-4 md:grid-cols-3">
              {[
                ["Phone", <a key="p" href={c.phoneHref} className="link">{c.phoneDisplay}</a>],
                ["Email", <a key="e" href={`mailto:${c.email}`} className="link break-all">{c.email}</a>],
                ["Location", "Perth, Australia"],
              ].map(([k, v]) => (
                <div key={k as string} className="border-t border-line pt-3">
                  <dt className={`${small} text-muted`}>{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={c.phoneHref} className="btn-secondary">CONTACT OUR COORDINATOR</a>
            <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary"><WhatsAppIcon /> WhatsApp {c.name}</a>
          </div>
        </Reveal>

        <Reveal className="mt-8 text-center">
          <h3 className={`${h3} !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Ready to Explore Your Dental Options?</h3>
          <p className="mx-auto mt-3 max-w-[56ch] text-muted md:text-[1.0625rem]">Start with a conversation and understand the options available for your individual requirements.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href={c.phoneHref} className="btn-primary">SPEAK TO OUR AUSTRALIAN COORDINATOR</a>
            <FormCta className="btn-secondary">REQUEST MY DENTAL ASSESSMENT</FormCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
