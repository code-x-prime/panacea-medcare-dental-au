import Link from "next/link";
import { EnquiryForm } from "@/components/form/EnquiryForm";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const steps = [
  ["01", "Share Your Quote", "Send us your existing Australian dental treatment quote."],
  ["02", "Explore Your Options", "We help you understand available options with selected dental providers in India."],
  ["03", "Make an Informed Decision", "Review the information and decide what works best for you."],
];

/** A blank quotation sheet: deliberately no figures, so nothing reads as a price comparison. */
function QuoteSheet() {
  return (
    <div aria-hidden="true" className="relative h-40 w-52 shrink-0">
      <div className="absolute left-8 top-2 h-36 w-32 rotate-6 rounded-xl border border-white/30" />
      <div className="absolute left-2 top-0 h-40 w-36 -rotate-3 rounded-xl bg-surface p-4 shadow-lift">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-brand-teal">Your dental quote</p>
        {["w-full", "w-4/5", "w-full", "w-3/5", "w-4/5"].map((w, i) => <span key={i} className={`mt-3 block h-1.5 rounded-full bg-teal-100 ${w}`} />)}
        <span className="mt-4 block h-2 w-1/2 rounded-full bg-brand-teal" />
      </div>
    </div>
  );
}

/* 05 */
export function ExistingQuote() {
  return (
    <section id="quote" aria-labelledby="quote-title" className="section on-dark relative isolate overflow-hidden bg-band text-white">
      <div aria-hidden className="absolute -left-48 top-24 -z-10 size-[34rem] rounded-full border border-white/10" />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[5fr_6fr] lg:gap-10">
        <div>
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-100">COMPARE YOUR OPTIONS</p>
            <h2 id="quote-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.06] !tracking-[-0.04em]">Already Have a Dental Quote in Australia?</h2>
            <p className="mt-5 max-w-[52ch] text-teal-100 md:text-[1.0625rem]">Share your existing dental treatment quote with us. Our team can help you explore selected dental providers in India and understand the options available for your individual needs.</p>
            <p className="mt-4 font-bold">No obligation · Personal assistance from Australia</p>
          </Reveal>

          <Stagger as="ol" className="mt-6">
            {steps.map(([n, title, text]) => (
              <StaggerItem key={n} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-white/20 py-5">
                <span aria-hidden className="text-2xl font-extrabold tracking-tight text-teal-100/70">{n}</span>
                <div>
                  <h3 className="!text-lg">{title}</h3>
                  <p className="mt-1 text-teal-100">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="flex flex-wrap items-center gap-8 border-t border-white/20 pt-8">
            <QuoteSheet />
            <div className="min-w-60 flex-1 space-y-3 text-sm text-teal-100">
              <p className="font-semibold text-white">Your enquiry is for information and individual assessment. There is no obligation to proceed.</p>
              <p>The treating dentist will need to assess your clinical requirements before confirming suitability, procedures, materials and final costs.</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="on-light rounded-[2rem] border border-line bg-surface p-5 text-ink shadow-lift sm:p-8 lg:p-10">
          <h3 className="!text-2xl md:!text-2xl">Request Your Quote Assessment</h3>
          <p className="mt-2 text-muted">Tell us a little about your treatment enquiry and our team will be in touch.</p>
          <p className="mt-2 text-sm text-muted"><span aria-hidden className="text-error">*</span> Required field</p>
          <EnquiryForm variant="quote" />
          <ul className="mt-6 grid gap-x-4 gap-y-2 border-t border-line pt-5 text-sm font-semibold sm:grid-cols-3">
            {["Personal contact in Australia", "Individual assessment", "No obligation to proceed"].map((t) => (
              <li key={t} className="flex items-start gap-2"><span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-teal" />{t}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Your enquiry details are handled in accordance with our <Link href="/privacy-policy" target="_blank" className="underline">privacy policy</Link>.</p>
        </Reveal>
      </div>
    </section>
  );
}
