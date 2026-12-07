import { inr } from "@/data/pricing";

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
  allOn4: from(inr.allOn4PerArch),
  fullMouth: range(...inr.fullMouth),
  veneers: from(inr.veneers6),
};
