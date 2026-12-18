import { inr, kapoorInr, kapoorRates } from "@/data/pricing";

const rate = Number(process.env.INR_TO_AUD_RATE); // INR per 1 AUD
const date = process.env.PRICE_RATE_DATE?.trim();
export const ratesReady = Number.isFinite(rate) && rate > 0 && Boolean(date);
export const rateNote = ratesReady ? `Exchange rate basis: 1 AUD = ${rate} INR, as of ${date}. Amounts are rounded up to the nearest A$10.` : null;

if (!ratesReady) console.warn("[pricing] INR_TO_AUD_RATE / PRICE_RATE_DATE not set: showing 'Request a personal quote' instead of prices.");

const aud = (v: number) => `A$${(Math.ceil(v / rate / 10) * 10).toLocaleString("en-AU")}`;
export const from = (v: number) => (ratesReady ? `from ${aud(v)}` : null);
export const range = (a: number, b: number) => (ratesReady ? `${aud(a)} – ${aud(b)}` : null);

export const singleImplantMatrix = inr.implants.map((i) => ({
  label: i.label,
  cells: inr.crowns.map((c) => ({ crown: c.label, price: from(i.amount + c.amount) })),
}));

export const indicative: Record<string, string | null> = {
  single: from(inr.implants[0].amount + inr.crowns[0].amount),
  allOn4: ratesReady ? "from A$8,500" : null, // client-set display figure
  fullMouth: ratesReady ? "A$6,000 – A$10,000" : null, // client-set display figure
  veneers: from(inr.veneers6),
};

export const kapoorIndicative = {
  single: from(kapoorInr.implant + kapoorInr.implantCrown),
  fullMouthImplants: range(...kapoorInr.fullMouthImplants),
  fullMouth: range(...kapoorInr.fullMouth),
  veneers: from(kapoorInr.veneerPerTooth),
  boneGraft: from(kapoorInr.boneGraft),
};

export const kapoorPriceList = kapoorRates.map((g) => ({
  group: g.group,
  items: g.items.map(([label, amount, plus]) => ({
    label,
    price: typeof amount !== "number" ? range(...amount) : plus ? from(amount) : ratesReady ? aud(amount) : null,
  })),
}));

/** Client asked for A$10,500 to be shown, in place of the converted figure for All-on-6. */
export const allOn6 = ratesReady ? "from A$10,500" : null;

/** One figure per treatment for the pricing table: the higher of the two providers, shown as "from". */
export const tablePrice = {
  single: from(Math.max(inr.implants[0].amount + inr.crowns[0].amount, kapoorInr.implant + kapoorInr.implantCrown)),
  allOn4: indicative.allOn4,
  allOn6,
  fullMouthImplants: from(kapoorInr.fullMouthImplants[0]),
  fullMouth: ratesReady ? "from A$6,000" : null, // lower end of the higher client-set range
  veneers: from(Math.max(inr.veneers6, kapoorInr.veneerPerTooth * 6)),
};
