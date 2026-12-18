/* 09 Kapoor clinic: centred masthead and a photo triptych, deliberately unlike section 08. */
import { site } from "@/config/site";
import { media } from "@/data/media";
import { Video } from "@/components/ui/Video";
import { Reveal } from "@/components/motion";
import { KapoorGallery } from "./KapoorGallery";

const fullName = site.providers.kapoorName;
const address = "C-1533, Vyapar Kendra Road, opposite ROF Portico Mall, Sushant Lok Phase I, Sector 43, Gurugram 122009, Delhi NCR, India";
const specialities = ["Implantology", "Oral & maxillofacial surgery", "Cosmetic dentistry", "Periodontics", "Prosthodontics", "Orthodontics", "Endodontics"];
const services = ["Dental implants", "Full-mouth rehabilitation", "Smile makeovers", "Veneers", "Porcelain crowns", "Metal-free crowns", "Dental bridges", "Dentures", "Root canal treatment", "Extractions", "Tooth-coloured restorations", "Teeth whitening", "Braces", "Invisalign", "Laser dentistry", "Children's dentistry"];
// Clinic-supplied statements; keep them attributed to the clinic.
const practices = ["Class B autoclave and UV sterilisation", "Disposable kits and cross-infection control", "Digital X-rays", "3D smile mock-ups", "Itemised bills"];

export function KapoorProfile() {
  const videos: readonly string[] = site.media.kapoorVideos;
  const facts = [
    ["Provider", fullName],
    ["Address", address],
    ["Established", "2018"],
    ["From the airport", "18 km"],
    ["Dental chairs", "2"],
    ["Setting", "Dedicated dental clinic"],
    ["Dentist", site.providers.kapoorDentist],
  ];
  return (
    <section id="kapoor" aria-labelledby="kapoor-title" className="section bg-surface">
      <div className="wrap">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">OUR DENTAL PROVIDER · GURUGRAM</p>
          <h2 id="kapoor-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.06] !tracking-[-0.04em]">Meet Kapoor&apos;s <span className="text-brand-teal">Safe Hands Dental</span></h2>
          <p className="mt-4 font-bold">Sector 43, Gurugram, Delhi NCR, India</p>
          <p className="mx-auto mt-3 max-w-[60ch] text-muted md:text-[1.0625rem]">Explore {fullName}, a dedicated dental clinic offering a range of dental care options for patients considering treatment in India.</p>
        </Reveal>

        <KapoorGallery>
          <Reveal className="mt-8 grid gap-6 border-t border-ink/20 pt-8 lg:grid-cols-[6fr_5fr] lg:gap-10">
            <dl>
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-brand-teal">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-3 text-muted md:text-[1.0625rem]">
              <p>Explore dental treatment options with Dr Rashi Kapoor and the relevant clinical team. Panacea Medcare can help coordinate your enquiry, arrange the appropriate consultation and assist you in understanding the proposed treatment process.</p>
              <p>The treating clinician for implants, oral surgery or other specialist work will be identified for your case.</p>
            </div>
          </Reveal>
          <Reveal className="mt-6 grid gap-4 md:grid-cols-3">
            {([["Specialities", specialities], ["Services", services], ["Hygiene and technology, as described by the clinic", practices]] as const).map(([title, items]) => (
              <div key={title} className="rounded-3xl border border-line bg-surface-alt p-5">
                <h3 className="!text-sm !font-bold uppercase tracking-[0.12em] text-brand-teal">{title}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((x) => <li key={x} className="rounded-full border border-line bg-surface px-3 py-1 text-sm font-semibold">{x}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
          <p className="mt-3 text-sm text-muted">The clinic&apos;s profile names Straumann and Nobel implants and VITA ceramics, while its rate list quotes an Osstem implant. The brand and material for your case are confirmed in your quotation.</p>
          {videos.map((v, i) => <Video key={v} src={v} poster={media.kapoorCorridor.src.src} label={`Watch clinic video ${i + 1}`} />)}
        </KapoorGallery>
      </div>
    </section>
  );
}
