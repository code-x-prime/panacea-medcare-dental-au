/*
 * 12 Dentists. Alternating editorial spreads, one per dentist, built only from data/doctors.ts.
 * A field that was not supplied is left out; a missing portrait becomes initials.
 */
import Image from "next/image";
import { doctors, type Doctor } from "@/data/doctors";
import { media } from "@/data/media";
import { site } from "@/config/site";
import { FormCta } from "@/components/ui/Cta";
import { ImageReveal, Reveal } from "@/components/motion";

const providerName = { artemis: site.providers.artemisName, kapoor: site.providers.kapoorName };
const small = "text-xs font-bold uppercase tracking-[0.14em]";

function Portrait({ d }: { d: Doctor }) {
  const initials = d.name.replace(/^Dr\.? /, "").split(" ").map((w) => w[0]).join("");
  const photo = d.photo ? media[d.photo] : null;
  return (
    <ImageReveal className="mx-auto w-full max-w-sm lg:max-w-md">
      <div className="zoom relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-teal-100 shadow-soft">
        {photo ? (
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 448px, 90vw" placeholder="blur" className="object-cover object-top" />
        ) : (
          <span aria-hidden className="absolute inset-0 flex items-center justify-center text-8xl font-extrabold tracking-tighter text-brand-teal">{initials}</span>
        )}
      </div>
    </ImageReveal>
  );
}

function Profile({ d, flip }: { d: Doctor; flip: boolean }) {
  const rows = [
    ["Qualifications", d.qualifications],
    ["Experience", d.experience],
    ["Specialisations", d.areas?.join(" · ")],
    ["Role in treatment", d.role],
    ["Memberships and clearances", d.memberships?.join(" · ")],
    ...(d.details?.map((x) => [x.label, x.value]) ?? []),
  ].filter((r): r is [string, string] => Boolean(r[1]));
  return (
    <article aria-label={d.name} className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 border-t border-line py-8 md:grid-cols-[5fr_7fr] md:gap-8 lg:gap-12 lg:py-8">
      <div className={flip ? "md:order-2" : ""}><Portrait d={d} /></div>
      <Reveal>
        <p className={`${small} inline-block rounded-full border border-brand-teal bg-surface px-4 py-1.5 text-brand-teal`}>{providerName[d.provider]}</p>
        <h3 className="mt-5 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.08] !tracking-[-0.04em]">{d.name}</h3>
        {d.title && <p className="mt-2 text-lg font-bold text-brand-teal md:text-xl">{d.title}</p>}
        {d.tagline && <p className="mt-5 border-l-2 border-brand-teal pl-5 text-lg text-muted">“{d.tagline}”</p>}
        {rows.length > 0 && (
          <dl className="mt-6">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-line py-3 lg:grid-cols-[12rem_1fr] lg:gap-6">
                <dt className={`${small} text-muted lg:pt-1`}>{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </Reveal>
    </article>
  );
}

function TeamCard({ d }: { d: Doctor }) {
  const photo = d.photo ? media[d.photo] : null;
  return (
    <article aria-label={d.name} className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
      {photo && (
        <div className="relative aspect-[4/5] bg-teal-100">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw" placeholder="blur" className="object-cover object-top" />
        </div>
      )}
      <div className="p-3 sm:p-4">
        <h4 className="text-base font-extrabold leading-tight tracking-tight">{d.name}</h4>
        <p className="mt-1 text-sm font-bold leading-snug text-brand-teal">{d.title}</p>
        <p className="mt-2 text-xs text-muted">{d.experience}</p>
        <details className="group mt-1 text-xs">
          <summary className="link cursor-pointer list-none !text-xs">Profile<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
          <div className="space-y-1.5 text-muted">
            {d.qualifications && <p>{d.qualifications}</p>}
            {d.memberships && <p>{d.memberships.join(" · ")}</p>}
            {d.areas && <p>{d.areas.join(" · ")}</p>}
          </div>
        </details>
      </div>
    </article>
  );
}

export function Dentists() {
  const team = doctors.filter((d) => d.compact);
  return (
    <section id="dentists" aria-labelledby="dentists-title" className="section bg-surface-alt">
      <div className="wrap">
        <Reveal className="grid gap-6 pb-6 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-10">
          <div>
            <p className={`${small} text-brand-teal`}>MEET THE DENTAL PROFESSIONALS</p>
            <h2 id="dentists-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.06] !tracking-[-0.04em]">Meet the People Behind <span className="text-brand-teal">Your Dental Care</span></h2>
          </div>
          <p className="max-w-[50ch] text-muted md:text-[1.0625rem] lg:pb-2">Get to know the dental professionals associated with our selected providers in India. Explore their available profiles and understand the services they offer.</p>
        </Reveal>

        {doctors.filter((d) => !d.compact).map((d, i) => <Profile key={d.name} d={d} flip={i % 2 === 1} />)}

        <Reveal className="border-t border-line py-8">
          <h3 className="!text-xl !font-extrabold !tracking-[-0.03em] md:!text-2xl">Specialists at {site.providers.kapoorShort}</h3>
          <div className="mt-5 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {team.map((d) => <TeamCard key={d.name} d={d} />)}
          </div>
        </Reveal>

        <div className="border-t border-line pt-6 text-center">
          <FormCta className="btn-primary w-full sm:w-auto">REQUEST A CONSULTATION</FormCta>
        </div>
      </div>
    </section>
  );
}
