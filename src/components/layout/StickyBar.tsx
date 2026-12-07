"use client";
import { useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Mobile/tablet bar. Appears after the hero CTA leaves the screen; hidden near forms and under the menu. */
export function StickyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const show = pastHero && !formVisible && !focused;

  useEffect(() => {
    const hero = document.querySelector("[data-hero-cta]");
    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (hero) heroIo.observe(hero);
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setFormVisible(seen.size > 0);
    });
    document.querySelectorAll("form[data-lead-form]").forEach((f) => io.observe(f));
    const onFocus = () => setFocused(Boolean(document.activeElement?.closest("form[data-lead-form]")));
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    return () => { heroIo.disconnect(); io.disconnect(); document.removeEventListener("focusin", onFocus); document.removeEventListener("focusout", onFocus); };
  }, []);

  // Lets the cookie banner sit above the bar only while the bar is on screen.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-bar", show);
    return () => document.documentElement.removeAttribute("data-bar");
  }, [show]);

  const item = "flex min-h-12 items-center gap-2 px-4 py-3 font-bold text-brand-teal";
  return (
    <div id="sticky-bar" inert={!show} className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-soft transition-transform duration-300 lg:hidden [html[data-menu]_&]:hidden ${show ? "translate-y-0" : "invisible translate-y-full"}`}>
      <div className="mx-auto grid max-w-xl grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2">
        <details ref={menu} className="relative">
          <summary className="btn-secondary w-full list-none !gap-1.5 !px-2 !text-[0.8125rem] max-[359px]:!text-[0.6875rem]"><Phone aria-hidden className="size-4 max-[359px]:hidden" /><WhatsAppIcon className="size-4 max-[359px]:hidden" />CALL / WHATSAPP</summary>
          <div className="absolute bottom-full left-0 mb-4 w-60 rounded-2xl border border-line bg-surface shadow-lift" onClick={() => menu.current?.removeAttribute("open")}>
            <a href={site.coordinator.phoneHref} className={item}><Phone aria-hidden className="size-5" /> Call {site.coordinator.name}</a>
            <a href={whatsappHref} target="_blank" rel="noopener" className={`${item} border-t border-line`}><WhatsAppIcon /> WhatsApp {site.coordinator.name}</a>
          </div>
        </details>
        <a href="#enquiry" data-event="assessment_request" className="btn-primary !px-2 !text-[0.8125rem] max-[359px]:!text-[0.6875rem]">GET ASSESSMENT</a>
      </div>
    </div>
  );
}
