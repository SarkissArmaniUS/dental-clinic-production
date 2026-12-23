"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const ALL = "Усі"; // внутрішній ключ категорії «Усі» (однаковий для всіх мов)

export default function FaqSection({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { faq, faqCats } = content[locale];
  const [cat, setCat] = useState(ALL);
  const [open, setOpen] = useState<string | null>(faq[0].q);
  const filter = (c: string) => (c === ALL ? faq : faq.filter((f) => f.cat === c));
  const list = filter(cat);
  const pick = (c: string) => { setCat(c); setOpen(filter(c)[0]?.q ?? null); };

  return (
    <section id="faq" className="bg-page py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Блок 1: закріплена панель (розділи + підпис). На десктопі справа і не рухається, поки гортається весь список */}
        <aside data-reveal className="rounded-[2rem] bg-contact p-8 text-white ring-1 ring-white/10 lg:sticky lg:top-8 lg:order-2">
          <p className="text-sm text-white/55">{t.faqLabel}</p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{t.faqH2a} <span className="text-mint">{t.faqH2b}</span></h2>
          <p className="mt-3 text-white/65">{t.faqSub}</p>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.faqGroup}>
            {faqCats.map(([key, label]) => (
              <button type="button" key={key} aria-pressed={cat === key} onClick={() => pick(key)}
                className={"rounded-full border px-4 py-2 text-sm transition " + (cat === key ? "border-btn bg-btn font-semibold text-btnfg" : "border-white/20 hover:border-white")}>
                {label} <span className={cat === key ? "text-btnfg/60" : "text-white/40"}>{filter(key).length}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className="font-semibold">{t.faqNotFoundT}</p>
            <p className="mt-1 text-sm text-white/60">{t.faqNotFoundS}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="rounded-full bg-btn px-5 py-2.5 text-sm font-semibold text-btnfg transition hover:bg-hover">{site.phone}</a>
              <a href="#booking" className="rounded-full border border-white/25 px-5 py-2.5 text-sm transition hover:border-white">{t.faqBook}</a>
            </div>
          </div>
        </aside>

        {/* Блок 2: список питань */}
        <div data-reveal className="lg:order-1">
          <ul className="space-y-3">
            {list.map((f, i) => {
              const o = open === f.q; const id = `faq-answer-${i}`;
              return (
                <li key={f.q} className="rounded-3xl bg-paper ring-1 ring-fg/5">
                  <h3>
                    <button type="button" aria-expanded={o} aria-controls={id} onClick={() => setOpen(o ? null : f.q)} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
                      <span className="font-display text-sm tabular-nums text-tide">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-lg font-medium">{f.q}</span>
                      <span aria-hidden="true" className={"grid size-9 shrink-0 place-items-center rounded-full border text-xl transition " + (o ? "rotate-45 border-btn bg-btn text-btnfg" : "border-fg/15")}>+</span>
                    </button>
                  </h3>
                  <div id={id} role="region" aria-label={f.q} className={"grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none " + (o ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden" inert={!o}>
                      <p className="px-5 pb-6 pl-[4.25rem] text-fg/70 sm:px-6 sm:pb-7 sm:pl-[4.75rem]">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
