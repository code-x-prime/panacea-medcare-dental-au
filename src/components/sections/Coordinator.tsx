/*
 * 03 Meet Stella. Asymmetric editorial introduction, then a ruled contact sheet.
 * Without site.coordinator.photo the portrait panel is typographic: never a stand-in person.
 */
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { FormCta } from "@/components/ui/Cta";
import { Heartbeat } from "@/components/ui/Heartbeat";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/motion";

const c = site.coordinator;
const link = "inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:decoration-brand-teal";

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
      <div aria-hidden className="absolute -right-3 -top-3 bottom-6 left-6 rounded-t-[999px] rounded-b-3xl border border-brand-teal/40 md:-right-5 md:-top-5" />
      <div className="relative aspect-[5/6] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-band shadow-lift sm:aspect-[4/5]">
        {c.photo ? (
          <div className="zoom absolute inset-0">
            <Image src={c.photo} alt={`${c.name}, ${c.title}`} fill sizes="(min-width: 1024px) 440px, 90vw" quality={90} className="object-cover object-[50%_12%]" />
          </div>
        ) : (
          <>
            <Parallax className="absolute inset-0 flex items-center justify-center">
              <span aria-hidden className="select-none text-[13rem] font-extrabold leading-none tracking-tighter text-teal-100 sm:text-[17rem]">{c.name[0]}</span>
            </Parallax>
            <Heartbeat className="absolute inset-x-0 bottom-[18%] h-14 w-full text-white/45" />
          </>
        )}
      </div>
      <p className="absolute -left-1 bottom-8 rounded-r-full border border-line bg-surface py-2.5 pl-4 pr-6 text-sm font-bold text-ink shadow-soft md:-left-6">
        Perth, Western Australia
      </p>
    </div>
  );
}

export function Coordinator() {
  const details: [string, React.ReactNode][] = [
    ["Phone / WhatsApp", <a key="p" href={c.phoneHref} className={`${link} tabular-nums`}>{c.phoneDisplay}</a>],
    ["Email", <a key="e" href={`mailto:${c.email}`} className={`${link} break-all`}><Mail aria-hidden className="mr-2 size-4 shrink-0 text-brand-teal" />{c.email}</a>],
    ["Location", "Perth, Western Australia"],
    ["Availability", <>Morning 10:00 AM – 6:00 PM <span className="font-normal text-muted">({c.timezoneLabel})</span></>],
    ["Response", `Reply within ${c.responseMinutes} minutes`],
  ];
  return (
    <section id="coordinator" aria-labelledby="coordinator-title" className="section overflow-hidden bg-surface-alt">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-12">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              <span aria-hidden className="hidden h-px w-12 bg-brand-teal sm:block" />YOUR PERSONAL CONTACT IN AUSTRALIA
            </p>
            <h2 id="coordinator-title" className="mt-5 !text-[clamp(2.25rem,8vw,4rem)] !font-extrabold !leading-[0.95] !tracking-[-0.05em]">
              Meet <span className="text-brand-teal">{c.name}</span>
            </h2>
            <p className="mt-4 text-lg font-semibold text-muted md:text-xl">{c.title}</p>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed md:text-xl">
              Your <strong className="font-bold text-brand-teal">first point of contact</strong> when exploring dental treatment options in India. {c.name} helps Australian patients navigate their enquiries, understand the <strong className="font-bold text-brand-teal">next steps</strong> and connect with the right support.
            </p>
            <figure className="relative mt-8 max-w-xl border-l-2 border-brand-teal pl-6">
              <blockquote className="text-xl font-semibold leading-snug tracking-tight text-ink md:text-2xl">
                “From your first enquiry to understanding your next steps, you have a familiar point of contact in Australia.”
              </blockquote>
            </figure>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={c.phoneHref} className="btn-teal group"><Phone aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:-rotate-12" />Call {c.name}</a>
              <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary"><WhatsAppIcon /> WhatsApp {c.name}</a>
              <FormCta callback className="link link-arrow justify-center sm:px-3">Request a call</FormCta>
            </div>
          </Reveal>
          <Reveal kind="scale"><Portrait /></Reveal>
        </div>

        <Stagger as="div" className="mt-8 grid gap-x-8 border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1fr_1.4fr_1fr]">
          {details.map(([label, value]) => (
            <StaggerItem as="div" key={label} className="min-w-0 border-b border-line py-4 lg:border-b-0">
              <dl>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</dt>
                <dd className="mt-1 flex min-h-11 flex-wrap items-center gap-x-1 font-bold">{value}</dd>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>

        <details className="group mt-4 border-t border-line pt-2 lg:border-ink/20">
          <summary className="link cursor-pointer list-none">About {c.name}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
          <p className="max-w-[75ch] pt-2 text-muted">{c.bio}</p>
        </details>
      </div>
    </section>
  );
}
