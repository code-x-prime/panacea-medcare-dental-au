"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { HeartHandshake, MapPin, Menu, Phone, X } from "lucide-react";
import { site, whatsappHref, hoursText } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { FormCta } from "@/components/ui/Cta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { sheetSpring } from "@/components/motion/motion-config";

const nav = [["treatments", "Treatments"], ["providers", "Providers"], ["pricing", "Pricing"], ["journey", "Journey"], ["faq", "FAQ"]] as const;
const c = site.coordinator;

/** Which nav section is currently in view. Sections between nav targets belong to the previous one. */
function useActiveSection(path: string) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [path]);
  return active;
}

function DesktopNav({ active }: { active: string | null }) {
  const list = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState({ x: 0, w: 0 });
  useEffect(() => {
    const place = () => {
      const el = list.current?.querySelector<HTMLElement>('[aria-current="true"]');
      setBar(el ? { x: el.offsetLeft, w: el.offsetWidth } : (b) => ({ ...b, w: 0 }));
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);
  return (
    <nav aria-label="Page sections" className="hidden lg:block">
      <ul ref={list} className="relative flex">
        {nav.map(([id, label]) => (
          <li key={id}>
            <a href={`${site.pagePath}#${id}`} aria-current={active === id ? "true" : undefined} className="flex min-h-11 items-center px-2 text-sm font-semibold text-ink hover:text-brand-teal aria-[current=true]:text-brand-teal xl:px-3">{label}</a>
          </li>
        ))}
        <m.li aria-hidden className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-brand-teal" initial={false} animate={{ x: bar.x, scaleX: bar.w, opacity: bar.w ? 1 : 0 }} transition={{ duration: 0.35 }} />
      </ul>
    </nav>
  );
}

function MobileMenu({ active }: { active: string | null }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  // A modal <dialog> provides the focus trap and an inert background.
  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    root.dataset.menu = "open";
    return () => { root.style.overflow = ""; delete root.dataset.menu; };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <div className="lg:hidden">
      <button type="button" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)} className="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-line text-ink">
        <Menu aria-hidden className="size-6" strokeWidth={1.5} /><span className="sr-only">Open menu</span>
      </button>
      <dialog ref={dialog} aria-label="Menu" onCancel={(e) => { e.preventDefault(); close(); }} className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent">
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {open && (
            <m.div key="backdrop" className="absolute inset-0 bg-teal-950/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={close} />
          )}
          {open && (
            <m.div key="sheet" className="absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col overflow-y-auto bg-surface p-5" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={sheetSpring}>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{site.brand.tagline}</p>
                <button type="button" onClick={close} className="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-line">
                  <X aria-hidden className="size-6" strokeWidth={1.5} /><span className="sr-only">Close menu</span>
                </button>
              </div>
              <nav aria-label="Page sections" className="mt-4">
                <ul>{nav.map(([id, label]) => (
                  <li key={id} className="border-b border-line">
                    <a href={`${site.pagePath}#${id}`} onClick={close} aria-current={active === id ? "true" : undefined} className="flex min-h-14 items-center text-xl aria-[current=true]:text-brand-teal">{label}</a>
                  </li>
                ))}</ul>
              </nav>
              <div className="mt-auto pt-6">
                <div className="rounded-2xl bg-surface-alt p-4">
                  <p className="font-bold">{c.name}</p>
                  <p className="text-sm text-muted">{c.title} · {hoursText}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <a href={c.phoneHref} className="btn-secondary !px-3"><Phone aria-hidden className="size-4" /> Call</a>
                    <a href={whatsappHref} target="_blank" rel="noopener" className="btn-secondary !px-3"><WhatsAppIcon className="size-4" /> WhatsApp</a>
                  </div>
                </div>
                <div className="mt-3 grid gap-2" onClick={close}>
                  <a href={c.phoneHref} className="btn-teal">SPEAK TO OUR AUSTRALIAN COORDINATOR</a>
                  <a href={`${site.pagePath}#enquiry`} data-event="assessment_request" className="btn-primary">REQUEST MY DENTAL ASSESSMENT</a>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </dialog>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const active = useActiveSection(path);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    // Two thresholds so the header does not flicker around one scroll position.
    const onScroll = () => setCompact((was) => (was ? window.scrollY > 20 : window.scrollY > 120));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* 01 Top trust bar: scrolls away with the page. */}
      <div id="trust-bar" className="on-dark bg-band text-white">
        <div className="wrap flex flex-col items-center gap-2 py-2 text-center lg:flex-row lg:justify-between lg:gap-8 lg:py-2.5 lg:text-left">
          <div className="flex items-center gap-3">
            <span aria-hidden className="hidden size-8 shrink-0 items-center justify-center rounded-full border border-white/25 text-teal-100 lg:flex"><HeartHandshake className="size-4" strokeWidth={1.75} /></span>
            <p className="text-[0.8125rem] leading-snug">
              <span className="block font-semibold">Personalised assistance for Australian patients exploring dental treatment in India</span>
              <span className="hidden text-teal-100 md:block">Speak directly with our Australian Patient Coordinator.</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a href={c.phoneHref} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-sm whitespace-nowrap transition-colors hover:bg-white/10 lg:min-h-9">
              <Phone aria-hidden className="size-3.5 shrink-0 text-teal-100" />
              <span className="text-teal-100">{c.name}</span>
              <span className="font-bold tabular-nums">{c.phoneDisplay}</span>
            </a>
            <p className="hidden max-w-[15.5rem] items-start gap-2 border-l border-white/20 pl-4 text-xs leading-snug text-teal-100 xl:flex">
              <MapPin aria-hidden className="mt-0.5 size-3.5 shrink-0" />{c.address}.
            </p>
          </div>
          <p className="hidden text-xs leading-snug text-teal-100 md:block xl:hidden">{c.address}.</p>
        </div>
      </div>
      {/* The margin makes up the height lost when compact, so the page never jumps. */}
      <header id="site-header" className={`sticky top-0 z-30 flex items-center border-b backdrop-blur transition-[height,margin,border-color] duration-300 ${compact ? "mb-4 h-16 border-line bg-surface/95 lg:mb-6 lg:h-[4.5rem]" : "h-20 border-transparent bg-surface lg:h-24"}`}>
        <div className="wrap flex items-center justify-between gap-2">
          <Link href={site.pagePath} className="shrink-0">
            <Logo priority className={`w-[clamp(132px,48vw,190px)] transition-transform duration-300 lg:w-[200px] xl:w-[240px] origin-left ${compact ? "scale-90 xl:scale-[.78]" : ""}`} />
          </Link>
          <DesktopNav active={active} />
          <div className="flex items-center gap-2">
            <a href={c.phoneHref} aria-label={`Call ${c.name} on ${c.phoneDisplay}`} className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border-2 border-brand-teal text-sm font-bold text-brand-teal hover:bg-teal-50 xl:px-4">
              <Phone aria-hidden className="size-5" strokeWidth={1.5} /><span className="hidden xl:inline">{c.phoneDisplay}</span>
            </a>
            <span className="hidden lg:block"><FormCta className="btn-primary !min-h-11 !px-4 !text-xs xl:!px-5">REQUEST MY DENTAL ASSESSMENT</FormCta></span>
            <MobileMenu active={active} />
          </div>
        </div>
      </header>
    </>
  );
}
