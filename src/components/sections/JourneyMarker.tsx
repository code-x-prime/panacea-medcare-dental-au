"use client";
import { useInView } from "framer-motion";
import { useRef } from "react";

/** The dot on the route. It fills once the step has been reached while scrolling. */
export function JourneyMarker() {
  const ref = useRef<HTMLSpanElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  return (
    <span ref={ref} aria-hidden data-reached={reached} className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-brand-teal ring-4 ring-surface-alt transition duration-500 ${reached ? "bg-brand-teal" : "bg-surface"}`}>
      <span className={`size-2.5 rounded-full transition duration-500 ${reached ? "bg-white" : "bg-brand-teal"}`} />
    </span>
  );
}
