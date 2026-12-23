"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** All GSAP animation for the page in one place. Markup is driven by data attributes:
 *  data-hero-line / data-hero-fade / data-hero-opacity — hero intro
 *  data-reveal (+ --d as delay) — reveal on scroll
 *  data-speed — parallax · data-card — section reveal · data-count — counter
 *  data-magnetic — magnetic buttons
 *  data-split — heading reveals line by line · data-zoom — photo zooms on scroll
 *  data-bglines / data-bgline — background lines (draw and move on scroll) */
export default function GsapFx() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const q = <T extends HTMLElement = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

    // card highlight that follows the cursor (CSS vars --mx/--my)
    const move = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Hero intro
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from("[data-nav]", { y: -50, opacity: 0, duration: 1 }, 0)
        .fromTo("[data-hero-line]", { yPercent: 115, opacity: 1 }, { yPercent: 0, duration: 1.3, stagger: 0.14 }, 0.1)
        .fromTo("[data-hero-fade]", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 0.7)
        .fromTo("[data-hero-opacity]", { opacity: 0 }, { opacity: 1, duration: 1.2, stagger: 0.2 }, 1.1);

      // 2. Reveal blocks on scroll
      q("[data-reveal]").forEach((el) => {
        const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
        gsap.fromTo(el, { opacity: 0, y: 44 }, {
          opacity: 1, y: 0, duration: 1, delay, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // 3. Hero floating elements parallax
      q("[data-speed]").forEach((el) => {
        const s = parseFloat(el.dataset.speed ?? "0");
        gsap.to(el, { y: s * 800, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
      });

      // 4. Sections scale up slightly on enter
      q("[data-card]").forEach((el) => {
        gsap.fromTo(el, { scale: 0.94, transformOrigin: "50% 0%" }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: true },
        });
      });

      // 5. Counters
      q("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count ?? "0");
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out", snap: { v: 1 },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => { el.textContent = String(o.v); },
        });
      });

      // 6b. Headings reveal line by line (SplitText)
      const splits: { revert: () => void }[] = [];
      q("[data-split]").forEach((el) => {
        splits.push(SplitText.create(el, {
          type: "lines", mask: "lines", autoSplit: true,
          onSplit: (self) => {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          },
        }));
      });

      // 6c. Background lines draw on scroll with slight parallax
      q<SVGSVGElement & HTMLElement>("[data-bglines]").forEach((svg) => {
        const sec = svg.closest("section") ?? svg.parentElement;
        gsap.fromTo(svg.querySelectorAll("[data-bgline]"), { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: "none", stagger: 0.2,
          scrollTrigger: { trigger: sec, start: "top 80%", end: "bottom 35%", scrub: 1 },
        });
        gsap.fromTo(svg, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // 6d. Team photo: slow zoom-out on scroll
      q("[data-zoom]").forEach((el) => {
        gsap.fromTo(el, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom 35%", scrub: true } });
      });

      // 7. Magnetic buttons (mouse only)
      const cleanups: (() => void)[] = [];
      if (matchMedia("(pointer: fine)").matches) {
        q("[data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1,0.45)" });
          const y = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1,0.45)" });
          const m = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.3);
            y((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const l = () => { x(0); y(0); };
          el.addEventListener("pointermove", m);
          el.addEventListener("pointerleave", l);
          cleanups.push(() => { el.removeEventListener("pointermove", m); el.removeEventListener("pointerleave", l); });
        });
      }
      return () => { cleanups.forEach((c) => c()); splits.forEach((x) => x.revert()); };
    });

    return () => { document.removeEventListener("pointermove", move); mm.revert(); };
  }, []);
  return null;
}
