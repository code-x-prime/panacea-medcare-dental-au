/** The logo's pulse line. Decorative, used sparingly. */
export function Heartbeat({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none" className={`pointer-events-none ${className}`}>
      <path d="M0 34h470l18-14 20 34 24-50 26 44 14-14h628" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
        {...(draw ? { pathLength: 1, className: "check-draw [animation:draw_1.6s_.3s_var(--ease-premium)_forwards] [stroke-dasharray:1] [stroke-dashoffset:1]" } : { vectorEffect: "non-scaling-stroke" })} />
    </svg>
  );
}
