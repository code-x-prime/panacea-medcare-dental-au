"use client";
import { useEffect } from "react";

/** Google Ads conversion for direct gtag setups. With GTM, trigger on the /thank-you page view. */
export function Conversion() {
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_GADS_ID;
    const label = process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL;
    if (!sessionStorage.getItem("pm_submitted")) return;
    const timer = window.setTimeout(() => {
      sessionStorage.removeItem("pm_submitted");
      if (!process.env.NEXT_PUBLIC_GTM_ID && id && label) window.gtag?.("event", "conversion", { send_to: `${id}/${label}` });
    }, 500);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
