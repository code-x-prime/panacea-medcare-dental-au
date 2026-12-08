/*
 * 02 Hero. Editorial composition that fits one desktop screen: one
 * dominant Artemis image and a Kapoor arch stepping out of it. Stella's profile belongs to section 03.
 */
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { site } from "@/config/site";
import { media } from "@/data/media";
import { FormCta } from "@/components/ui/Cta";
import { Stagger, StaggerItem } from "@/components/motion";

const points = ["Personal contact in Australia", "Two dental provider options to explore", "Individual treatment assessment", "Transparent treatment estimates", "No obligation to proceed"];
/** Entrance is transform-only, so nothing waits to be painted. */
const delay = (s: number) => ({ animationDelay: `${s}s` });
const cta = "group w-full sm:w-auto lg:!min-h-12 lg:!px-5 lg:!text-[0.8125rem]";

function Caption({ n, children, className = "" }: { n: string; children: React.ReactNode; className?: string }) {
  return (
    <figcaption className={`mt-2.5 flex items-baseline gap-2 text-xs font-bold leading-tight text-ink sm:text-sm ${className}`}>
      <span aria-hidden className={"font-extrabold tabular-nums text-brand-teal"}>{n}</span>
      {children}
    </figcaption>
  );
}

export function Hero() {
  const c = site.coordinator;
  const artemis = media.artemisReception;
  const kapoor = media.kapoorCorridor;
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface-alt lg:flex lg:h-[calc(100svh-9.5rem)] lg:max-h-[52rem] lg:min-h-[33rem] lg:flex-col">
      {/* On desktop the hero fills exactly one screen: type scales with height, photos take what is left. */}
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-y-8 pb-6 pt-6 md:pt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[7fr_5fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-x-10 lg:py-[clamp(1rem,3vh,2.5rem)]">
        <div className="lg:self-center">
          <p className="animate-rise text-[0.6875rem] font-bold uppercase leading-relaxed tracking-[0.16em] text-brand-teal sm:text-xs sm:tracking-[0.18em]">
            DENTAL CARE IN INDIA · PERSONAL SUPPORT IN AUSTRALIA
          </p>
          <h1 id="hero-title" className="mt-4 !text-[clamp(1.75rem,7.6vw,2.5rem)] !font-extrabold !leading-[1.08] !tracking-[-0.04em] md:!text-[2.75rem] lg:mt-[clamp(0.5rem,2vh,1.25rem)] lg:!text-[clamp(2rem,min(3.3vw,6vh),3.25rem)]">
            <span style={delay(0.05)} className="animate-rise block">Explore Dental Treatment</span>{" "}
            <span style={delay(0.13)} className="animate-rise block">in India with <span className="text-brand-teal">Personal Support</span></span>
          </h1>
          <div style={delay(0.2)} className="animate-rise">
            <p className="mt-5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted md:text-[1.0625rem] lg:mt-[clamp(0.75rem,2.5vh,1.5rem)] lg:text-[clamp(0.9375rem,2.2vh,1.125rem)]">Considering dental implants, All-on-4/All-on-6 or full-mouth rehabilitation? Explore treatment options with selected dental providers in India, with personalised assistance from our Australian Patient Coordinator.</p>
            <div data-hero-cta className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-[clamp(0.875rem,3vh,2rem)]">
              <a href={c.phoneHref} className={`btn-primary ${cta}`}><Phone aria-hidden className="size-4 shrink-0" />SPEAK TO OUR AUSTRALIAN COORDINATOR</a>
              <FormCta className={`btn-secondary ${cta}`}>REQUEST MY DENTAL ASSESSMENT<ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" /></FormCta>
            </div>
            <p className="mt-4 flex items-center gap-2.5 text-sm font-semibold text-muted">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
              Based in Perth · Reply within {c.responseMinutes} minutes
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-9 lg:h-full lg:min-h-0 lg:max-w-none lg:pb-0">
          <figure className="ml-[16%] lg:absolute lg:bottom-8 lg:left-[18%] lg:right-0 lg:top-0 lg:ml-0 lg:flex lg:flex-col">
            <div className="animate-unveil relative aspect-[4/3] overflow-hidden rounded-3xl rounded-tl-[6rem] bg-teal-100 shadow-lift md:rounded-tl-[9rem] lg:aspect-auto lg:min-h-0 lg:flex-1">
              <Image src={artemis.src} alt={artemis.alt} fill priority placeholder="blur" sizes="(min-width: 1024px) 460px, 84vw" className="object-cover" />
            </div>
            <Caption n="01" className="justify-end text-right">Artemis Hospitals, Gurugram</Caption>
          </figure>

          <figure className="absolute bottom-0 left-0 w-[34%] max-w-60 lg:flex lg:h-[66%] lg:w-[40%] lg:flex-col">
            <div style={delay(0.35)} className="animate-unveil arch relative aspect-[3/4.3] overflow-hidden border-4 border-surface-alt bg-teal-100 shadow-lift md:border-8 lg:aspect-auto lg:min-h-0 lg:flex-1">
              <Image src={kapoor.src} alt={kapoor.alt} fill priority placeholder="blur" sizes="(min-width: 1024px) 240px, 34vw" className="object-cover" />
            </div>
            <Caption n="02">{site.providers.kapoorShort}</Caption>
          </figure>
        </div>
      </div>

      <div className="border-t border-line bg-surface">
        <Stagger className="wrap grid grid-cols-2 gap-x-4 gap-y-4 py-6 md:grid-cols-3 lg:grid-cols-5 lg:py-[clamp(0.75rem,2vh,1.25rem)] lg:gap-x-0">
          {points.map((point) => (
            <StaggerItem key={point} className="flex items-start gap-2.5 text-[0.8125rem] font-semibold leading-snug sm:text-sm lg:border-l lg:border-line lg:px-5 lg:first:border-l-0 lg:first:pl-0">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-teal" strokeWidth={2.5} />
              {point}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
