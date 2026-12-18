"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";

/** One floating button: on the home hero it goes down, once scrolled it returns to the top. */
export function ScrollButton() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hasHero, setHasHero] = useState(false);

  useEffect(() => {
    setHasHero(Boolean(document.getElementById("hero")));
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (!scrolled && !hasHero) return null;

  const go = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const next = document.getElementById("hero")?.nextElementSibling;
    if (scrolled) window.scrollTo({ top: 0, behavior });
    else next?.scrollIntoView({ behavior });
  };
  const Arrow = scrolled ? ArrowUp : ArrowDown;

  return (
    <button type="button" onClick={go} aria-label={scrolled ? "Back to top" : "Scroll down"} className="fixed bottom-[6.25rem] right-4 z-30 grid size-12 cursor-pointer place-items-center rounded-full border-2 border-surface bg-brand-teal text-white shadow-lift transition-transform duration-300 hover:scale-105 lg:bottom-6 lg:right-6 [html[data-menu]_&]:hidden">
      <Arrow aria-hidden className={`size-5 ${scrolled ? "" : "motion-safe:animate-bounce"}`} strokeWidth={2.5} />
    </button>
  );
}
