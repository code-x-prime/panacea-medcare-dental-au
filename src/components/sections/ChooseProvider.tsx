/*
 * 07 Choose a provider. Two mirrored columns either side of a centre rule: Artemis opens with a photo
 * plate, Kapoor closes with one. Same size and type for both: no winner.
 */
import Image from "next/image";
import { doctors } from "@/data/doctors";
import { media, type MediaId } from "@/data/media";
import { FormCta } from "@/components/ui/Cta";
import { ImageReveal, LineDraw, Reveal } from "@/components/motion";

const providers = [
  {
    id: "artemis", n: "01", name: "Artemis Hospitals", location: "Sector 51, Gurugram, Delhi NCR, India", setting: "JCI Accredited Super Speciality Hospital",
    text: "Explore dental treatment options within a multispecialty hospital environment.",
    explore: "Explore Artemis", image: "artemisTwo" as MediaId, shape: "aspect-[16/10] rounded-t-[2rem] rounded-b-[6rem]", focus: "object-[50%_30%]",
  },
  {
    id: "kapoor", n: "02", name: "Kapoor's Safe Hands Dental & Healthcare Centre", location: "Sector 43, Gurugram, Delhi NCR, India", setting: "Dedicated dental clinic",
    text: "Explore a dedicated dental clinic offering a range of general, implant and cosmetic dentistry services.",
    explore: "Explore Kapoor Dental", image: "kapoorTreatment" as MediaId, shape: "aspect-[16/10] rounded-t-[6rem] rounded-b-[2rem]", focus: "object-[50%_40%]",
  },
] as const;

type Provider = (typeof providers)[number];

function Plate({ p }: { p: Provider }) {
  const m = media[p.image];
  return (
    <ImageReveal delay={p.n === "02" ? 0.15 : 0}>
      <figure className="relative">
        <div className={`zoom relative overflow-hidden bg-teal-100 shadow-soft ${p.shape}`}>
          <Image src={m.src} alt={m.alt} fill placeholder="blur" sizes="(min-width: 768px) 700px, 100vw" className={`object-cover ${p.focus}`} />
        </div>
        <figcaption className="absolute left-4 top-4 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-bold text-ink shadow-soft md:text-sm">{p.location}</figcaption>
      </figure>
    </ImageReveal>
  );
}

function Details({ p }: { p: Provider }) {
  const clinicians = doctors.filter((d) => d.provider === p.id).map((d) => d.name);
  const rows: [string, React.ReactNode][] = [
    ["Setting", p.setting],
    ["Location", p.location],
    [clinicians.length > 1 ? "Clinicians listed" : "Clinician listed", clinicians.join(", ")],
    ["Photos", <a key="g" href="#facilities" className="inline-flex min-h-11 items-center underline">View the gallery<span className="sr-only"> for {p.name}</span></a>],
  ];
  return (
    <Reveal delay={p.n === "02" ? 0.15 : 0}>
      <p aria-hidden className="text-4xl font-extrabold leading-none tracking-tighter text-brand-teal/25 md:text-5xl">{p.n}</p>
      <h3 className="mt-3 !text-2xl !font-extrabold !tracking-[-0.03em] md:!text-2xl lg:min-h-[2.4em]">{p.name}</h3>
      <p className="mt-3 text-muted md:text-[1.0625rem] lg:min-h-[3.5em]">{p.text}</p>
      <dl className="mt-5 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 border-t border-line py-2.5">
            <dt className="text-muted">{k}</dt>
            <dd className="font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
        <a href={`#${p.id}`} data-provider={p.id} className="btn-teal group">{p.explore}<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span></a>
        <FormCta provider={p.id} className="link justify-center underline">Request an assessment<span className="sr-only"> with {p.name}</span></FormCta>
      </div>
    </Reveal>
  );
}

export function ChooseProvider() {
  const [artemis, kapoor] = providers;
  return (
    <section id="providers" aria-labelledby="providers-title" className="section bg-surface">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">OUR SELECTED DENTAL PROVIDERS</p>
            <h2 id="providers-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Two Providers. <span className="block text-brand-teal">Options Worth Exploring.</span></h2>
          </div>
          <p className="max-w-[50ch] text-muted md:text-[1.0625rem] lg:pb-2">Explore two different dental care environments in Gurugram, Delhi NCR. Our team can help you understand the available options and request an individual assessment.</p>
        </Reveal>

        <div className="relative mt-8 grid grid-cols-[minmax(0,1fr)] gap-y-8 md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
          <LineDraw axis="y" className="absolute inset-y-0 left-1/2 hidden w-px bg-brand-teal/50 md:block" />
          <article aria-label={artemis.name} className="flex flex-col gap-8">
            <Plate p={artemis} />
            <Details p={artemis} />
          </article>
          <article aria-label={kapoor.name} className="flex flex-col gap-8 md:flex-col-reverse md:justify-end">
            <Plate p={kapoor} />
            <Details p={kapoor} />
          </article>
        </div>

        <Reveal className="mt-8 flex flex-col items-center gap-3 border-t border-line pt-6 text-center">
          <FormCta className="btn-primary w-full sm:w-auto">HELP ME EXPLORE MY OPTIONS</FormCta>
          <a href="#coordinator" className="link link-arrow">Not sure? Let Stella help you choose</a>
        </Reveal>
      </div>
    </section>
  );
}
