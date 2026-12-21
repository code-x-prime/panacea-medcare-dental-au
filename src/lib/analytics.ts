/** Only these events and non-sensitive parameters may reach GA/Ads. Never add personal or health text. */
export type EventName = "form_submit" | "phone_click" | "whatsapp_click" | "assessment_request" | "quote_request" | "provider_selected" | "consultation_booked";
export type EventParams = { provider?: string; treatment?: string; section_id?: string };

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

export function track(event: EventName, { treatment: _health, ...params }: EventParams = {}) {
  // The chosen treatment is health information, so it is dropped before anything reaches Google.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  // When GTM is not used, send directly through gtag.
  if (!process.env.NEXT_PUBLIC_GTM_ID) window.gtag?.("event", event, params);
}
