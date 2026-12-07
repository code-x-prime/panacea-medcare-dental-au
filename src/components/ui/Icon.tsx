import Image from "next/image";

// Illustrated icons in public/icons (Freepik/Flaticon Premium), recoloured to the brand palette.
export type IconName =
  | "implant" | "full-arch" | "rehab" | "veneer" | "explore" | "compare" | "hospital" | "coordination"
  | "treatment" | "imaging" | "travel" | "accommodation" | "extra-procedure" | "follow-up" | "stay-length"
  | "staged" | "diet" | "stay-transport" | "longer" | "contact" | "home" | "urgent" | "alert" | "accreditation";

/** Decorative only: the neighbouring text always carries the meaning. */
export function Icon({ name, size = 40, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} unoptimized className={`shrink-0 ${className}`} />;
}
