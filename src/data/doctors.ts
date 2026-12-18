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
  /** Shown as a smaller card in the clinic team grid. */
  compact?: boolean;
};

// Only supplied facts. Omit a field rather than writing a placeholder.
export const doctors: Doctor[] = [
  {
    provider: "artemis", name: "Dr. Anjana Satyajit", title: "Head – Dentistry", photo: "anjana", affiliation: "Artemis Hospitals, Gurugram, Delhi NCR",
    qualifications: "Alumnus of Maulana Azad Medical College, Delhi and Bellevue Hospital Centre, NYU",
    experience: "Practising dentistry for the past 20 years",
    areas: ["Dentistry"],
    role: "Leads a team of dental specialists",
    details: [{ label: "Location", value: "Gurugram, Delhi NCR" }, { label: "Nationality", value: "Indian" }, { label: "Languages", value: "English, Hindi" }],
    tagline: "Ensuring the highest quality standards of dental healthcare services.",
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "artemis", name: "Dr. Niharika Singh", title: "Classified Specialist Dentist", photo: "niharika", affiliation: "Artemis Hospitals, Gurugram, Delhi NCR",
    qualifications: "BDS from BD Sharma University, Rohtak",
    experience: "12+ years of experience",
    areas: ["Crowns", "Curettage", "Denture fabrication", "Teeth whitening", "Implant prosthesis", "Cosmetic dentistry"],
    memberships: ["IDA Member", "Dubai Health clearance"],
    confirmedForInternationalProgramme: false,
  },
  {
    // TODO(client): registration numbers for all clinic dentists.
    provider: "kapoor", name: site.providers.kapoorDentist, affiliation: site.providers.kapoorName,
    title: "Founder and Principal Dentist, Root Canal & Smile Design",
    photo: site.media.rashiPortraitConfirmed ? "kapoorDesk" : undefined,
    experience: "15+ years of experience",
    areas: ["Porcelain and composite veneers", "Digital smile design", "Braces, aligners and Invisalign", "Teeth whitening", "Root canal", "Dental implants", "Full-mouth rehabilitation"],
    role: "Leads the clinic",
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "kapoor", compact: true, name: "Dr. Ankush Mahajan", title: "Oral Surgeon & Implantologist", photo: "ankush", affiliation: site.providers.kapoorName,
    experience: "15+ years of experience",
    qualifications: "Oral & Maxillofacial Surgery",
    areas: ["Wisdom tooth extraction", "Dentoalveolar surgery", "Bone grafting", "Implant placement and rehabilitation", "Facial fractures", "Cysts and tumours", "TMJ"],
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "kapoor", compact: true, name: "Dr. Tanya Dhawan", title: "Endodontist", photo: "tanya", affiliation: site.providers.kapoorName,
    experience: "10+ years of experience",
    qualifications: "Masters in Conservative Dentistry",
    memberships: ["Indian Endodontic Society"],
    areas: ["Single-visit root canal", "Root canal re-treatment", "Periapical surgery"],
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "kapoor", compact: true, name: "Dr. Anu Rathi", title: "Orthodontist", photo: "anu", affiliation: site.providers.kapoorName,
    experience: "15+ years of experience",
    qualifications: "Masters, Pt. B.D. Sharma University, Rohtak",
    memberships: ["Invisalign certified provider"],
    areas: ["Orthodontics and dentofacial orthopaedics", "Early detection", "Myofunctional appliances", "Growth modulation"],
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "kapoor", compact: true, name: "Dr. Jitender Khanna", title: "Prosthodontist & Implant Specialist", photo: "jitender", affiliation: site.providers.kapoorName,
    experience: "20+ years of experience",
    areas: ["Dental implants", "Full-mouth rehabilitation", "Smile design", "Veneers", "Crowns and bridges"],
    confirmedForInternationalProgramme: false,
  },
  {
    provider: "kapoor", compact: true, name: "Dr. Renu Garg", title: "Dental Surgeon & Periodontist", photo: "renu", affiliation: site.providers.kapoorName,
    experience: "15+ years of experience",
    areas: ["Gum disease", "Implant placement", "Bone grafting", "Cosmetic gum surgery"],
    confirmedForInternationalProgramme: false,
  },
];
