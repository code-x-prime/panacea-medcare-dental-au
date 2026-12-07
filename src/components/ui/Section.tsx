import { Reveal } from "@/components/motion";

const tones = { surface: "bg-surface", alt: "bg-surface-alt", band: "on-dark bg-band text-white" };
export type Tone = keyof typeof tones;

export function SectionHeading({ id, title, intro, tone = "surface", center = false }: { id: string; title: string; intro?: React.ReactNode; tone?: Tone; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={`${id}-title`}>{title}</h2>
      {intro && <div className={`mt-5 max-w-[65ch] space-y-3 ${center ? "mx-auto" : ""} ${tone === "band" ? "text-teal-100" : "text-muted"}`}>{intro}</div>}
    </Reveal>
  );
}

export function Section({ id, tone = "surface", title, intro, center, children }: { id: string; tone?: Tone; title: string; intro?: React.ReactNode; center?: boolean; children?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${tones[tone]}`}>
      <div className="wrap">
        <SectionHeading id={id} title={title} intro={intro} tone={tone} center={center} />
        {children}
      </div>
    </section>
  );
}
