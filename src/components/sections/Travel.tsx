/* Optional sightseeing: a display-only row of destination arches. */
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import agra from "../../../public/images/travel/agra.webp";
import goa from "../../../public/images/travel/goa.webp";
import jaipur from "../../../public/images/travel/jaipur.webp";
import kerala from "../../../public/images/travel/kerala.webp";

// Licensed stock photos (Magnific). They show destinations only, not providers or patients.
const places = [
  { name: "Agra", highlight: "Taj Mahal", photo: agra, focus: "object-center", alt: "The Taj Mahal in Agra reflected in water at sunrise" },
  { name: "Goa", highlight: "Beaches", photo: goa, focus: "object-[22%_50%]", alt: "Sandy beach with palm trees in Goa" },
  { name: "Jaipur", highlight: "Hawa Mahal", photo: jaipur, focus: "object-center", alt: "Hawa Mahal palace in Jaipur" },
  { name: "Kerala", highlight: "Backwaters", photo: kerala, focus: "object-[50%_50%]", alt: "Houseboat on the Kerala backwaters" },
];

export function Travel() {
  return (
    <section id="travel" aria-labelledby="travel-title" className="section bg-surface-alt">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">TRAVEL IN INDIA</p>
          <h2 id="travel-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">We Also Arrange <span className="text-brand-teal">Travel Packages</span></h2>
          <p className="mt-4 text-muted md:text-[1.0625rem]">See some of India during your visit, from royal monuments to quiet beaches and backwaters.</p>
        </Reveal>

        <Stagger as="div" className="mt-8 grid grid-cols-2 gap-3 pb-6 md:gap-5 lg:grid-cols-4">
          {places.map((p, i) => (
            <StaggerItem as="div" key={p.name} className={i % 2 ? "translate-y-6" : ""}>
              <figure className="zoom arch relative aspect-[3/4.4] overflow-hidden border-4 border-surface bg-teal-100 shadow-lift md:border-[6px]">
                <Image src={p.photo} alt={p.alt} fill sizes="(min-width: 1024px) 600px, 100vw" placeholder="blur" className={`object-cover ${p.focus}`} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3 pb-4 pt-16 text-center text-white">
                  <span className="block text-xl font-extrabold tracking-tight md:text-2xl">{p.name}</span>
                  <span className="mt-1 block text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-teal-100 md:text-xs">{p.highlight}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mx-auto mt-5 max-w-[75ch] text-center text-sm text-muted">Travel packages are optional and separate from dental treatment costs. Please check with your treating dentist before travelling or swimming after any procedure.</p>
      </div>
    </section>
  );
}
