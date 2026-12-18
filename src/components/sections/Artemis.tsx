/* 08 Artemis Hospitals: photography first, then a ruled profile. Verified facts only. */
import { site } from "@/config/site";
import { artemisProfile } from "@/data/providers";
import { doctors } from "@/data/doctors";
import { media } from "@/data/media";
import { FormCta } from "@/components/ui/Cta";
import { Video } from "@/components/ui/Video";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ArtemisGallery } from "./ArtemisGallery";

const label = "text-xs font-bold uppercase tracking-[0.14em] text-brand-teal";

export function ArtemisProfile() {
  const team = doctors.filter((d) => d.provider === "artemis");
  const facts = [["Provider", "Artemis Hospitals"], ["Location", "Sector 51, Gurugram, Delhi NCR, India"], ["Established", "2007"]];
  return (
    <section id="artemis" aria-labelledby="artemis-title" className="section overflow-hidden bg-surface-alt">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className={label}>OUR PROVIDER NETWORK · GURUGRAM</p>
            <h2 id="artemis-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.04] !tracking-[-0.045em]">Discover <span className="text-brand-teal">Artemis Hospitals</span></h2>
          </div>
          <div className="lg:pb-2">
            <p className="font-bold">Sector 51, Gurugram, Delhi NCR, India</p>
            <p className="mt-2 max-w-[52ch] text-muted md:text-[1.0625rem]">Explore Artemis Hospitals, a JCI Accredited Super Speciality Hospital in Gurugram, Delhi NCR, with dental services and a wider hospital environment for patients considering treatment options in India.</p>
          </div>
        </Reveal>

        <Reveal kind="image" className="mt-6">
          <ArtemisGallery />
        </Reveal>
        {site.media.artemisVideo && <Video src={site.media.artemisVideo} poster={media.artemisReception.src.src} label="Watch the hospital overview" />}

        <Stagger as="div" className="mt-6 grid border-y border-ink/20 sm:grid-cols-3">
          {facts.map(([k, v]) => (
            <StaggerItem as="div" key={k} className="border-line py-4 max-sm:border-b max-sm:last:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
              <dl>
                <dt className={label}>{k}</dt>
                <dd className="mt-1 text-lg font-bold">{v}</dd>
              </dl>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <Reveal>
            <h3 className="!text-2xl !font-extrabold !tracking-[-0.03em]">About Artemis Hospitals</h3>
            <p className="mt-4 text-muted md:text-[1.0625rem]">A multispecialty hospital with a range of medical departments and diagnostic services.</p>
            <p className="mt-3 text-muted">Panacea Medcare can help coordinate an enquiry and connect you with the relevant dental team for an individual clinical assessment.</p>
            <p className="mt-5 border-l-2 border-brand-teal pl-5 font-semibold">{artemisProfile.accreditation}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#facilities" data-provider="artemis" className="btn-teal group">EXPLORE ARTEMIS<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span></a>
              <FormCta provider="artemis" className="btn-primary">REQUEST MY ASSESSMENT</FormCta>
            </div>
          </Reveal>

          <Reveal>
            <h3>Dental services</h3>
            <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
              {artemisProfile.services.map((s) => <li key={s} className="border-b border-line py-3 font-semibold">{s}</li>)}
            </ul>
            <h3 className="mt-6">Clinicians</h3>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {team.map((d) => <li key={d.name} className="border-b border-line py-3 text-sm text-muted"><strong className="block text-base text-ink">{d.name}</strong>{d.title}. {d.experience}.</li>)}
            </ul>
            <h3 className="mt-6">Specialists in Dr. Anjana Satyajit&apos;s team</h3>
            <p className="mt-3 text-muted">{artemisProfile.teamSpecialties.join(" · ")}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
