/** Raw Artemis prices in INR as supplied. The page converts to AUD; INR is never shown. */
export const inr = {
  // TODO(client): confirm currency is INR and single implant with crown = implant + crown.
  // TODO(client): sheet spells "Noble Biocare"; published as "Nobel Biocare". Please confirm the brand.
  implants: [
    { label: "Korean implant (Cowellmedi)", amount: 52569 },
    { label: "Swiss implant (Nobel Biocare)", amount: 63706 },
  ],
  crowns: [
    { label: "PFM crown", amount: 10000 },
    { label: "Zirconia crown", amount: 17523 },
    { label: "Monolith crown", amount: 17500 },
  ],
  allOn4PerArch: 510000,
  allOn6PerArch: 650000,
  fullMouth: [300000, 600000] as const,
  veneers6: 105000,
  boneGraft: 11500,
};

/** Kapoor's Safe Hands revised rate list in INR (REVISED RATE.docx, markup already included). A pair is a range; `plus` means "onwards". */
export const kapoorInr = {
  implant: 50000, // Osstem, single tooth
  implantCrown: 10000, // PFM screw-retained
  fullMouthImplants: [490000, 700000] as const,
  fullMouth: [290000, 580000] as const,
  veneerPerTooth: 17000,
  boneGraft: 10000,
};

type Item = [label: string, amount: number | readonly [number, number], plus?: boolean];
export const kapoorRates: { group: string; items: Item[] }[] = [
  { group: "Consultation and imaging", items: [["Consultation", 1500], ["RVG X-ray", 700]] },
  { group: "Implants", items: [["Osstem implant, single tooth", 50000], ["PFM screw-retained crown for implant", 10000], ["Zirconia screw-retained crown for implant", 17000], ["Full-mouth implants", [490000, 700000]], ["Bone graft", 10000]] },
  { group: "Crowns, veneers and rehabilitation", items: [["PFM crown, cemented", 9500], ["PFM CAD-CAM crown, cemented", 12500], ["Zirconia crown (metal free)", 16000], ["E-Max crown or veneer, per tooth", 18000], ["Veneer, per tooth", 17000], ["Inlay, onlay or tabletop, per tooth", 13000], ["Full-mouth rehabilitation", [290000, 580000]]] },
  { group: "Dentures", items: [["Imported removable partial denture", 8000, true], ["Flexible removable partial denture", 15000, true], ["Complete denture", 65000]] },
  { group: "Fillings and root canal", items: [["Composite filling, per tooth", 3500], ["Root canal treatment, per tooth", 11500], ["Root canal re-treatment, per tooth", 14500]] },
  { group: "Gum care", items: [["Scaling", 4000], ["Curettage", [13000, 17000]], ["Flap surgery, per quadrant", 13000], ["Gum/bone graft", 17000], ["Gum contouring", [11500, 19000]], ["Gum depigmentation", [11500, 19000]], ["Frenectomy", 13000], ["Laser procedures", 10000, true]] },
  { group: "Braces and aligners", items: [["Metal braces", 50000], ["Ceramic braces", 74000], ["Damon metal braces", 110000], ["Damon ceramic braces", 130000], ["Invisalign", [180000, 290000]]] },
  { group: "Cosmetic and preventive", items: [["Zoom teeth whitening", 25000, true], ["Tooth jewellery, per tooth", 8000], ["Fluoride application", [3500, 5500]], ["Night guard", 7000]] },
];
