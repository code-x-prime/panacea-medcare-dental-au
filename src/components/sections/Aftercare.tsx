/*
 * 15 Travel and aftercare: a patient travel guide in four chapters along one route.
 * No destination photography is supplied, so only genuine provider photos are used.
 * Nothing here offers transfers or accommodation: those stay as questions to ask.
 */
import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/Icon";
import { media, type MediaId } from "@/data/media";
import { site } from "@/config/site";
import { FormCta } from "@/components/ui/Cta";
import { ImageReveal, LineDraw, Reveal } from "@/components/motion";

const small = "text-xs font-bold uppercase tracking-[0.14em]";
const noteIcons: Record<string, IconName> = {
  "Accommodation and transport": "stay-transport", "Contact during your stay": "contact", "Length of stay": "stay-length", "Staged treatment": "staged",
  "Recovery and diet": "diet", "If treatment takes longer": "longer", "Follow-up in Australia": "home", "Urgent concerns": "urgent",
};
const route = ["Australia", "India", "Treatment", "Recovery", "Follow-up"];

// The frame has the case manager photo's own shape, so it is never cropped; multiply tints its plain white backdrop.
const team = [
  { id: "stella", place: "Australia", role: "International Patient Coordinator", crop: "object-[50%_25%]" },
  { id: "caseManager", place: "India", role: "Indian Case Manager", crop: "mix-blend-multiply" },
] as const;

function Photo({ id, caption, className, sizes }: { id: MediaId; caption: string; className: string; sizes: string }) {
  return (
    <figure>
      <ImageReveal>
        <div className={`zoom relative overflow-hidden bg-teal-100 shadow-soft ${className}`}>
          <Image src={media[id].src} alt={media[id].alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
        </div>
      </ImageReveal>
      <figcaption className="mt-2 text-xs font-semibold opacity-80">{caption}</figcaption>
    </figure>
  );
}

function Title({ n, label, children, dark = false }: { n: string; label: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <>
      <p className={`${small} ${dark ? "text-teal-100" : "text-brand-teal"}`}>{n} · {label}</p>
      <h3 className="mt-3 !text-[clamp(1.25rem,0.8vw+1rem,1.75rem)] !font-extrabold !leading-tight !tracking-[-0.035em]">{children}</h3>
    </>
  );
}

function Notes({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  return (
    <dl className="mt-6">
      {items.map(([k, v]) => (
        <div key={k} className={`flex items-start gap-4 border-t py-3 ${dark ? "border-white/20" : "border-line"}`}>
          <span className="icon-tile"><Icon name={noteIcons[k]} size={36} /></span>
          <div className="min-w-0">
            <dt className="font-bold">{k}</dt>
            <dd className={`text-[0.9375rem] ${dark ? "text-teal-100" : "text-muted"}`}>{v}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export function Aftercare() {
  return (
    <section id="aftercare" aria-labelledby="aftercare-title" className="overflow-hidden bg-surface">
      <div className="wrap section">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <Reveal>
            <p className={`${small} text-brand-teal`}>YOUR JOURNEY, WITH SUPPORT</p>
            <h2 id="aftercare-title" className="mt-4 !text-[clamp(1.625rem,1.6vw+1.1rem,2.375rem)] !font-extrabold !leading-[1.08] !tracking-[-0.04em]">From Australia to India, <span className="text-brand-teal">With Support at Every Step</span></h2>
            <p className="mt-5 text-muted md:text-[1.0625rem]">Planning dental treatment overseas involves more than choosing a provider. Explore the travel, treatment and aftercare considerations involved, with personal assistance from our Australian Patient Coordinator.</p>
          </Reveal>
          <ul className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 md:gap-5">
            {team.map(({ id, place, role, crop }) => (
              <li key={id} className="flex">
                <Reveal className="flex w-full flex-col items-center rounded-3xl border border-line bg-gradient-to-b from-teal-100 from-0% via-surface via-60% to-surface px-3 pb-5 pt-5 text-center shadow-soft md:px-5 md:pb-7 md:pt-8">
                  <div className="relative isolate aspect-[207/266] w-full max-w-[14rem] overflow-hidden rounded-2xl bg-teal-100 shadow-soft ring-4 ring-white">
                    <Image src={media[id].src} alt={media[id].alt} fill sizes="(min-width: 768px) 224px, 40vw" placeholder="blur" className={`object-cover ${crop}`} />
                  </div>
                  <p className={`${small} mt-4 text-brand-teal md:mt-6`}>{place}</p>
                  <p className="mt-1.5 text-sm font-extrabold leading-snug tracking-tight text-ink md:text-lg">{role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* The route: vertical on small screens, horizontal from md. */}
        <ol aria-label="Journey stages" className="relative mt-8 grid gap-5 md:grid-cols-5 md:gap-0 lg:mt-8">
          <LineDraw axis="y" className="absolute bottom-3 left-[0.4375rem] top-3 w-0.5 md:hidden" />
          <LineDraw axis="x" className="absolute left-2 right-[calc(20%-0.5rem)] top-[0.4375rem] hidden h-0.5 md:block" />
          {route.map((r) => (
            <li key={r} className="relative flex items-center gap-4 md:block">
              <span aria-hidden className="block size-4 shrink-0 rounded-full border-[3px] border-brand-teal bg-surface" />
              <span className={`${small} md:mt-3 md:block`}>{r}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-6 border-t border-line pt-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <Reveal>
            <Title n="01" label="Australia">Before You Travel</Title>
            <p className="mt-4 text-muted">Prepare at your own pace before committing to any travel.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {["Discuss your enquiry and treatment requirements.", "Share available dental records and reports.", "Explore provider options and treatment estimates.", "Understand the proposed treatment schedule.", "Make your own informed travel decision."].map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-line py-4 font-semibold">
                  <span aria-hidden className="font-extrabold text-brand-teal">{String(i + 1).padStart(2, "0")}</span>{t}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <div className="on-dark section bg-band text-white">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-6 md:grid-cols-[5fr_6fr] lg:gap-12">
          <Photo id="kapoorRooms" caption="Treatment room, Kapoor's Safe Hands Dental" sizes="(min-width: 768px) 460px, 100vw" className="mx-auto aspect-[3/4] w-full max-w-md rounded-3xl" />
          <Reveal>
            <Title dark n="02" label="Gurugram, Delhi NCR, India">Arriving in India</Title>
            <p className="mt-4 text-teal-100">Prepare for your visit to Gurugram, Delhi NCR. Settle these questions before you book.</p>
            <Notes dark items={[
              ["Accommodation and transport", "Ask whether help with accommodation and local transport is available."],
              ["Contact during your stay", "Know who to contact at the provider and at Panacea Medcare before you travel."],
            ]} />
          </Reveal>
        </div>
      </div>

      <div className="wrap section">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[6fr_5fr] lg:gap-12">
          <Reveal>
            <Title n="03" label="Treatment and recovery">Treatment &amp; Recovery</Title>
            <p className="mt-4 text-muted md:text-[1.0625rem]">Your treatment plan and recovery requirements will depend on your individual clinical assessment and the recommendations of your treating dental team.</p>
            <Notes items={[
              ["Length of stay", "Your dentist advises the estimated stay for your treatment plan."],
              ["Staged treatment", "Some treatment needs healing time and a repeat trip."],
              ["Recovery and diet", "Ask about recovery time and any temporary diet restrictions."],
              ["If treatment takes longer", "Confirm how extra time and costs would be handled, and keep travel plans flexible."],
            ]} />
          </Reveal>
          <div className="lg:pt-8">
            <Photo id="artemisTwo" caption="Dental treatment room, Artemis Hospitals" sizes="(min-width: 1024px) 500px, 100vw" className="aspect-[4/3] rounded-3xl rounded-br-[6rem] lg:aspect-[4/5]" />
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-line pt-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <Reveal>
            <Title n="04" label="Home again">Follow-up &amp; Aftercare</Title>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted md:text-[1.0625rem]">After treatment, follow the aftercare instructions provided by your treating dental team. If you have questions about your coordination or next steps, you can contact our Australian Patient Coordinator.</p>
            <p className="mt-3 font-semibold">Clinical aftercare and medical advice come from your treating provider, not from Panacea Medcare.</p>
            <Notes items={[
              ["Follow-up in Australia", "Agree what follow-up the provider offers and who will care for you at home."],
              ["Urgent concerns", "In an emergency, seek local medical care immediately."],
            ]} />
            {/* The emergency number above stays; the coordinator is for non-urgent questions only. */}
            <div className="mb-6 rounded-2xl border border-line bg-surface p-5 shadow-soft">
              <p className={`${small} text-brand-teal`}>Coordination questions (not for emergencies)</p>
              <a href={site.coordinator.phoneHref} className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-2xl font-extrabold tracking-tight text-ink hover:text-brand-teal md:text-3xl">
                <span>{site.coordinator.name}</span>
                <span className="tabular-nums text-brand-teal">{site.coordinator.phoneDisplay}</span>
              </a>
              <p className="mt-1 text-sm text-muted">{site.coordinator.title}</p>
            </div>
            <p className="flex items-start gap-3 border-l-4 border-brand-teal bg-surface-alt p-5 font-semibold"><Icon name="alert" size={32} />Keep access to appropriate dental care in Australia.</p>
          </Reveal>
        </div>

        <Reveal className="mt-8 rounded-3xl bg-surface-alt px-5 py-6 text-center md:px-10">
          <h3 className="!text-[clamp(1.25rem,0.8vw+1rem,1.75rem)] !font-extrabold !tracking-[-0.035em]">Planning to Explore Treatment in India?</h3>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.coordinator.phoneHref} className="btn-primary">SPEAK TO OUR AUSTRALIAN COORDINATOR</a>
            <FormCta className="btn-secondary">REQUEST MY DENTAL ASSESSMENT</FormCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
