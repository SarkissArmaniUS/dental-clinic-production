"use client";
import { useEffect, useState } from "react";

const KEY = "sdc_notice_seen"; // shown once per session, like the preloader

// Notice shown once per session. It explains that this is a portfolio demo, not a live clinic site.
export default function SiteNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    const finish = () => { setOpen(true); try { sessionStorage.setItem(KEY, "1"); } catch {} };
    const pre = document.querySelector<HTMLElement>(".sdc-preloader");
    if (pre && getComputedStyle(pre).display !== "none") {
      const onEnd = (e: AnimationEvent) => { if (e.animationName === "preloaderOut") finish(); };
      pre.addEventListener("animationend", onEnd as EventListener);
      return () => pre.removeEventListener("animationend", onEnd as EventListener);
    }
    const id = setTimeout(finish, 800);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[110] grid place-items-center bg-black/50 p-5 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="site-notice-title" onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[2rem] bg-card p-8 text-fg shadow-2xl ring-1 ring-fg/10">
        <p id="site-notice-title" className="font-display text-3xl font-semibold leading-tight">Portfolio demo, not a live clinic site</p>
        <p className="mt-3 text-fg/70">
          This is an open-source portfolio project: a dental clinic website built from a real codebase, with demo content.
          Doctor profiles, address and contacts are placeholders. It is not an official website of any clinic.
        </p>

        <div className="mt-6 border-t border-fg/10 pt-6">
          <p lang="uk" className="font-display text-xl font-semibold leading-tight">Демо-проєкт для портфоліо</p>
          <p lang="uk" className="mt-2 text-sm text-fg/70">
            Це відкритий демо-проєкт сайту стоматологічної клініки. Він створений на основі коду реального проєкту з демонстраційним вмістом.
            Лікарі, адреса та контакти є заглушками. Це не офіційний сайт жодної клініки.
          </p>
        </div>

        <button type="button" onClick={() => setOpen(false)} autoFocus
          className="mt-6 w-full rounded-xl bg-btn px-6 py-3.5 font-semibold text-btnfg transition hover:bg-hover">Got it / Зрозуміло</button>
      </div>
    </div>
  );
}
