"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { media, type MediaId } from "@/data/media";

const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

export function Gallery({ ids, label }: { ids: MediaId[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="mt-5 grid auto-rows-[9rem] grid-cols-2 gap-3 md:auto-rows-[12rem] md:grid-cols-4" aria-label={label}>
        {ids.map((id, i) => (
          <li key={id} className={i === 0 ? "col-span-2 row-span-2" : ids.length === 6 && i === 5 ? "col-span-2" : ids.length === 8 && i > 5 ? "md:col-span-2" : ""}>
            <button type="button" className="zoom relative block size-full cursor-pointer overflow-hidden rounded-2xl bg-teal-100" onClick={() => setOpen(i)}>
              <Image src={media[id].src} alt={media[id].alt} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} placeholder="blur" className="object-cover" />
              <span className="sr-only"> (view larger)</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox ids={ids} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
