"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { media, type MediaId } from "@/data/media";

/** Native modal dialog (focus trap, Escape) with arrow keys and swipe. */
export default function Lightbox({ ids, index, onIndex, onClose }: { ids: MediaId[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  useEffect(() => { ref.current?.showModal(); }, []);
  const go = (step: number) => onIndex((index + step + ids.length) % ids.length);
  const item = media[ids[index]];
  const btn = "flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-line text-ink";
  return (
    <dialog ref={ref} aria-label="Enlarged photo" onClose={onClose}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - startX.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}
      className="m-auto max-h-[92dvh] w-[min(94vw,64rem)] rounded-3xl p-3 backdrop:bg-teal-950/90">
      <div className="flex items-center justify-between">
        <p className="px-2 text-sm text-muted">{index + 1} / {ids.length}</p>
        <button type="button" className={btn} onClick={() => ref.current?.close()}><X aria-hidden className="size-5" /><span className="sr-only">Close</span></button>
      </div>
      <m.figure key={ids[index]} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="mt-2">
        <Image src={item.src} alt={item.alt} sizes="94vw" className="mx-auto h-auto max-h-[66dvh] w-auto rounded-2xl" />
        <figcaption className="mt-2 text-center text-sm text-muted">{item.alt}</figcaption>
      </m.figure>
      <div className="mt-2 flex justify-center gap-3">
        <button type="button" className={btn} onClick={() => go(-1)}><ChevronLeft aria-hidden className="size-5" /><span className="sr-only">Previous photo</span></button>
        <button type="button" className={btn} onClick={() => go(1)}><ChevronRight aria-hidden className="size-5" /><span className="sr-only">Next photo</span></button>
      </div>
    </dialog>
  );
}
