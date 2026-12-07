/*
 * 16 Patient information: an editorial treatment guide. General explanations only.
 * Testimonials appear above the guide only if data/testimonials.ts ever holds consented ones.
 */
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { testimonials, planningGuide } from "@/data/testimonials";
import { media, type MediaId } from "@/data/media";
import { site } from "@/config/site";
import { FormCta } from "@/components/ui/Cta";
import { ImageReveal, Reveal } from "@/components/motion";

const [prepare, questions, staged] = planningGuide;
const small = "text-xs font-bold uppercase tracking-[0.14em]";
const h3 = "!font-extrabold !leading-tight !tracking-[-0.035em]";

const checklist = [
  "What treatment options are suitable for my dental condition?",
  "What does the proposed treatment plan include?",
  "What follow-up appointments may be required?",
  "What aftercare instructions should I understand?",
  ...questions.items,
];

function Photo({ id, caption, className }: { id: MediaId; caption: string; className: string }) {
  return (
    <figure>
      <ImageReveal>
        <div className={`zoom relative overflow-hidden bg-teal-100 shadow-soft ${className}`}>
          <Image src={media[id].src} alt={media[id].alt} fill sizes="(min-width: 1024px) 620px, 100vw" placeholder="blur" className="object-cover" />
        </div>
      </ImageReveal>
      <figcaption className="mt-2 text-xs font-semibold text-muted">{caption}</figcaption>
    </figure>
  );
}

function Arch({ n, title, children, className }: { n: string; title: string; children: React.ReactNode; className: string }) {
  return (
    <Reveal className={`h-full ${className}`}>
      <article className="relative h-full overflow-hidden p-6 md:p-7">
        <span aria-hidden className="pointer-events-none absolute -bottom-10 right-2 text-[11rem] font-extrabold leading-none opacity-10">{n}</span>
        <span className="icon-tile mb-3"><Icon name="full-arch" size={36} /></span>
        <h3 className={`${h3} !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>{title}</h3>
        <p className="relative mt-4 max-w-[46ch] md:text-[1.0625rem]">{children}</p>
      </article>
    </Reveal>
  );
}

export function Experiences() {
  // TODO(client): Ahpra and consent review is required before adding any testimonial.
  return (
    <section id="experiences" aria-labelledby="experiences-title" className="section overflow-hidden bg-surface-alt">
      <div className="wrap">
        <Reveal className="grid gap-6 border-b border-line pb-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className={`${small} text-brand-teal`}>PATIENT INFORMATION &amp; GUIDANCE</p>
            <h2 id="experiences-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Make an Informed Decision <span className="text-brand-teal">About Your Dental Journey</span></h2>
          </div>
          <p className="max-w-[52ch] text-muted md:text-[1.0625rem] lg:pb-2">Understanding your treatment options is an important first step. Explore useful information about common dental procedures, treatment planning and the questions worth discussing with your dental provider.</p>
        </Reveal>

        {testimonials.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => <figure key={t.quote} className="card"><blockquote>{t.quote}</blockquote><figcaption className="mt-2 text-muted">{t.attribution}</figcaption></figure>)}
          </div>
        )}

        <article className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:mt-8 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <Photo id="artemisRoom" caption="Dental department, Artemis Hospitals" className="aspect-[4/3] rounded-3xl rounded-tl-[6rem] md:rounded-tl-[10rem] lg:aspect-[5/4]" />
          <Reveal>
            <p className={`${small} text-brand-teal`}>Featured guide</p>
            <span className="icon-tile mt-3 mb-1"><Icon name="implant" size={36} /></span>
            <h3 className={`${h3} mt-3 !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Understanding Dental Implants</h3>
            <p className="mt-4 text-muted md:text-[1.0625rem]">A dental implant is a small post placed in the jawbone to support a replacement tooth or teeth. It may be considered where teeth are missing. Your bone, gums and general health all matter, so an individual clinical assessment comes first.</p>
            <h4 className="mt-7 font-extrabold">{staged.title}</h4>
            <ul className="mt-2">{staged.items.map((i) => <li key={i} className="border-t border-line py-2.5 text-[0.9375rem]">{i}</li>)}</ul>
          </Reveal>
        </article>

        <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
          <Arch n="4" title="Understanding All-on-4" className="on-dark rounded-3xl rounded-tr-[5rem] bg-band text-white">
            A full arch of replacement teeth supported by four implants, in suitable cases. Whether it suits you depends on a clinical assessment.
          </Arch>
          <Arch n="6" title="Understanding All-on-6" className="rounded-3xl rounded-bl-[5rem] bg-teal-100 md:mt-8">
            Full-arch rehabilitation using six implants, where clinically appropriate. Your treating dentist advises which approach fits your mouth.
          </Arch>
        </div>

        <Reveal className="mt-6 grid gap-3 border-y border-line py-8 md:grid-cols-[5fr_7fr] md:gap-8">
          <div><span className="icon-tile mt-3 mb-1"><Icon name="veneer" size={36} /></span>
            <h3 className={`${h3} !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Understanding Veneers</h3></div>
          <p className="text-muted md:text-[1.0625rem]">Veneers are thin coverings bonded to the front of teeth as a cosmetic option. Preparing a tooth may involve removing some enamel. Suitability depends on the condition of your teeth and a professional assessment.</p>
        </Reveal>

        <div className="mt-8 rounded-3xl bg-surface p-6 shadow-soft md:p-7 lg:grid lg:grid-cols-[4fr_8fr] lg:gap-8">
          <Reveal>
            <p className={`${small} text-brand-teal`}>Checklist</p>
            <span className="icon-tile mt-3 mb-1"><Icon name="explore" size={36} /></span>
            <h3 className={`${h3} mt-3 !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Questions to Ask Before Treatment</h3>
            <p className="mt-3 text-muted">Take these to any dentist you speak with.</p>
          </Reveal>
          <ol className="mt-6 grid content-start gap-x-8 md:grid-cols-2 lg:mt-0">
            {checklist.map((q, i) => (
              <li key={q} className="flex gap-4 border-t border-line py-4">
                <span aria-hidden className="font-extrabold text-brand-teal">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold">{q}</span>
              </li>
            ))}
          </ol>
        </div>

        <article className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-2 lg:gap-10">
          <Reveal>
            <span className="icon-tile mt-3 mb-1"><Icon name="imaging" size={36} /></span>
            <h3 className={`${h3} !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)]`}>Preparing for an Individual Assessment</h3>
            <p className="mt-4 text-muted md:text-[1.0625rem]">Existing dental reports, X-rays and treatment recommendations may help the provider understand your requirements. They do not replace an in-person clinical examination.</p>
            <h4 className="mt-6 font-extrabold">{prepare.title}</h4>
            <ul className="mt-2">{prepare.items.map((i) => <li key={i} className="border-t border-line py-2.5 text-[0.9375rem]">{i}</li>)}</ul>
          </Reveal>
          <Photo id="kapoorConsult" caption="Consultation room, Kapoor's Safe Hands Dental" className="aspect-[4/3] rounded-b-3xl rounded-t-[10rem] md:aspect-[4/5]" />
        </article>

        <p className="mt-8 text-sm text-muted">This guide is general information, not a substitute for professional dental advice.</p>

        <Reveal className="mt-8 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className={`${h3} !text-2xl`}>Have Questions About Your Treatment Options?</h3>
            <p className="mt-2 text-muted">Speak with our Australian Patient Coordinator to understand the enquiry and assessment process.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={site.coordinator.phoneHref} className="btn-primary">SPEAK TO STELLA</a>
            <FormCta className="btn-secondary">REQUEST MY DENTAL ASSESSMENT</FormCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
