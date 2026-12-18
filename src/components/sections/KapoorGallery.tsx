"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { media, type MediaId } from "@/data/media";
import { FormCta } from "@/components/ui/Cta";
import { Stagger, StaggerItem } from "@/components/motion";

const Lightbox = dynamic(() => import("@/components/ui/Lightbox"), { ssr: false });

// The first five are on the page; the viewer also holds the remaining views without close-up patients.
const ids: MediaId[] = ["kapoorRooms", "kapoorDentalArea", "kapoorWaiting", "kapoorReception", "kapoorConsult", "kapoorOperatory1", "kapoorOperatory2", "kapoorCorridor", "kapoorDesk", "kapoorCerts"];

/** Triptych gallery with the section's details between it and the two actions. */
export function KapoorGallery({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);

  const shot = (id: MediaId, caption: string, shape: string, sizes: string, focus = "") => (
    <figure>
      <button type="button" onClick={() => setOpen(ids.indexOf(id))} className={`zoom relative block w-full cursor-pointer overflow-hidden border-4 border-surface bg-teal-100 shadow-soft ${shape}`}>
        <Image src={media[id].src} alt={media[id].alt} fill sizes={sizes} placeholder="blur" className={`object-cover ${focus}`} />
        <span className="sr-only"> (view larger)</span>
      </button>
      <figcaption className="mt-2 text-center text-xs font-bold text-muted sm:text-sm">{caption}</figcaption>
    </figure>
  );

  return (
    <>
      <Stagger as="div" className="mt-8 grid grid-cols-2 items-start gap-4 md:grid-cols-[3fr_4fr_3fr] md:gap-6">
        <StaggerItem as="div" className="order-1 col-span-2 md:order-2 md:col-span-1">
          {shot("kapoorRooms", "Treatment room", "arch aspect-[3/4]", "(min-width: 768px) 40vw, 100vw")}
          <p className="relative z-10 mx-auto -mt-14 mb-6 w-fit max-w-[90%] rounded-full bg-band px-5 py-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-white">Kapoor&apos;s Safe Hands Dental</p>
        </StaggerItem>
        {/* Two photos on each side of the arch, same shapes left and right. */}
        <StaggerItem as="div" className="order-2 space-y-4 md:order-1 md:mt-10 md:space-y-6">
          {shot("kapoorDentalArea", "Dental area", "rounded-3xl aspect-[4/5] md:aspect-square", "(min-width: 768px) 30vw, 50vw")}
          {shot("kapoorWaiting", "Waiting area", "rounded-3xl aspect-[4/3]", "(min-width: 768px) 30vw, 50vw")}
        </StaggerItem>
        <StaggerItem as="div" className="order-3 space-y-4 md:mt-10 md:space-y-6">
          {shot("kapoorReception", "Reception", "rounded-3xl aspect-[4/5] md:aspect-square", "(min-width: 768px) 30vw, 50vw")}
          {shot("kapoorConsult", "Dr Rashi Kapoor", "rounded-3xl aspect-[4/3]", "(min-width: 768px) 30vw, 50vw", "object-[50%_30%]")}
        </StaggerItem>
      </Stagger>

      {children}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" data-provider="kapoor" onClick={() => setOpen(0)} className="btn-teal group">EXPLORE THIS CLINIC<span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span></button>
        <FormCta provider="kapoor" className="btn-primary">REQUEST MY DENTAL ASSESSMENT</FormCta>
      </div>
      {open !== null && <Lightbox ids={ids} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
