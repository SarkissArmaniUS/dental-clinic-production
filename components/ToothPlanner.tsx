"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content } from "@/lib/content";

const RX = 140, RY = 200, STEP = 164 / 15;
const SIZE: [number, number][] = [[24, 20], [22, 20], [24, 24], [28, 24], [28, 24], [36, 32], [36, 32], [32, 28]];
const rad = (d: number) => (d * Math.PI) / 180;

// FDI numbering: upper 18..11, 21..28; lower 48..41, 31..38. The doctor sees the patient's right side on the left.
const order = (r: number, l: number, off: number) => [...Array(8)].map((_, i) => r * 10 + 8 - i).concat([...Array(8)].map((_, i) => l * 10 + 1 + i)).map((n, i) => {
  const a = off === 0 ? -82 + i * STEP : 262 - i * STEP;
  const k = i < 8 ? 8 - i : i - 7;
  return { n, a, w: SIZE[k - 1][0], h: SIZE[k - 1][1], x: RX * Math.sin(rad(a)), y: -RY * Math.cos(rad(a)) };
});
const TEETH = [...order(1, 2, 0), ...order(4, 3, 1)];
const range = (d: number) => [...Array(8)].map((_, i) => d * 10 + 1 + i);
const AREA_IDS: number[][] = [range(1), range(2), range(3), range(4)];

export default function ToothPlanner({ locale }: { locale: Locale }) {
  const tr = ui[locale];
  const concerns = content[locale].concerns;
  const AREAS = tr.areas.map((name, i) => [name, AREA_IDS[i]] as const);
  const [picked, setPicked] = useState<string[]>([]);
  const [teeth, setTeeth] = useState<number[]>([]);
  const [sent, setSent] = useState(false);
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  useEffect(() => {
    const h = (e: Event) => setPicked((p) => { const c = (e as CustomEvent<string>).detail; return p.includes(c) ? p : [...p, c]; });
    window.addEventListener("concern", h);
    return () => window.removeEventListener("concern", h);
  }, []);

  const toggleArea = (ids: number[]) => setTeeth((t) => (ids.every((i) => t.includes(i)) ? t.filter((i) => !ids.includes(i)) : [...new Set([...t, ...ids])]));
  const field = "mt-1 w-full rounded-xl border border-fg/15 bg-paper px-4 py-3 text-base focus:border-tide";
  const chip = "rounded-full border px-4 py-2 text-sm transition ";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("planner", { ...Object.fromEntries(new FormData(e.currentTarget)), concerns: picked, teeth }); // TODO: API / Telegram / CRM
    setSent(true);
  }

  if (sent)
    return (
      <div role="status" className="rounded-3xl bg-card p-10 text-center shadow-xl">
        <p className="font-display text-4xl font-semibold">{tr.thanksT}</p>
        <p className="mt-3 text-fg/70">{tr.thanksS}</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <h3 className="text-lg font-semibold">{tr.step1}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {concerns.map(([c, label]) => (
            <button type="button" key={c} aria-pressed={picked.includes(c)} onClick={() => setPicked(toggle(picked, c))}
              className={chip + (picked.includes(c) ? "border-btn bg-btn text-btnfg" : "border-fg/20 bg-card hover:border-tide")}>{label}</button>
          ))}
        </div>

        <h3 className="mt-8 text-lg font-semibold">{tr.step2}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {AREAS.map(([name, ids]) => (
            <button type="button" key={name} onClick={() => toggleArea(ids)}
              className={chip + (ids.every((i) => teeth.includes(i)) ? "border-btn bg-btn text-btnfg" : "border-fg/20 bg-card hover:border-tide")}>{name}</button>
          ))}
        </div>
        <p className="mt-3 text-sm text-fg/60" aria-live="polite">
          {teeth.length ? tr.selected([...teeth].sort((a, b) => a - b).join(", ")) : tr.pickHint}
        </p>

        <h3 className="mt-8 text-lg font-semibold">{tr.step3}</h3>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">{tr.nameLabel}<input name="name" required autoComplete="name" className={field} /></label>
          <label className="text-sm font-medium">{tr.phoneLabel}<input name="phone" type="tel" required autoComplete="tel" className={field} placeholder="+380" /></label>
        </div>
        <label className="mt-4 block text-sm font-medium">{tr.commentLabel}<textarea name="comment" rows={2} className={field} placeholder={tr.commentPh} /></label>
        <button className="mt-6 rounded-xl bg-btn px-8 py-4 font-semibold text-btnfg transition hover:bg-hover">{tr.sendToDoctor}</button>
      </div>

      <div className="rounded-3xl bg-ink p-4 sm:p-6">
        <svg viewBox="-180 -235 360 470" className="mx-auto h-auto w-full max-w-[420px]" role="group" aria-label={tr.chartAria}>
          <text textAnchor="middle" y="-10" className="fill-white/50 text-[11px]">{tr.upperJaw}</text>
          <text textAnchor="middle" y="10" className="fill-white/50 text-[11px]">{tr.lowerJaw}</text>
          <text x="-172" y="4" textAnchor="start" className="fill-white/40 text-[8px]">{tr.rightSide}</text>
          <text x="172" y="4" textAnchor="end" className="fill-white/40 text-[8px]">{tr.leftSide}</text>
          {TEETH.map((t) => {
            const on = teeth.includes(t.n);
            return (
              <g key={t.n} transform={`translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`} role="button" tabIndex={0} aria-pressed={on} aria-label={tr.toothAria(t.n)}
                className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-coral [&:focus-visible>rect]:stroke-2"
                onClick={() => setTeeth(toggle(teeth, t.n))} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTeeth(toggle(teeth, t.n)); } }}>
                <rect x={-t.w / 2} y={-t.h / 2} width={t.w} height={t.h} rx={t.h * 0.38} transform={`rotate(${t.a})`}
                  className={"transition-colors " + (on ? "fill-mint stroke-white" : "fill-white stroke-transparent hover:fill-gold-pale")} />
                <text textAnchor="middle" dy="3" className="pointer-events-none fill-ink text-[9px] font-semibold">{t.n}</text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-center text-xs text-white/40">{tr.fdiNote}</p>
      </div>
    </form>
  );
}
