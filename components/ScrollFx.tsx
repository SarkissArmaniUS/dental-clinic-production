"use client";
import { useEffect } from "react";

// Поява елементів при першому показі + легке зміщення карток при прокрутці.
// Самі фони секцій (великі блоки) не анімуються.
export default function ScrollFx() {
  useEffect(() => {
    const all = document.querySelectorAll("[data-reveal]");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { all.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    all.forEach((e) => io.observe(e));
    const items = [...document.querySelectorAll<HTMLElement>("[data-speed]")].map((el) => ({
      el, s: parseFloat(el.dataset.speed ?? "0"), base: el.getBoundingClientRect().top + scrollY + el.offsetHeight / 2,
    }));
    let raf = 0;
    const upd = () => {
      raf = 0;
      items.forEach(({ el, s, base }) => { el.style.transform = `translate3d(0,${((scrollY + innerHeight / 2 - base) * s).toFixed(1)}px,0)`; });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", on); };
  }, []);
  return null;
}
