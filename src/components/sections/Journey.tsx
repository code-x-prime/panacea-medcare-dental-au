/*
 * 14 Journey: one route in two legs of four. From lg the steps sit alternately above and below the
 * route; below lg it is a single vertical timeline. Step wording comes from data/journey.ts.
 */
import { Icon, type IconName } from "@/components/ui/Icon";
import { journey } from "@/data/journey";
import { whatsappHref } from "@/config/site";
import { LineDraw, Reveal } from "@/components/motion";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { JourneyMarker } from "./JourneyMarker";

const icons: IconName[] = ["contact", "imaging", "hospital", "explore", "compare", "travel", "treatment", "follow-up"];
const legs = [journey.slice(0, 4), journey.slice(4)];
const small = "text-xs font-bold uppercase tracking-[0.14em]";

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="section overflow-hidden bg-surface-alt">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className={`${small} text-brand-teal`}>YOUR JOURNEY, STEP BY STEP</p>
            <h2 id="journey-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">Your Dental Journey, <span className="text-brand-teal">Made Easier to Understand</span></h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-[50ch] text-muted md:text-[1.0625rem]">From your first enquiry to exploring treatment options in India, understand the steps involved and the support available along the way.</p>
            <p aria-hidden className={`${small} mt-5 flex items-center gap-3 text-brand-teal`}>Perth <span className="h-0 w-24 border-t-2 border-dashed border-brand-teal" /> India</p>
          </div>
        </Reveal>

        <div className="mx-auto mt-8 max-w-2xl lg:mt-8 lg:max-w-none">
          {legs.map((leg, l) => (
            <div key={l}>
              {/* The turn from step 04 back to step 05. */}
              {l === 1 && (
                <div aria-hidden className="relative hidden h-14 lg:block">
                  <span className="absolute left-4 right-[calc(25%-1rem)] top-1/2 border-t-2 border-dashed border-brand-teal/50" />
                  <span className="absolute right-[calc(25%-1rem)] top-0 h-1/2 border-l-2 border-dashed border-brand-teal/50" />
                  <span className="absolute bottom-0 left-4 h-1/2 border-l-2 border-dashed border-brand-teal/50" />
                </div>
              )}
              <ol start={l * 4 + 1} className="lg:grid lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
                {leg.map(([title, text], j) => {
                  const i = l * 4 + j;
                  const above = j % 2 === 0;
                  return (
                    <li key={title} className="relative flex gap-5 pb-8 last:pb-8 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:pb-0">
                      {/* Vertical route (mobile and tablet), then the horizontal one. */}
                      {i < 7 && <LineDraw axis="y" className="absolute -bottom-1 left-[0.9375rem] top-8 w-0.5 lg:hidden" />}
                      <div className="contents lg:row-start-2 lg:block lg:py-4">
                        <div className="relative lg:h-8">
                          <JourneyMarker />
                          {j < 3 && <><span aria-hidden className="absolute inset-x-0 left-8 top-[0.9375rem] hidden h-0.5 bg-line lg:block" /><LineDraw axis="x" className="absolute inset-x-0 left-8 top-[0.9375rem] hidden h-0.5 lg:block" /></>}
                        </div>
                      </div>
                      <Reveal delay={j * 0.06} className={`min-w-0 flex-1 lg:pr-6 ${above ? "lg:row-start-1 lg:self-end" : "lg:row-start-3"}`}>
                        <div className={above ? "lg:border-b-2 lg:border-brand-teal lg:pb-3" : "lg:border-t-2 lg:border-brand-teal lg:pt-3"}>
                          <div className="flex items-center gap-3"><span className="icon-tile"><Icon name={icons[i]} size={36} /></span><p aria-hidden className="text-3xl font-extrabold leading-none tracking-[-0.05em] text-brand-teal">{String(i + 1).padStart(2, "0")}</p></div>
                          <h3 className="mt-2 !text-lg !font-extrabold !leading-snug lg:!text-xl">{title}</h3>
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{text}</p>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted lg:mt-6">Treatment may require more than one visit. An online review does not guarantee that you are suitable for treatment.</p>

        <Reveal className="mt-8 flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h3 className="!text-2xl !font-extrabold !tracking-[-0.03em]">Have questions about your next step?</h3>
            <p className="mt-1 text-muted">Speak with our Australian Patient Coordinator for personal assistance.</p>
          </div>
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn-primary shrink-0"><WhatsAppIcon />CONTACT STELLA</a>
        </Reveal>
      </div>
    </section>
  );
}
