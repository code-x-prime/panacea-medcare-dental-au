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

/** Kapoor's Safe Hands rate list in INR, as supplied. A pair is a range; `plus` means "onwards". */
export const kapoorInr = {
  implant: 43000, // Osstem, single tooth
  implantCrown: 9800, // PFM screw-retained
  fullMouthImplants: [400000, 700000] as const,
  fullMouth: [300000, 500000] as const,
  veneerPerTooth: 12000,
  boneGraft: 7000,
};

type Item = [label: string, amount: number | readonly [number, number], plus?: boolean];
export const kapoorRates: { group: string; items: Item[] }[] = [
  { group: "Consultation and imaging", items: [["Consultation", 1000], ["RVG X-ray", 500], ["OPG X-ray", 500]] },
  { group: "Implants", items: [["Osstem implant, single tooth", 43000], ["PFM screw-retained crown for implant", 9800], ["Zirconia screw-retained crown for implant", 20000], ["Full-mouth implants", [400000, 700000]], ["Bone graft", 7000, true]] },
  { group: "Crowns, veneers and rehabilitation", items: [["PBM crown, cemented", 7500], ["PFM CAD-CAM crown, cemented", 9700], ["Zirconia crown, cemented", [11000, 15000]], ["Metal-free zirconia", [11000, 15000]], ["E-Max crown or veneer", 17000], ["Veneer, per tooth", 12000], ["Lumineer, per tooth", 14000], ["Inlay", 9800], ["Full-mouth rehabilitation", [300000, 500000]]] },
  { group: "Dentures", items: [["Imported removable partial denture", 5000, true], ["Flexible removable partial denture", 13000, true], ["Complete denture", 60000]] },
  { group: "Fillings and root canal", items: [["Composite filling", 3000], ["Root canal treatment", 9000], ["Root canal re-treatment", 12000]] },
  { group: "Gum care", items: [["Scaling", 2000], ["Curettage", [10000, 15000]], ["Flap surgery, per quadrant", 10000], ["Gum graft", 15000], ["Gum contouring", [9000, 15000]], ["Gum depigmentation", [9000, 20000]], ["Frenectomy", 10000], ["Laser procedures", 9800, true]] },
  { group: "Braces and aligners", items: [["Metal braces", 40000], ["Ceramic braces", 60000], ["Damon metal braces", 78000], ["Damon ceramic braces", 110000], ["Invisalign", [200000, 300000]]] },
  { group: "Cosmetic and preventive", items: [["Zoom teeth whitening", 20000], ["Tooth jewellery", 5000], ["Fluoride application", [2000, 3000]], ["Night guard", 6000]] },
  { group: "Children", items: [["Scaling", 2000], ["Extraction", 2000], ["Filling", [1000, 1500]], ["Root canal", 2500], ["Crown", 3000]] },
];
