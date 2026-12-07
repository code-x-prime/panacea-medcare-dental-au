/*
 * 04 Why explore India. One ruled editorial spread (not four cards): each benefit has its own
 * line drawing, joined by large numerals and a teal rule that draws on scroll.
 */
import { LineDraw, Reveal, Stagger, StaggerItem } from "@/components/motion";

const art = "transition-transform duration-500 group-hover:-translate-y-1";

/** A dental arch seen from above. */
function Arch() {
  const teeth = [[22, 128, -4], [26, 100, -10], [36, 74, -24], [54, 51, -40], [80, 35, -64], [110, 29, -90], [140, 35, 64], [166, 51, 40], [184, 74, 24], [194, 100, 10], [198, 128, 4]];
  return (
    <svg aria-hidden="true" viewBox="0 0 220 148" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-40 shrink-0 text-brand-teal sm:w-52 ${art}`}>
      {teeth.map(([x, y, r]) => <rect key={x} x={x - 10} y={y - 11} width="20" height="22" rx="8" transform={`rotate(${r} ${x} ${y})`} className="fill-surface" />)}
      <path d="M44 142c0-52 28-82 66-82s66 30 66 82" strokeDasharray="3 6" strokeLinecap="round" />
    </svg>
  );
}

function Route() {
  return (
    <div aria-hidden="true" className={`w-full max-w-xs ${art}`}>
      <svg viewBox="0 0 300 90" fill="none" className="w-full text-brand-teal">
        <path d="M18 72C80 4 200 0 282 54" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
        <circle cx="18" cy="72" r="6" fill="currentColor" />
        <circle cx="282" cy="54" r="11" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="282" cy="54" r="4" fill="currentColor" />
      </svg>
      <p className="flex justify-between text-xs font-bold uppercase tracking-[0.16em] text-ink"><span>Perth</span><span>India</span></p>
    </div>
  );
}

function Sheets() {
  const sheet = "absolute h-32 w-28 rounded-xl border border-brand-teal/50 bg-surface p-3 shadow-soft transition-transform duration-500";
  const lines = ["w-full", "w-4/5", "w-full", "w-3/5"].map((w, i) => <span key={i} className={`mt-2.5 block h-1.5 rounded-full bg-teal-100 ${w}`} />);
  return (
    <div aria-hidden="true" className="relative h-36 w-48">
      <div className={`${sheet} left-1 top-3 -rotate-6 group-hover:-rotate-12`}><span className="block h-2 w-1/2 rounded-full bg-muted/50" />{lines}</div>
      <div className={`${sheet} left-[4.5rem] top-1 rotate-3 group-hover:rotate-6`}><span className="block h-2 w-1/2 rounded-full bg-brand-teal" />{lines}</div>
    </div>
  );
}

function Path() {
  return (
    <ol aria-hidden="true" className="relative flex w-full max-w-md justify-between">
      <span className="absolute left-4 right-4 top-4 border-t border-dashed border-brand-teal" />
      {["Assessment", "Next steps", "Your choice"].map((step, i) => (
        <li key={step} className="relative flex flex-col items-center gap-2 text-xs font-bold text-ink sm:text-sm">
          <span className={`flex size-8 items-center justify-center rounded-full border border-brand-teal ${i === 2 ? "bg-surface" : "bg-brand-teal text-white"}`}>{i < 2 ? "✓" : ""}</span>
          {step}
        </li>
      ))}
    </ol>
  );
}

function Copy({ n, title, text, large = false }: { n: string; title: string; text: string; large?: boolean }) {
  return (
    <div>
      <p aria-hidden="true" className={`font-extrabold leading-none tracking-tighter text-brand-teal/25 ${large ? "text-8xl md:text-7xl" : "text-4xl md:text-5xl"}`}>{n}</p>
      <h3 className={`mt-4 !tracking-[-0.03em] ${large ? "!text-2xl md:!text-[1.75rem]" : "!text-2xl"}`}>{title}</h3>
      <p className={`mt-3 max-w-[46ch] leading-relaxed text-muted ${large ? "md:text-[1.0625rem]" : ""}`}>{text}</p>
    </div>
  );
}

const cell = "group relative flex flex-col justify-between gap-8 border-b border-line p-6 md:p-7";

export function WhyExplore() {
  return (
    <section id="why-explore" aria-labelledby="why-explore-title" className="section bg-surface">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">WHY EXPLORE INDIA</p>
            <h2 id="why-explore-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.05] !tracking-[-0.04em]">
              Explore Your Dental Options <span className="text-brand-teal">Beyond Australia</span>
            </h2>
          </div>
          <p className="max-w-[52ch] text-muted md:text-[1.0625rem] lg:pb-2">India offers a range of dental providers and treatment options for patients considering care overseas. With personal assistance from Australia, you can explore your options and understand the next steps with greater confidence.</p>
        </Reveal>

        <div className="relative mt-8 border-t border-line">
          <LineDraw axis="x" className="absolute inset-x-0 -top-px h-0.5 bg-brand-teal" />
          <Stagger as="div" className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-12">
            <StaggerItem as="div" className={`${cell} bg-surface-alt md:col-span-7 md:border-r`}>
              <Copy large n="01" title="Explore More Treatment Options" text="Discover selected dental providers in India offering options for dental implants, All-on-4, All-on-6 and full-mouth rehabilitation." />
              <div className="flex flex-wrap items-end justify-between gap-6">
                <ul className="text-sm font-bold text-ink sm:text-base">
                  {["Dental implants", "All-on-4", "All-on-6", "Full-mouth rehabilitation"].map((t) => <li key={t} className="border-t border-brand-teal/25 py-2 pr-8">{t}</li>)}
                </ul>
                <Arch />
              </div>
            </StaggerItem>

            <StaggerItem as="div" className={`${cell} md:col-span-5`}>
              <Copy n="02" title="Support Starts in Australia" text="Have a familiar Australian point of contact to help guide your enquiry and explain the process of exploring dental care in India." />
              <Route />
            </StaggerItem>

            <StaggerItem as="div" className={`${cell} md:col-span-5 md:border-r`}>
              <Copy n="03" title="Understand Your Options" text="Explore information from selected dental providers and review treatment estimates before deciding how you would like to proceed." />
              <Sheets />
            </StaggerItem>

            <StaggerItem as="div" className={`${cell} md:col-span-7 md:px-14`}>
              <Copy n="04" title="Decide at Your Own Pace" text="Get an individual assessment and understand the next steps without any obligation to proceed." />
              <Path />
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
