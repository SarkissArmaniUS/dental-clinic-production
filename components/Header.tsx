"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThemeToggle from "./ThemeToggle";
import LangSwitch from "./LangSwitch";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const links: [string, string][] = [["#services", t.nav.services], ["#planner", t.nav.planner], ["#team", t.nav.team], ["#faq", t.nav.faq], ["#contacts", t.nav.contacts]];
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  // Fixed navbar: becomes more compact and darker after scrolling
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const d = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.55;
      ScrollTrigger.create({
        start: 80, end: "max",
        onToggle: ({ isActive: s }) => {
          gsap.to(bar.current, { maxWidth: 1152, paddingTop: s ? 5 : 8, paddingBottom: s ? 5 : 8, backgroundColor: s ? "rgba(10,10,10,.86)" : "rgba(0,0,0,.55)", duration: d, ease: "power3.out" });
          gsap.to(label.current, { maxWidth: s ? 0 : 220, opacity: s ? 0 : 1, duration: d, ease: "power3.out" });
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header data-nav className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <div ref={bar} className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/10 bg-black/55 py-2 pl-3 pr-2 text-white shadow-2xl shadow-black/25 backdrop-blur-xl">
        <a href="#" className="flex items-center" aria-label={t.homeAria}>
          <Image src="/logo.png" alt={t.logoAlt} width={36} height={36} priority />
          <span ref={label} className="ml-3 hidden max-w-[220px] overflow-hidden whitespace-nowrap text-sm font-semibold tracking-[0.22em] sm:inline-block">SARKISIAN DENTAL</span>
        </a>
        <nav className="hidden items-center gap-1 text-sm lg:flex" aria-label={t.mainNav}>
          {links.map(([h, t]) => (
            <a key={h} href={h} className="whitespace-nowrap rounded-full px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white">{t}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><LangSwitch locale={locale} /></div>
          <ThemeToggle locale={locale} />
          <a href="#booking" data-magnetic className="whitespace-nowrap rounded-full bg-btn px-5 py-2.5 text-sm font-semibold text-btnfg transition-colors hover:bg-hover">{t.book}<span className="hidden lg:inline">{t.bookOnline}</span></a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu} className="grid size-10 place-items-center rounded-full border border-white/20 lg:hidden">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto mt-2 grid max-w-6xl gap-1 rounded-3xl border border-white/10 bg-black/85 p-3 text-white backdrop-blur-xl lg:hidden" aria-label={t.mobileNav}>
          {links.map(([h, t]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-lg hover:bg-white/10">{t}</a>
          ))}
          <div className="mt-2 flex justify-center sm:hidden"><LangSwitch locale={locale} /></div>
        </nav>
      )}
    </header>
  );
}
