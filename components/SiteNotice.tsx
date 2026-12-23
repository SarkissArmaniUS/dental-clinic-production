"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

const KEY = "sdc_notice_seen"; // показываем один раз за сессию, как и заставку

// Модальне вікно після завершення завантаження: сайт ще доопрацьовується
export default function SiteNotice({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    const finish = () => { setOpen(true); try { sessionStorage.setItem(KEY, "1"); } catch {} };
    const pre = document.querySelector<HTMLElement>(".sdc-preloader");
    if (pre && getComputedStyle(pre).display !== "none") {
      // Заставка прибирається анімацією preloaderOut — чекаємо її завершення
      const onEnd = (e: AnimationEvent) => { if (e.animationName === "preloaderOut") finish(); };
      pre.addEventListener("animationend", onEnd as EventListener);
      return () => pre.removeEventListener("animationend", onEnd as EventListener);
    }
    // Заставки немає (повторний візит або зменшений рух) — показуємо з невеликою паузою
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
        <p id="site-notice-title" className="font-display text-3xl font-semibold leading-tight">{t.noticeT}</p>
        <p className="mt-3 text-fg/70">{t.noticeS}</p>
        <button type="button" onClick={() => setOpen(false)} autoFocus
          className="mt-6 w-full rounded-xl bg-btn px-6 py-3.5 font-semibold text-btnfg transition hover:bg-hover">{t.noticeBtn}</button>
      </div>
    </div>
  );
}
