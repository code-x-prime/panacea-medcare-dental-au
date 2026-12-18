/*
 * 02 Hero. Editorial composition that fits one desktop screen: one
 * photo for each provider, equal size, stacked. Stella's profile belongs to section 03.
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

export function Hero() {
  const c = site.coordinator;
  const clinic = media.kapoorTreatment;
  const building = media.artemisBuilding;
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-surface-alt lg:flex lg:h-[calc(100svh-9.5rem)] lg:max-h-[52rem] lg:min-h-[33rem] lg:flex-col">
      {/* On desktop the hero fills exactly one screen: type scales with height, photos take what is left. */}
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-y-8 pb-6 pt-6 md:pt-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[14fr_11fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-x-8 lg:py-[clamp(1rem,3vh,2.5rem)]">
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

        {/* Two wide frames of identical size, stacked, so neither landscape photo is cut off. */}
        <div className="mx-auto grid w-full max-w-xl gap-3 sm:gap-4 lg:h-full lg:min-h-0 lg:max-w-none lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {[
            { photo: building, caption: "Artemis Hospitals, Gurugram, Delhi NCR", focus: "object-[50%_28%]", shape: "rounded-tr-[4.5rem]" },
            { photo: clinic, caption: site.providers.kapoorName, focus: "object-[50%_42%]", shape: "rounded-bl-[4.5rem]" },
          ].map(({ photo, caption, focus, shape }, i) => (
            <figure key={caption} className="lg:flex lg:min-h-0 lg:flex-col">
              <div style={delay(i * 0.2)} className={`animate-unveil zoom relative aspect-[16/10] overflow-hidden rounded-3xl border-4 border-surface bg-teal-100 lg:aspect-auto lg:min-h-0 lg:flex-1 ${shape}`}>
                <Image src={photo.src} alt={photo.alt} fill priority quality={90} placeholder="blur" sizes="(min-width: 1024px) 700px, 100vw" className={`object-cover ${focus}`} />
              </div>
              {/* The name sits under the photo so nothing covers the picture. */}
              <figcaption className="mt-1.5 text-center text-xs font-bold leading-tight text-ink sm:text-[0.8125rem]">{caption}</figcaption>
            </figure>
          ))}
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
