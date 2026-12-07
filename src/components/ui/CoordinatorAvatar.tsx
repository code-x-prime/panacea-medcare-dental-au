import Image from "next/image";
import { site } from "@/config/site";

/** Stella's photo, or a neutral initial until it is supplied (no stock or AI face). */
export function CoordinatorAvatar({ className }: { className: string }) {
  const c = site.coordinator;
  // TODO(client): Stella's photo is not supplied. Set site.coordinator.photo.
  return c.photo ? (
    <Image src={c.photo} alt={`${c.name}, ${c.title}`} width={448} height={448} className={`object-cover ${className}`} />
  ) : (
    <span aria-hidden="true" className={`flex items-center justify-center bg-teal-100 text-brand-teal ${className}`}>{c.name[0]}</span>
  );
}
