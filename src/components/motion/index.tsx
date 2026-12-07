"use client";
import { LazyMotion, MotionConfig, domAnimation, m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { duration, ease, staggerStep, viewport } from "./motion-config";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: duration.base, ease }}>{children}</MotionConfig>
    </LazyMotion>
  );
}

type Props = { children: React.ReactNode; className?: string; delay?: number };

const variants = {
  up: { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
  // "Mask" feel for images: a slow settle from slightly enlarged.
  image: { hidden: { opacity: 0, scale: 1.05 }, show: { opacity: 1, scale: 1 } },
};

export function Reveal({ children, className, delay = 0, kind = "up" }: Props & { kind?: keyof typeof variants }) {
  return (
    <m.div data-reveal className={className} variants={variants[kind]} initial="hidden" whileInView="show" viewport={viewport} transition={{ duration: duration.base, ease, delay }}>
      {children}
    </m.div>
  );
}

export const FadeUp = (p: Props) => <Reveal {...p} />;
export const ScaleIn = (p: Props) => <Reveal {...p} kind="scale" />;
export const ImageReveal = (p: Props) => <Reveal {...p} kind="image" />;

/** Wrap a list; each direct StaggerItem enters in turn. */
export function Stagger({ children, className, as = "ul" }: Props & { as?: "ul" | "ol" | "div" }) {
  const Tag = m[as];
  return <Tag className={className} initial="hidden" whileInView="show" viewport={viewport} variants={{ show: { transition: { staggerChildren: staggerStep } } }}>{children}</Tag>;
}

export function StaggerItem({ children, className, as = "li" }: Props & { as?: "li" | "div" }) {
  const Tag = m[as];
  return <Tag data-reveal className={className} variants={variants.up}>{children}</Tag>;
}

/** A rule that draws itself as its position scrolls through the viewport (transform only). */
export function LineDraw({ axis, className = "" }: { axis: "x" | "y"; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", axis === "x" ? "start 45%" : "end 55%"] });
  return (
    <span ref={ref} aria-hidden className={`pointer-events-none block ${className}`}>
      <m.span className={`block size-full bg-brand-teal ${axis === "x" ? "origin-left" : "origin-top"}`} style={axis === "x" ? { scaleX: scrollYProgress } : { scaleY: scrollYProgress }} />
    </span>
  );
}

/** Very small scroll parallax, desktop pointer devices only. */
export function Parallax({ children, className, amount = 24 }: Props & { amount?: number }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches ? Math.min(v / 600, 1) * -amount : 0));
  return <m.div className={className} style={{ y }}>{children}</m.div>;
}
