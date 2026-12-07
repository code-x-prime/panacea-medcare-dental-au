/*
 * 06 Treatments. A catalogue spread: one dominant implant feature, two full-arch studies and a wide
 * veneer plate. The drawings are schematic on purpose: no clinical photos or results were supplied.
 */
import { Icon } from "@/components/ui/Icon";
import { treatments } from "@/data/treatments";
import { inr } from "@/data/pricing";
import { from, indicative } from "@/lib/price";
import { FormCta } from "@/components/ui/Cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import type { TreatmentId } from "@/data/options";

const draw = "transition-transform duration-700 group-hover:scale-105";
const tooth = "M-34-40C-20-52-8-40 0-40S20-52 34-40C46-30 42-6 36 12 31 28 22 34 0 34S-31 28-36 12C-42-6-46-30-34-40Z";

/** Crown, connector and threaded implant in the jaw. */
function ImplantArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 340" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={`h-full w-full ${draw}`}>
      <circle cx="160" cy="150" r="128" className="stroke-white/10" />
      <circle cx="160" cy="150" r="92" className="stroke-white/10" />
      <path d="M0 196c50-18 90-6 118-2 14 2 22 8 22 8h40s8-6 22-8c28-4 68-16 118 2v144H0Z" className="fill-white/5 stroke-white/30" />
      <path transform="translate(160 96) scale(1.5)" d={tooth} vectorEffect="non-scaling-stroke" className="fill-surface stroke-surface" />
      <path d="M145 152h30l-5 36h-20Z" className="fill-teal-100 stroke-teal-100" />
      <path d="M140 196h40l-9 108q-11 14-22 0Z" className="fill-brand-teal stroke-teal-100" />
      {[212, 230, 248, 266, 284].map((y, i) => <path key={y} d={`M${132 + i * 3} ${y + 6}L${188 - i * 3} ${y - 6}`} strokeWidth="4" strokeLinecap="round" className="stroke-teal-100" />)}
    </svg>
  );
}

/** Front view: one bridge on four implants, the outer pair angled. */
function FourArt() {
  const posts = [[48, 28], [112, 4], [188, -4], [252, -28]];
  return (
    <svg aria-hidden="true" viewBox="0 0 300 170" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-full text-brand-teal ${draw}`}>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={25 + i * 25} y={26 + Math.abs(i - 4.5) * 3} width="23" height="38" rx="9" className="fill-surface" />)}
      <path d="M22 78q128-30 256 0" strokeWidth="6" strokeLinecap="round" />
      {posts.map(([x, r]) => (
        <g key={x} transform={`translate(${x} 80) rotate(${r})`}>
          <path d="M-8 0h16L4 62h-8Z" className="fill-teal-100" />
          {[14, 26, 38, 50].map((y) => <path key={y} d={`M-10 ${y + 3}L10 ${y - 3}`} strokeLinecap="round" />)}
        </g>
      ))}
    </svg>
  );
}

/** Top view of the arch with six implant positions marked. */
function SixArt() {
  const teeth = [[42, 150], [46, 122], [56, 95], [74, 72], [98, 56], [128, 49], [158, 56], [182, 72], [200, 95], [210, 122], [214, 150]];
  return (
    <svg aria-hidden="true" viewBox="0 0 256 180" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-full text-teal-100 ${draw}`}>
      {teeth.map(([x, y]) => <circle key={x} cx={x} cy={y} r="14" className="stroke-white/35" />)}
      {[0, 2, 4, 6, 8, 10].map((i) => (
        <g key={i}>
          <circle cx={teeth[i][0]} cy={teeth[i][1]} r="9" className="fill-teal-100" />
          <circle cx={teeth[i][0]} cy={teeth[i][1]} r="3" className="fill-band" />
        </g>
      ))}
    </svg>
  );
}

/** A thin shell lifting away from a natural-shaped front tooth. */
function VeneerArt() {
  const front = "M-40-62C-14-70 14-70 40-62 44-20 40 30 32 56 22 66-22 66-32 56-40 30-44-20-40-62Z";
  return (
    <svg aria-hidden="true" viewBox="0 0 300 180" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-full max-w-sm text-brand-teal ${draw}`}>
      <path transform="translate(104 92)" d={front} className="fill-surface" />
      <path transform="translate(188 86) rotate(6)" d={front} className="fill-teal-100/60" strokeDasharray="5 5" />
      <path d="M150 168q30-4 48-22" strokeLinecap="round" />
      <path d="m158 160-10 8 11 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M80 52q-8 20-6 48" strokeWidth="4" strokeLinecap="round" className="stroke-teal-100" />
    </svg>
  );
}

function Explore({ id, name, dark = false }: { id: TreatmentId; name: string; dark?: boolean }) {
  return (
    <FormCta treatment={id} className={`group/cta inline-flex min-h-11 items-center gap-3 font-bold ${dark ? "text-white" : "text-brand-teal"}`}>
      Explore Treatment<span className="sr-only">: {name}</span>
      <span aria-hidden className={`flex size-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover/cta:translate-x-1.5 ${dark ? "border-white/50" : "border-brand-teal"}`}>→</span>
    </FormCta>
  );
}

function Price({ value, perArch, dark = false }: { value: string | null; perArch?: boolean; dark?: boolean }) {
  if (!value) return null;
  return (
    <p className={`text-sm ${dark ? "text-teal-100" : "text-muted"}`}>
      Indicative at Artemis Hospitals{perArch ? " (per arch)" : ""}: <strong className={`block text-xl tabular-nums ${dark ? "text-white" : "text-ink"}`}>{value}</strong>
      <a href="#pricing" className="inline-flex min-h-11 items-center underline">Conditions</a>
    </p>
  );
}

const title = "!font-extrabold !tracking-[-0.03em]";
const numeral = "pointer-events-none absolute select-none font-extrabold leading-none tracking-tighter transition-transform duration-700 group-hover:-translate-y-2";
const plate = "group relative isolate h-full overflow-hidden rounded-[2rem]";

export function Treatments() {
  const fullMouth = treatments.find((t) => t.id === "full-mouth")!;
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="section bg-surface-alt">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">EXPLORE DENTAL TREATMENTS</p>
          <h2 id="treatments-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Find the Right Treatment Options for Your Smile</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-muted md:text-[1.0625rem]">Explore selected dental treatment options available through our provider network. Every treatment journey begins with an individual assessment of your needs.</p>
        </Reveal>

        <Stagger as="div" className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-12">
          <StaggerItem as="div" className="lg:col-span-7 lg:row-span-2">
            <article className={`${plate} on-dark flex flex-col bg-band text-white`}>
              <span aria-hidden className={`${numeral} right-6 top-4 text-[8rem] text-white/10 md:text-[12rem]`}>01</span>
              <div className="relative h-52 text-teal-100 sm:h-64 lg:h-auto lg:min-h-56 lg:flex-1"><div className="absolute inset-x-6 bottom-0 top-5"><ImplantArt /></div></div>
              <div className="border-t border-white/15 p-6 md:p-7">
                <span className="icon-tile mb-3"><Icon name="implant" size={36} /></span>
                <h3 className={`${title} !text-2xl md:!text-[1.75rem]`}>Dental Implants</h3>
                <p className="mt-3 max-w-[50ch] text-teal-100 md:text-[1.0625rem]">Explore options for replacing missing teeth with dental implants, subject to individual clinical assessment.</p>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                  <Explore id="single-implant" name="Dental Implants" dark />
                  <Price value={indicative.single} dark />
                </div>
              </div>
            </article>
          </StaggerItem>

          <StaggerItem as="div" className="lg:col-span-5">
            <article className={`${plate} border border-line bg-surface p-6 md:p-8`}>
              <span aria-hidden className={`${numeral} -right-2 -top-3 -z-10 text-[9rem] text-teal-100`}>04</span>
              <p aria-hidden className="text-sm font-extrabold text-brand-teal">02</p>
              <h3 className={`${title} mt-1 flex items-center gap-3 !text-2xl`}><span className="icon-tile"><Icon name="full-arch" size={36} /></span>All-on-4</h3>
              <div className="mx-auto my-2 max-w-[13rem]"><FourArt /></div>
              <p className="text-muted">Explore a full-arch tooth replacement approach that uses four strategically placed implants in suitable cases.</p>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <Explore id="all-on-4-6" name="All-on-4" />
                <Price value={indicative.allOn4} perArch />
              </div>
            </article>
          </StaggerItem>

          <StaggerItem as="div" className="lg:col-span-5">
            <article className={`${plate} on-dark bg-brand-teal p-6 text-white md:p-8`}>
              <div className="grid items-center gap-4 sm:grid-cols-[1fr_11rem]">
                <div>
                  <p aria-hidden className="text-sm font-extrabold text-teal-100">03</p>
                  <h3 className={`${title} mt-1 flex items-center gap-3 !text-2xl`}><span className="icon-tile"><Icon name="full-arch" size={36} /></span>All-on-6</h3>
                  <p className="mt-3">Explore full-arch rehabilitation options using six implants where clinically appropriate.</p>
                </div>
                <div className="relative mx-auto w-52 sm:w-full">
                  <span aria-hidden className={`${numeral} inset-x-0 bottom-0 text-center text-4xl text-white/30`}>06</span>
                  <SixArt />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <Explore id="all-on-4-6" name="All-on-6" dark />
                <Price value={from(inr.allOn6PerArch)} perArch dark />
              </div>
            </article>
          </StaggerItem>

          <StaggerItem as="div" className="lg:col-span-12">
            <article className={`${plate} grid items-center gap-6 border border-line bg-surface p-6 md:grid-cols-2 md:p-7`}>
              <div className="flex justify-center rounded-3xl bg-surface-alt py-6"><VeneerArt /></div>
              <div className="relative">
                <p aria-hidden className="text-sm font-extrabold text-brand-teal">04</p>
                <h3 className={`${title} mt-1 flex items-center gap-3 !text-2xl md:!text-[1.75rem]`}><span className="icon-tile"><Icon name="veneer" size={36} /></span>Veneers</h3>
                <p className="mt-3 max-w-[48ch] text-muted md:text-[1.0625rem]">Explore cosmetic options designed to improve the appearance of selected teeth following professional assessment.</p>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                  <Explore id="veneers" name="Veneers" />
                  <Price value={indicative.veneers} />
                </div>
              </div>
            </article>
          </StaggerItem>
        </Stagger>

        <Reveal className="mt-5 grid items-center gap-4 border-y border-ink/20 py-6 md:grid-cols-[1fr_auto_auto] md:gap-6">
          <div>
            <h3 className={`${title} flex items-center gap-3`}><span className="icon-tile"><Icon name="rehab" size={36} /></span>{fullMouth.title}</h3>
            <p className="mt-1 max-w-[62ch] text-muted">{fullMouth.text}</p>
          </div>
          <Price value={indicative.fullMouth} />
          <Explore id="full-mouth" name={fullMouth.title} />
        </Reveal>

        <p className="mt-6 text-center text-sm text-muted"><strong className="text-ink">Please note:</strong> not all procedures can be completed in one trip. Some implant treatments need healing periods, staged procedures and a second visit.</p>
      </div>
    </section>
  );
}
