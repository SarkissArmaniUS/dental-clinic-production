"use client";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content } from "@/lib/content";

export default function ConcernChips({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const pick = (c: string) => {
    window.dispatchEvent(new CustomEvent("concern", { detail: c }));
    document.getElementById("planner")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <p className="text-sm text-herofg/60">{t.concernQ}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {content[locale].concerns.map(([value, label]) => (
          <button key={value} onClick={() => pick(value)} className="rounded-full border border-herofg/20 bg-chip px-4 py-2 text-sm text-herofg transition hover:border-btn hover:bg-btn hover:text-btnfg">
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-herofg/60">{t.concernHint}</p>
    </div>
  );
}
