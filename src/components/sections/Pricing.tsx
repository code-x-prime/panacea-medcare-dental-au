/*
 * 10 Pricing. One editorial ledger: treatment, one indicative AUD starting figure, what it means.
 * Every amount comes from data/pricing.ts through lib/price.ts; nothing is typed in here.
 */
import { inr } from "@/data/pricing";
import type { TreatmentId } from "@/data/options";
import { kapoorPriceList, rateNote, ratesReady, singleImplantMatrix, tablePrice } from "@/lib/price";
import { FormCta } from "@/components/ui/Cta";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const estimate = "Request an individual estimate";
// Phones: treatment and price share a line, the note sits under them. From md: three columns.
const cols = "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 md:grid-cols-[4fr_3fr_5fr] md:gap-6";
const small = "text-xs font-bold uppercase tracking-[0.14em] text-brand-teal";

function Options() {
  return (
    <details className="group mt-2">
      <summary className="link cursor-pointer list-none">Implant and crown options<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
      <div className="mt-2 grid gap-5 rounded-2xl bg-surface-alt p-4 text-sm sm:grid-cols-2">
        {singleImplantMatrix.map((row) => (
          <div key={row.label}>
            <p className="font-bold">{row.label}</p>
            <ul className="mt-1">{row.cells.map((c) => <li key={c.crown} className="flex flex-wrap justify-between gap-x-3 border-b border-line py-1.5">with {c.crown}<strong className="tabular-nums">{c.price}</strong></li>)}</ul>
          </div>
        ))}
      </div>
    </details>
  );
}

type Row = { label: string; id: TreatmentId; price: string | null; note: string; extra?: boolean };

function Price({ row }: { row: Row }) {
  return (
    <div role="cell" className="max-w-[9.5rem] text-right md:max-w-none md:text-left">
      {row.price ? (
        <p className="text-lg font-extrabold tabular-nums tracking-tight text-brand-teal md:text-2xl md:text-ink">{row.price}</p>
      ) : (
        <FormCta treatment={row.id} event="quote_request" className="link text-sm md:text-base">{estimate}<span className="sr-only">: {row.label}</span></FormCta>
      )}
    </div>
  );
}

export function Pricing() {
  const hasSingle = Boolean(singleImplantMatrix[0].cells[0].price);
  const rows: Row[] = [
    { label: "Dental implants:\nsingle implant with crown", id: "single-implant", price: tablePrice.single, note: "A starting figure. The implant brand and crown material change the price.", extra: hasSingle },
    { label: "Multiple implants", id: "multiple-implants", price: null, note: "The number and type of implants and restorations covered are confirmed in your quotation." },
    { label: "All-on-4", id: "all-on-4-6", price: tablePrice.allOn4, note: "Per arch." },
    { label: "All-on-6", id: "all-on-4-6", price: tablePrice.allOn6, note: "Per arch." },
    { label: "Full-mouth implants", id: "full-mouth", price: tablePrice.fullMouthImplants, note: "What is included is confirmed in your quotation." },
    { label: "Full-mouth rehabilitation", id: "full-mouth", price: tablePrice.fullMouth, note: "Depends on the treatment plan confirmed in your quotation." },
    { label: "Veneers / cosmetic dentistry", id: "veneers", price: tablePrice.veneers, note: "For 6 veneers (canine to canine)." },
  ];
  const notes = [
    "Whether consultation and imaging are included is confirmed in your quotation.",
    "The number and type of implants and restorations covered are confirmed in your quotation.",
    "Implant brand and crown material are shown where listed above.",
    "Temporary and final teeth are listed separately in your quotation.",
    `Bone grafting, if required, is additional${ratesReady ? ": approximately A$200 onwards per graft" : ""}.`,
    "Travel and accommodation are separate.",
    "Figures on this page are estimates, not a confirmed quote.",
    rateNote ?? "Prices are provided in AUD in your personal quotation.",
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section bg-surface-alt">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <p className={small}>TRANSPARENT TREATMENT PRICING</p>
          <h2 id="pricing-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Explore Dental Treatment Costs <span className="text-brand-teal">in AUD</span></h2>
          <p className="mt-5 text-muted md:text-[1.0625rem]">Review indicative treatment pricing in Australian Dollars and explore the options available through our selected dental providers. Final costs depend on your individual assessment and treatment requirements.</p>
        </Reveal>

        <Reveal className="on-dark mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-3 rounded-3xl bg-band px-6 py-5 text-white md:px-10">
          <p className="text-2xl font-extrabold tracking-tight md:text-3xl">AUD — Australian Dollars</p>
          <p className="max-w-[48ch] text-sm text-teal-100">Indicative starting prices. Treatment plans differ, so compare what each figure includes.</p>
        </Reveal>

        <div role="table" aria-label="Indicative dental treatment prices in Australian dollars" className="mt-4 rounded-3xl border border-line bg-surface px-5 shadow-soft md:px-10">
          <div role="row" className={`sr-only md:not-sr-only md:border-b md:border-ink/20 md:py-4 ${cols}`}>
            {["Treatment", "Indicative price", "Pricing information"].map((h) => <span key={h} role="columnheader" className={small}>{h}</span>)}
          </div>
          <Stagger as="div">
            {rows.map((r) => (
              <StaggerItem as="div" key={r.label} className="border-b border-line last:border-b-0">
                <div role="row" className={`-mx-3 rounded-xl px-3 py-4 md:py-6 transition-colors hover:bg-teal-50 ${cols}`}>
                  <h3 role="rowheader" className="whitespace-pre-line !text-[0.9375rem] !leading-snug md:!text-xl">{r.label}</h3>
                  <Price row={r} />
                  <div role="cell" className="col-span-2 text-sm font-medium leading-relaxed text-ink md:col-span-1 md:text-base">
                    <p>{r.note}</p>
                    {r.extra && <Options />}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {ratesReady && (
          <details className="group mt-4 rounded-3xl border border-line bg-surface px-5 py-2 md:px-10">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-bold">Full price list<span aria-hidden className="text-2xl text-brand-teal transition-transform group-open:rotate-45">+</span></summary>
            <div className="gap-8 py-4 text-sm sm:columns-2 lg:columns-3">
              {kapoorPriceList.map((g) => (
                <div key={g.group} className="mb-5 break-inside-avoid">
                  <p className={small}>{g.group}</p>
                  <ul className="mt-1">{g.items.map((i) => <li key={i.label} className="flex flex-wrap justify-between gap-x-3 border-b border-line py-1.5">{i.label}<strong className="tabular-nums">{i.price}</strong></li>)}</ul>
                </div>
              ))}
            </div>
          </details>
        )}

        <div className="mt-6 grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <ul className="grid list-disc gap-x-10 gap-y-1.5 pl-5 text-sm text-muted sm:grid-cols-2">{notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <div>
            <p className="border-l-2 border-brand-teal pl-5 font-semibold">Prices are indicative and subject to clinical assessment and the final treatment plan. Additional procedures may incur additional costs. Travel and accommodation are separate unless expressly stated.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <FormCta event="quote_request" className="btn-primary group">REQUEST MY PERSONAL ESTIMATE<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span></FormCta>
              <FormCta to="quote" event="quote_request" className="btn-secondary">COMPARE MY AUSTRALIAN QUOTE</FormCta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
