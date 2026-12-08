export const states = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"] as const;

export const treatmentOptions = {
  "single-implant": "Single implant with crown",
  "multiple-implants": "Multiple implants",
  "all-on-4-6": "All-on-4 / All-on-6",
  "full-mouth": "Full-mouth rehabilitation",
  "veneers": "Veneers / cosmetic dentistry",
  "not-sure": "Not sure yet",
} as const;

export const providerOptions = {
  artemis: "Artemis Hospitals",
  kapoor: "Kapoor's Safe Hands Dental & Healthcare Centre",
  "not-sure": "Not sure",
} as const;

export const timeframes = ["Within 3 months", "3 to 6 months", "6 to 12 months", "Just researching"] as const;
export const contactMethods = ["Phone call", "WhatsApp", "Email"] as const;
export const contactTimes = ["Morning", "Midday", "Afternoon"] as const;

export type TreatmentId = keyof typeof treatmentOptions;
export type ProviderId = keyof typeof providerOptions;
