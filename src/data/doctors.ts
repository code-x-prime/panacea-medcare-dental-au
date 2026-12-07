import { site } from "@/config/site";
import type { MediaId } from "./media";

export type Doctor = {
  provider: "artemis" | "kapoor";
  name: string;
  title?: string;
  photo?: MediaId;
  affiliation: string;
  qualifications?: string;
  experience?: string;
  areas?: string[];
  role?: string;
  memberships?: string[];
  details?: { label: string; value: string }[];
  tagline?: string;
  /** TODO(client): confirm each clinician takes part in the international patient programme. */
  confirmedForInternationalProgramme: boolean;
};

// Only supplied facts. Omit a field rather than writing a placeholder.
export const doctors: Doctor[] = [
  {
    provider: "artemis", name: "Dr. Anjana Satyajit", title: "Head – Dentistry", photo: "anjana", affiliation: "Artemis Hospitals, Gurugram",
    qualifications: "Alumnus of Maulana Azad Medical College, Delhi and Bellevue Hospital Centre, NYU",
    experience: "Practising dentistry for the past 20 years",
    areas: ["Dentistry"],
    role: "Leads a team of dental specialists",
    details: [{ label: "Location", value: "Gurugram" }, { label: "Nationality", value: "Indian" }, { label: "Languages", value: "English, Hindi" }],
    tagline: "Ensuring the highest quality standards of dental healthcare services.",
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "artemis", name: "Dr. Niharika Singh", title: "Classified Specialist Dentist", affiliation: "Artemis Hospitals, Gurugram",
    qualifications: "BDS from BD Sharma University, Rohtak",
    experience: "12+ years of experience",
    areas: ["Crowns", "Curettage", "Denture fabrication", "Teeth whitening", "Implant prosthesis", "Cosmetic dentistry"],
    memberships: ["IDA Member", "Dubai Health clearance"],
    confirmedForInternationalProgramme: false,
  },
  {
    // TODO(client): qualifications, registration number, experience, procedures, other clinicians.
    provider: "kapoor", name: site.providers.kapoorDentist, affiliation: site.providers.kapoorName,
    photo: site.media.rashiPortraitConfirmed ? "kapoorDesk" : undefined,
    confirmedForInternationalProgramme: false,
  },
];
