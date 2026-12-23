"use client";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const flip = () => {
    const r = document.documentElement;
    const next = r.dataset.theme === "dark" ? "light" : "dark";
    r.classList.add("theme-anim");
    r.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    setTimeout(() => r.classList.remove("theme-anim"), 450);
  };
  return (
    <button type="button" onClick={flip} aria-label={t.themeAria} title={t.themeTitle}
      className="grid size-10 place-items-center rounded-full border border-herofg/20 transition hover:border-herofg">
      <svg viewBox="0 0 24 24" className="size-5 dark:hidden" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
      <svg viewBox="0 0 24 24" className="hidden size-5 dark:block" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}
