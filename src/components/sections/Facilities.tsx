/*
 * 13 Facilities: a photo tour in two rooms. Artemis is wide and horizontal on white; Kapoor is
 * vertical and staggered on dark teal. Photos with a clearly identifiable patient are left out.
 * TODO(client): accessibility details are not supplied; do not claim them.
 */
import { artemisProfile } from "@/data/providers";
import { Reveal } from "@/components/motion";
import { FacilityTour, type Shot } from "./FacilityTour";

const artemis: Shot[] = [
  { id: "artemisReception", caption: "Reception", cell: "col-span-2 md:col-span-12", frame: "aspect-[4/3] md:aspect-[21/9] rounded-3xl md:rounded-tl-[10rem]" },
  { id: "artemisTwo", caption: "Dental treatment room", cell: "md:col-span-5", frame: "aspect-square md:aspect-[5/4] rounded-2xl" },
  { id: "artemisTeamDesk", caption: "Dental chair and desk", cell: "md:col-span-4", frame: "aspect-square md:aspect-[4/4] rounded-2xl" },
  { id: "artemisRoom", caption: "Treatment room entrance", cell: "col-span-2 md:col-span-3", frame: "aspect-[4/3] md:aspect-[3/4] rounded-2xl" },
];

const kapoor: Shot[] = [
  { id: "kapoorReception", caption: "Reception", cell: "col-span-2", frame: "aspect-[4/3] rounded-3xl" },
  { id: "kapoorRooms", caption: "Treatment room", cell: "", frame: "aspect-[2/3] md:aspect-[13/20] rounded-t-[999px] rounded-b-3xl" },
  { id: "kapoorWaiting", caption: "Waiting area", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorDentalArea", caption: "Dental area", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorOperatory1", caption: "Operatory 1", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorOperatory2", caption: "Operatory 2", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorCorridor", caption: "Corridor and waiting seats", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorConsult", caption: "Consultation room", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorDesk", caption: "Consultation desk", cell: "", frame: "aspect-[4/3] rounded-2xl" },
  { id: "kapoorCerts", caption: "Certificate wall", cell: "col-span-2", frame: "aspect-[4/3] md:aspect-[8/3] rounded-2xl" },
];

function Heading({ n, name, location, children, dark = false }: { n: string; name: string; location: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Reveal className="mb-6 grid gap-4 border-t pt-6 lg:grid-cols-[7fr_5fr] lg:gap-10">
      <div>
        <p className={`text-xs font-bold uppercase tracking-[0.14em] ${dark ? "text-teal-100" : "text-brand-teal"}`}>Gallery {n} · {location}</p>
        <h3 className="mt-2 !text-2xl !font-extrabold !tracking-[-0.035em] md:!text-[1.75rem]">{name}</h3>
      </div>
      <p className={`max-w-[55ch] ${dark ? "text-teal-100" : "text-muted"}`}>{children}</p>
    </Reveal>
  );
}

export function Facilities() {
  return (
    <section id="facilities" aria-labelledby="facilities-title" className="overflow-hidden bg-surface">
      <div className="wrap section">
        <Reveal className="mx-auto mb-8 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">EXPLORE OUR PROVIDER FACILITIES</p>
          <h2 id="facilities-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.07] !tracking-[-0.04em]">A Closer Look at Our Dental Care Environments</h2>
          <p className="mt-5 text-muted md:text-[1.0625rem]">Explore the facilities and surroundings of our selected dental providers in Gurugram, Delhi NCR, through genuine photographs.</p>
        </Reveal>

        <Heading n="01" name="Artemis Hospitals" location="Sector 51, Gurugram, Delhi NCR, India">
          {artemisProfile.accreditation} The accreditation relates to the hospital; ask us for its current scope.
        </Heading>
        <FacilityTour label="Artemis Hospitals photos" shots={artemis} grid="grid grid-cols-2 items-start gap-4 md:grid-cols-12 md:gap-5" />
      </div>

      <div className="on-dark section rounded-t-[2.5rem] bg-band text-white md:rounded-t-[5rem]">
        <div className="wrap">
          <Heading dark n="02" name="Kapoor's Safe Hands Dental & Healthcare Centre" location="Sector 43, Gurugram, Delhi NCR, India">
            Tell us about any access or patient support needs so they can be checked before you travel.
          </Heading>
          <FacilityTour label="Kapoor's Safe Hands Dental photos" shots={kapoor} grid="grid grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-5" />
        </div>
      </div>
    </section>
  );
}
