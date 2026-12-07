"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/** One panel open at a time. Answers stay in the DOM; the height animates with grid rows. */
export function Accordion({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => { if (window.matchMedia("(min-width: 1024px)").matches) setOpen(0); }, []);
  return (
    <div className="border-t border-line">
      {items.map((item, i) => (
        <div key={item.q} className="border-b border-line">
          <h3 className="!font-sans !text-base !tracking-normal">
            <button type="button" id={`faq-b${i}`} aria-expanded={open === i} aria-controls={`faq-p${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-bold">
              <span className="flex min-w-0 gap-4"><span aria-hidden className="w-6 shrink-0 font-extrabold text-brand-teal">{String(i + 1).padStart(2, "0")}</span>{item.q}</span><ChevronDown aria-hidden className={`size-5 shrink-0 text-brand-teal transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
            </button>
          </h3>
          <div role="region" id={`faq-p${i}`} aria-labelledby={`faq-b${i}`} inert={open !== i} className={`grid transition-[grid-template-rows] duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden"><div className="max-w-[65ch] pb-5 pl-10 text-muted">{item.a}</div></div>
          </div>
        </div>
      ))}
    </div>
  );
}
