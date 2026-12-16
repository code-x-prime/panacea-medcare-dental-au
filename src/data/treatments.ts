import type { MediaId } from "./media";
import type { TreatmentId } from "./options";

export const treatments: { id: TreatmentId; title: string; text: string; cta: string; image: MediaId; priceKey?: string }[] = [
  { id: "single-implant", title: "Dental Implants", cta: "EXPLORE DENTAL IMPLANTS", image: "artemisRoom", priceKey: "single",
    text: "For patients exploring replacement of one or more missing teeth. The treating dentist will assess bone support, gum health and other clinical factors before recommending treatment." },
  { id: "all-on-4-6", title: "All-on-4 / All-on-6", cta: "EXPLORE FULL-ARCH TREATMENT", image: "kapoorOpenClinic", priceKey: "allOn4",
    text: "For patients considering full-arch tooth replacement. Treatment suitability, implant numbers, temporary teeth and final restorations depend on individual assessment." },
  { id: "full-mouth", title: "Full-Mouth Rehabilitation", cta: "EXPLORE MY OPTIONS", image: "artemisReception", priceKey: "fullMouth",
    text: "For patients who may require a coordinated treatment plan involving multiple teeth, restorations or other dental procedures." },
  { id: "veneers", title: "Veneers and Cosmetic Dentistry", cta: "EXPLORE COSMETIC DENTISTRY", image: "kapoorConsult", priceKey: "veneers",
    text: "For patients exploring smile enhancement through selected cosmetic and restorative procedures." },
];
