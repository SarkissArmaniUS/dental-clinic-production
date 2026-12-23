"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";

export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (i: number) => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0 : 0.55;
    if (open !== null && open !== i) gsap.to(panels.current[open], { height: 0, duration: d, ease: "power3.inOut" });
    if (open === i) { gsap.to(panels.current[i], { height: 0, duration: d, ease: "power3.inOut" }); setOpen(null); return; }
    gsap.to(panels.current[i], { height: "auto", duration: d, ease: "power3.inOut" });
    gsap.fromTo(panels.current[i]?.firstElementChild ?? [], { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: d, delay: d ? 0.1 : 0, ease: "power3.out" });
    setOpen(i);
  };

  return (
    <div className="divide-y divide-tide/25 border-y border-tide/25">
      {items.map((f, i) => (
        <div key={f.q}>
          <h3>
            <button type="button" onClick={() => toggle(i)} aria-expanded={open === i} aria-controls={`faq-${i}`}
              className="group flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium transition-colors hover:text-tide">
              {f.q}
              <span className={"grid size-9 shrink-0 place-items-center rounded-full border border-tide/30 text-xl text-tide transition duration-300 " + (open === i ? "rotate-45 bg-btn text-btnfg" : "group-hover:bg-tide/10")} aria-hidden="true">+</span>
            </button>
          </h3>
          <div id={`faq-${i}`} role="region" aria-hidden={open !== i} ref={(el) => { panels.current[i] = el; }} style={{ height: i === 0 ? "auto" : 0 }} className="overflow-hidden">
            <p className="pb-5 pr-12 text-fg/70">{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
