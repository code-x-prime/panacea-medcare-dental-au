"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { media, type MediaId } from "@/data/media";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox"), { ssr: false });

// Order matters: the grid fills row by row (building + department, then reception + two rooms).
// The examination photo is left out here because the patient is identifiable.
const shots: { id: MediaId; caption: string; area: string; sizes: string }[] = [
  { id: "artemisBuilding", caption: "Artemis Hospitals, Gurugram, Delhi NCR", area: "w-full shrink-0 aspect-[4/3] md:col-span-7 md:aspect-auto rounded-3xl", sizes: "(min-width: 768px) 58vw, 100vw" },
  { id: "artemisTwo", caption: "Dental department", area: "aspect-[4/3] md:col-span-5 md:aspect-auto rounded-2xl", sizes: "(min-width: 768px) 42vw, 66vw" },
  { id: "artemisReception", caption: "Artemis Hospitals reception", area: "aspect-[4/3] md:col-span-7 md:aspect-auto rounded-2xl", sizes: "(min-width: 768px) 58vw, 66vw" },
  { id: "artemisRoom", caption: "Treatment room", area: "aspect-[4/3] md:col-span-2 md:aspect-auto rounded-2xl", sizes: "(min-width: 768px) 17vw, 66vw" },
  { id: "artemisTeamDesk", caption: "Dental chair and desk", area: "aspect-[4/3] md:col-span-3 md:aspect-auto rounded-2xl", sizes: "(min-width: 768px) 25vw, 66vw" },
];
const ids = shots.map((s) => s.id);

export function ArtemisGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, (p) => (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches ? (0.5 - p) * 30 : 0));

  const shot = (s: (typeof shots)[number], i: number) => (
    <button key={s.id} type="button" onClick={() => setOpen(i)} className={`zoom relative block cursor-pointer overflow-hidden bg-teal-100 shadow-soft ${s.area} ${i ? "w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto" : ""}`}>
      {i === 0 ? (
        <m.span style={{ y }} className="absolute inset-x-0 -inset-y-4 block">
          <Image src={media[s.id].src} alt={media[s.id].alt} fill sizes={s.sizes} placeholder="blur" className="object-cover object-[50%_20%]" />
        </m.span>
      ) : (
        <Image src={media[s.id].src} alt={media[s.id].alt} fill sizes={s.sizes} placeholder="blur" className="object-cover" />
      )}
      <span className="absolute bottom-3 left-3 rounded-full bg-surface px-3 py-1 text-xs font-bold text-ink">{s.caption}</span>
      <span className="sr-only"> (view larger)</span>
    </button>
  );

  return (
    <div ref={ref} aria-label="Artemis Hospitals photos" role="group">
      {/* Phones: lead photo, then a swipe row. From md: one asymmetric grid. */}
      <div className="flex flex-col gap-3 md:grid md:auto-rows-[15rem] md:grid-cols-12 lg:auto-rows-[18rem]">
        {shot(shots[0], 0)}
        <div className="flex snap-x gap-3 overflow-x-auto pb-1 md:contents">{shots.slice(1).map((s, i) => shot(s, i + 1))}</div>
      </div>
      {open !== null && <Lightbox ids={ids} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
