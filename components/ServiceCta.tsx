"use client";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

export default function ServiceCta({ concern, locale }: { concern?: string; locale: Locale }) {
  const t = ui[locale];
  const go = () => {
    if (concern) {
      window.dispatchEvent(new CustomEvent("concern", { detail: concern }));
      document.getElementById("planner")?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  return (
    <button type="button" onClick={go} className="mt-6 inline-flex items-center gap-2 rounded-full bg-btn px-5 py-2.5 text-sm font-semibold text-btnfg transition hover:bg-hover">
      {t.serviceCta} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </button>
  );
}
