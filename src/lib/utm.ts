const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"] as const;
const STORE = "pm_attribution";

export function captureAttribution() {
  const q = new URLSearchParams(window.location.search);
  const found = Object.fromEntries(KEYS.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 200)]] : [])));
  if (Object.keys(found).length) {
    try { sessionStorage.setItem(STORE, JSON.stringify(found)); } catch { /* storage blocked */ }
  }
}

export function getAttribution(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(STORE) || "{}"); } catch { return {}; }
}
