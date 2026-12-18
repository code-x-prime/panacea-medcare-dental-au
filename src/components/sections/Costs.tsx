/*
 * 11 Australia and India. Equal halves, no savings claims. Australian figures are approximate ones
 * supplied by the client; Indian figures come from data/pricing.ts through lib/price.ts.
 */
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { inr } from "@/data/pricing";
import { allOn6, indicative, rateNote } from "@/lib/price";
import { FormCta } from "@/components/ui/Cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

// TODO(client): supply the source and date for the Australian figures in the treatment rows.
const costItems = [
  ["Dental treatment", "Individual estimate", "Individual estimate"],
  ["Imaging and diagnostics", "Confirm inclusions", "Included, as confirmed in your quotation"], // TODO(client): verify imaging is included
  ["Travel", "Not applicable for local treatment", "Flights and local transport"],
  ["Accommodation", "Usually local living arrangements", "Accommodation during treatment"],
  ["Additional procedures", "As clinically required", "As clinically required"],
  ["Follow-up", "Local treating dentist", "Confirmed follow-up arrangements"],
];

const rowIcons: Record<string, IconName> = {
  "Dental implants": "implant", "All-on-4": "full-arch", "All-on-6": "full-arch", Veneers: "veneer",
  "Dental treatment": "treatment", "Imaging and diagnostics": "imaging", Travel: "travel", Accommodation: "accommodation", "Additional procedures": "extra-procedure", "Follow-up": "follow-up",
};
const small = "text-xs font-bold uppercase tracking-[0.14em]";
const cols = "grid sm:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr]";

function Country({ name, place, children, india = false }: { name: string; place: string; children: React.ReactNode; india?: boolean }) {
  return (
    <div className={`p-7 md:p-7 ${india ? "on-dark bg-brand-teal text-white md:text-right" : "on-dark bg-band text-white"}`}>
      <p className={`${small} text-teal-100`}>{place}</p>
      <h3 className="mt-2 !text-3xl !font-extrabold !tracking-[-0.04em] md:!text-4xl">{name}</h3>
      <p className={`mt-3 max-w-[40ch] text-teal-100 ${india ? "md:ml-auto" : ""}`}>{children}</p>
    </div>
  );
}

function Rows({ label, rows, big = false }: { label: string; rows: React.ReactNode[][]; big?: boolean }) {
  return (
    <div role="table" aria-label={label}>
      <div role="row" className="sr-only md:not-sr-only md:grid md:grid-cols-[1.2fr_1fr_1fr] md:border-b md:border-ink/20">
        {["Item", "Australia", "India"].map((h) => <span key={h} role="columnheader" className={`${small} px-4 py-3 text-brand-teal`}>{h}</span>)}
      </div>
      <Stagger as="div">
        {rows.map(([item, au, india, note], i) => (
          <StaggerItem as="div" key={i} className="border-b border-line">
            <div role="row" className={`${cols} py-2 transition-colors hover:bg-surface-alt`}>
              <div role="rowheader" className="px-4 py-3 sm:col-span-2 md:col-span-1">
                <p className="flex items-center gap-3 text-lg font-bold"><span className="icon-tile"><Icon name={rowIcons[String(item)]} size={32} /></span>{item}</p>
                {note && <p className="mt-1 text-sm text-muted">{note}</p>}
              </div>
              <div role="cell" className="px-4 py-2 md:py-3">
                <span className={`${small} block text-muted md:sr-only`}>Australia</span>
                <div>{au}</div>
              </div>
              <div role="cell" className="px-4 py-2 sm:border-l sm:border-line md:py-3">
                <span className={`${small} block text-brand-teal md:sr-only`}>India</span>
                <div className={big ? "w-fit rounded-xl bg-teal-50 px-3 py-1 text-lg font-extrabold tabular-nums tracking-tight text-brand-teal md:-ml-3 md:text-xl" : ""}>{india}</div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

export function Comparison() {
  const au = (v: string) => <span className="text-lg font-extrabold tabular-nums tracking-tight md:text-xl">{v}</span>;
  const price = (v: string | null) => v ?? <span className="text-base font-semibold">Request an individual estimate</span>;
  const treatments: React.ReactNode[][] = [
    ["Dental implants", au("A$3,000 onwards"), price(indicative.single), `Single implant with crown: ${inr.implants[0].label} with ${inr.crowns[0].label}.`],
    ["All-on-4", au("A$20,000 onwards"), price(indicative.allOn4), "Per arch."],
    ["All-on-6", au("A$25,000 onwards"), price(allOn6), "Per arch."],
    ["Veneers", au("A$5,000 onwards"), price(indicative.veneers), "For 6 veneers (canine to canine)."],
  ];
  return (
    <section id="comparison" aria-labelledby="comparison-title" className="section bg-surface">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className={`${small} text-brand-teal`}>UNDERSTAND THE DIFFERENCE</p>
          <h2 id="comparison-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Australia vs India — Explore Your Dental Options</h2>
          <p className="mt-5 text-muted md:text-[1.0625rem]">Understanding treatment costs is an important part of planning dental care overseas. Explore the available pricing information and compare options before deciding what works for you.</p>
        </Reveal>

        <Reveal className="relative mt-8 grid overflow-hidden rounded-[2rem] md:grid-cols-2">
          <Country name="Australia" place="Local treatment">Use the written quote from your Australian dentist as your point of comparison.</Country>
          <Country name="India" place="Gurugram, Delhi NCR" india>Indicative prices at {site.providers.artemisName}, shown in Australian Dollars (AUD).</Country>
          <span aria-hidden className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-surface bg-surface text-xl font-bold text-brand-teal shadow-soft">⇄</span>
        </Reveal>

        <div className="mt-8">
          <Rows big label="Indicative treatment prices, Australia and India" rows={treatments} />
          <p className="mt-3 text-sm text-muted">Australian figures are approximate and vary between dentists. Compare them with your own written quote for the same treatment.</p>
          {rateNote && <p className="mt-3 text-sm text-muted">{rateNote}</p>}
        </div>

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <h3 className="!text-2xl !font-extrabold !tracking-[-0.03em] md:!text-2xl">Compare the complete treatment journey, not just the headline dental price.</h3>
          <p className="text-muted">Also allow for possible return visits, complications, revisions and aftercare. These can add cost and time, and may not be covered by your original quotation.</p>
        </Reveal>
        <div className="mt-6">
          <Rows label="Australia and India cost items" rows={costItems} />
        </div>

        <p className="mt-8 rounded-2xl border border-line bg-surface-alt p-5 font-semibold">Treatment costs are indicative and may vary depending on clinical requirements, treatment scope, provider assessment and individual circumstances. Additional travel, accommodation and related expenses may apply. Always compare equivalent treatment plans before making a decision.</p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <FormCta to="quote" event="quote_request" className="btn-primary group">COMPARE MY DENTAL QUOTE<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span></FormCta>
          <FormCta className="btn-secondary">REQUEST AN INDIVIDUAL ASSESSMENT</FormCta>
        </div>
      </div>
    </section>
  );
}
