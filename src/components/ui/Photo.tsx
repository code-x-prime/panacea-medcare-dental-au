import Image from "next/image";
import { media, type MediaId } from "@/data/media";

export function Photo({ id, className = "aspect-[4/3]", sizes = "(min-width: 768px) 33vw, 100vw", priority = false, rounded = "rounded-2xl", position = "object-center" }: { id: MediaId; className?: string; sizes?: string; priority?: boolean; rounded?: string; position?: string }) {
  const m = media[id];
  return (
    <div className={`zoom relative overflow-hidden bg-teal-100 ${rounded} ${className}`}>
      <Image src={m.src} alt={m.alt} fill sizes={sizes} placeholder="blur" priority={priority} quality={75} className={`object-cover ${position}`} />
    </div>
  );
}
