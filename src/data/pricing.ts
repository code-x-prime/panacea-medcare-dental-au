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
