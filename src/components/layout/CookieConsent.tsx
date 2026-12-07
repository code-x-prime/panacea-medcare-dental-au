"use client";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "pm_consent";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(!localStorage.getItem(KEY));
    check();
    const reopen = () => setShow(true);
    window.addEventListener("pm:cookie-settings", reopen);
    return () => window.removeEventListener("pm:cookie-settings", reopen);
  }, []);

  const choose = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    window.gtag?.("consent", "update", { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });
    setShow(false);
  };

  if (!show) return null;
  return (
    <div role="region" aria-label="Cookie consent" className="animate-pop on-dark fixed inset-x-3 bottom-3 z-40 rounded-2xl bg-teal-950 p-4 text-white shadow-2xl ring-1 ring-white/15 sm:right-auto sm:max-w-md md:p-5 lg:bottom-6 lg:left-6 max-lg:[html[data-bar]_&]:bottom-[5.5rem] [html[data-menu]_&]:hidden">
      <p className="flex items-center gap-2 font-extrabold"><Cookie aria-hidden className="size-5 shrink-0 text-teal-100" />Your cookie choice</p>
      <p className="mt-2 text-sm leading-relaxed text-teal-100">We use optional analytics and advertising cookies only if you accept. <Link href="/cookie-policy" className="font-semibold text-white underline underline-offset-4">Cookie policy</Link></p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="btn-ghost !min-h-11 !px-4 !text-sm" onClick={() => choose("denied")}>Decline</button>
        <button type="button" className="btn-primary !min-h-11 !px-4 !text-sm" onClick={() => choose("granted")}>Accept</button>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="inline-flex min-h-11 cursor-pointer items-center underline" onClick={() => window.dispatchEvent(new Event("pm:cookie-settings"))}>
      Cookie settings
    </button>
  );
}
