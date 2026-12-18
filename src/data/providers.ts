import { site } from "@/config/site";

export const providerCards = [
  { id: "artemis", title: "Artemis Hospitals, Gurugram, Delhi NCR", kind: "Hospital-based dental care", image: "artemisReception", anchor: "artemis",
    text: "Explore dental treatment within a JCI Accredited Multi Super specialty hospital environment, with access to the dental services and clinicians confirmed as available for your case.",
    explore: "EXPLORE ARTEMIS DENTAL SERVICES" },
  { id: "kapoor", title: `${site.providers.kapoorName} — ${site.providers.kapoorDentist}`, kind: "Specialist-led dental clinic option", image: "kapoorDentalArea", anchor: "kapoor",
    text: "Explore personalised dental treatment options with Dr Rashi Kapoor and the clinic's relevant dental team.",
    explore: "EXPLORE KAPOOR'S SAFE HANDS DENTAL" },
] as const;

export const artemisProfile = {
  name: "Artemis Hospitals",
  location: "Gurugram, Delhi NCR, India",
  accreditation: "Artemis Hospitals is accredited by Joint Commission International (JCI).",
  // TODO(client): supply JCI accreditation evidence (certificate, scope, validity date).
  services: ["Single implant with crown", "Multiple implants", "All-on-4", "All-on-6", "Full-mouth rehabilitation", "Veneers / cosmetic dentistry"],
  teamSpecialties: ["Endodontists", "Oral Surgeon and Implantologist", "Orthodontist", "Periodontist", "Pedodontist", "Prosthodontist"],
};
