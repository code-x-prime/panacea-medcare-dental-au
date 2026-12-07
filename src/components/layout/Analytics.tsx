"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { track, type EventName } from "@/lib/analytics";
import { captureAttribution } from "@/lib/utm";

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const GADS = process.env.NEXT_PUBLIC_GADS_ID;

// Consent Mode v2: everything denied until the visitor accepts.
const consentDefault = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
try{if(localStorage.getItem('pm_consent')==='granted')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'})}catch(e){}
gtag('js',new Date());`;

export function Analytics() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    captureAttribution();
    // One delegated listener: tel / WhatsApp links and elements with data-event.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("a,button");
      if (!el) return;
      const section_id = el.closest("[id]")?.id;
      const href = el.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { section_id });
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { section_id });
      const { event, provider, treatment } = el.dataset;
      if (event) track(event as EventName, { section_id, provider, treatment });
      if (provider) track("provider_selected", { provider });
    };
    document.addEventListener("click", onClick, true);

    // Load third-party tags after first interaction, or when the page has been idle.
    const events = ["pointerdown", "keydown", "scroll"] as const;
    const start = () => setLoad(true);
    events.forEach((n) => window.addEventListener(n, start, { once: true, passive: true }));
    const timer = window.setTimeout(start, 6000);
    return () => {
      document.removeEventListener("click", onClick, true);
      events.forEach((n) => window.removeEventListener(n, start));
      window.clearTimeout(timer);
    };
  }, []);

  const gtagId = GTM ? undefined : GA4 || GADS;
  if (!GTM && !gtagId) return null;

  return (
    <>
      <Script id="consent-default" strategy="afterInteractive">{consentDefault}</Script>
      {load && GTM && (
        <Script id="gtm" strategy="lazyOnload">{`window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM}';document.head.appendChild(s);`}</Script>
      )}
      {load && gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="lazyOnload" />
          <Script id="gtag-config" strategy="lazyOnload">{[GA4, GADS].filter(Boolean).map((id) => `gtag('config','${id}');`).join("")}</Script>
        </>
      )}
    </>
  );
}
