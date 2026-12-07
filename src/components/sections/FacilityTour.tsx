"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { media, type MediaId } from "@/data/media";
import { Stagger, StaggerItem } from "@/components/motion";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox"), { ssr: false });

export type Shot = { id: MediaId; caption: string; cell: string; frame: string };

/** One provider's photo tour: the layout comes from each shot, the viewer is the shared Lightbox. */
export function FacilityTour({ label, shots, grid }: { label: string; shots: Shot[]; grid: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const ids = shots.map((s) => s.id);
  return (
    <div role="group" aria-label={label}>
      <Stagger as="div" className={grid}>
        {shots.map((s, i) => (
          <StaggerItem as="div" key={s.id} className={s.cell}>
            <figure className="flex h-full flex-col">
              <button type="button" onClick={() => setOpen(i)} className={`zoom relative block w-full cursor-pointer overflow-hidden bg-teal-100 shadow-soft ${s.frame}`}>
                <Image src={media[s.id].src} alt={media[s.id].alt} fill sizes={i === 0 ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 40vw, 50vw"} placeholder="blur" className="object-cover" />
                <span className="sr-only"> (view larger)</span>
              </button>
              <figcaption className="mt-2 text-xs font-semibold opacity-80 sm:text-sm">{s.caption}</figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
      {open !== null && <Lightbox ids={ids} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
