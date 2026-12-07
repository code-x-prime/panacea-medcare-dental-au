import { Phone } from "lucide-react";
import { site, whatsappHref, hoursText, responsePromise } from "@/config/site";
import { faqs } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";
import Image from "next/image";
import { media } from "@/data/media";
import { journey } from "@/data/journey";
import { Reveal } from "@/components/motion";
import { FormCta } from "@/components/ui/Cta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EnquiryForm } from "@/components/form/EnquiryForm";

const small = "text-xs font-bold uppercase tracking-[0.14em]";
const display = "!text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]";

/* 18 */
export function Faq() {
  const c = site.coordinator;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.filter((f) => f.final).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-surface-alt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <Reveal className="self-start lg:sticky lg:top-28">
          <p className={`${small} text-brand-teal`}>GOOD TO KNOW</p>
          <h2 id="faq-title" className={`mt-4 ${display}`}>Frequently Asked <span className="text-brand-teal">Questions</span></h2>
          <div className="mt-8 border-t-2 border-brand-teal pt-5">
            <p className="font-extrabold">Still have a question?</p>
            <p className="mt-1 text-muted">Ask {c.name}, our Australian Patient Coordinator.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={c.phoneHref} className="btn-secondary"><Phone aria-hidden className="size-4" />Call {c.name}</a>
              <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary"><WhatsAppIcon /> WhatsApp {c.name}</a>
            </div>
          </div>
        </Reveal>
        <div className="self-start rounded-3xl bg-surface px-5 py-2 shadow-soft md:px-8">
          <Accordion items={faqs.map((f) => ({ q: f.q, a: <><p>{f.a}</p>{f.link && <a href={f.link.href} className="link link-arrow">{f.link.label}</a>}</> }))} />
        </div>
      </div>
    </section>
  );
}

/* 19 */
export function Enquiry() {
  const c = site.coordinator;
  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="section bg-surface">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[5fr_7fr] lg:gap-8">
        <div className="on-dark rounded-3xl rounded-tr-[5rem] bg-band p-6 text-white md:p-7 lg:sticky lg:top-28">
          <p className={`${small} text-teal-100`}>YOUR ENQUIRY</p>
          <h2 id="enquiry-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.1] !tracking-[-0.04em]">Request Your Dental Assessment</h2>
          <p className="mt-5 text-teal-100">Tell us a little about your dental requirements. Our Australian Patient Coordinator can contact you to discuss the next steps and help coordinate an enquiry with the appropriate dental provider.</p>
          <p className="mt-3 text-sm text-teal-100">{responsePromise} during {hoursText}.</p>
          <div className="mt-6 border-t border-white/25 pt-5">
            <p className="font-bold">{c.name}, {c.title}</p>
            <p className="mt-1"><a href={c.phoneHref} className="inline-flex min-h-11 items-center gap-2 text-2xl font-extrabold underline-offset-4 hover:underline"><Phone aria-hidden className="size-5" />{c.phoneDisplay}</a></p>
          </div>
          <div className="mt-5 hidden border-t border-white/25 pt-5 lg:block">
            <p className={`${small} text-teal-100`}>What happens next</p>
            <ol className="mt-3 space-y-3">
              {journey.slice(0, 3).map(([title], i) => <li key={title} className="flex items-center gap-3 text-sm font-semibold"><span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/40">{i + 1}</span>{title}</li>)}
            </ol>
          </div>
        </div>
        <Reveal className="rounded-3xl border border-line bg-surface p-5 shadow-soft md:p-8">
          <EnquiryForm variant="full" />
        </Reveal>
      </div>
    </section>
  );
}

/* 20 */
export function FinalCta() {
  const c = site.coordinator;
  return (
    <section id="final-cta" aria-labelledby="final-cta-title" className="bg-surface py-6 md:py-10">
      <div className="wrap">
        <Reveal className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-3xl bg-teal-100 lg:grid-cols-[5fr_7fr]">
          <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-auto lg:min-h-full">
            <Image src={media.artemisReception.src} alt={media.artemisReception.alt} fill sizes="(min-width: 1024px) 500px, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <div className="p-6 md:p-7">
            <h2 id="final-cta-title" className="!text-[clamp(1.25rem,0.8vw+1rem,1.75rem)] !font-extrabold !leading-tight !tracking-[-0.03em]">Explore Your Dental Options Before You Decide</h2>
            <p className="mt-3 max-w-[58ch] text-[0.9375rem] text-muted md:text-base">You do not need to make a decision about travelling to India today. Start by speaking with our Australian Patient Coordinator, discussing your requirements and exploring the available dental options.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={c.phoneHref} className="btn-primary"><Phone aria-hidden className="size-4 shrink-0" />SPEAK TO OUR AUSTRALIAN COORDINATOR</a>
              <FormCta className="btn-secondary">REQUEST MY DENTAL ASSESSMENT</FormCta>
              <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary"><WhatsAppIcon /> WHATSAPP US</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
