"use client";
import { useId, useRef, useState } from "react";

/** Accessible tabs. All panels stay in the DOM. */
export function Tabs({ label, tabs }: { label: string; tabs: { name: string; content: React.ReactNode }[] }) {
  const [on, setOn] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const key = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (on + step + tabs.length) % tabs.length;
    setOn(next);
    list.current?.querySelectorAll("button")[next].focus();
  };
  return (
    <>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={key} className="mt-6 inline-flex max-w-full flex-wrap gap-1 rounded-3xl bg-surface-alt p-1.5">
        {tabs.map((t, i) => (
          <button key={t.name} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}
            className="min-h-11 cursor-pointer rounded-full px-5 text-sm font-bold text-muted aria-selected:bg-brand-teal aria-selected:text-white">{t.name}</button>
        ))}
      </div>
      {tabs.map((t, i) => <div key={t.name} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={on !== i} className="mt-6">{t.content}</div>)}
    </>
  );
}
