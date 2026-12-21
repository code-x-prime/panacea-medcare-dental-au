"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { track, type EventName } from "@/lib/analytics";
import { captureAttribution } from "@/lib/utm";
import { site } from "@/config/site";

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const GADS = site.googleAdsId;

// Consent Mode v2: everything denied until the visitor accepts.
const consentDefault = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
try{if(localStorage.getItem('pm_consent')==='granted')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'})}catch(e){}
gtag('js',new Date());`;

/**
 * The Google tag, rendered in <head> on every page so Google can detect it. Consent is set first, so
 * no advertising cookies are used until the visitor accepts. With GTM set, GTM manages the tags instead.
 */
export function GoogleTag() {
  const ids = [GA4, GADS].filter(Boolean);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: consentDefault + (GTM ? "" : ids.map((id) => `gtag('config','${id}');`).join("")) }} />
      {!GTM && <script async src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`} />}
    </>
  );
}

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

    // Load Tag Manager after first interaction, or when the page has been idle.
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

  if (!GTM || !load) return null;
  return <Script id="gtm" strategy="lazyOnload">{`window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM}';document.head.appendChild(s);`}</Script>;
}
