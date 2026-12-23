import { LOCALES, localeMeta, ui, type Locale } from "@/lib/i18n";

// Language switch: each language has its own URL for SEO. Plain links, not client routing.
export default function LangSwitch({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <nav aria-label={t.langAria} className="flex items-center whitespace-nowrap rounded-full border border-white/20 p-0.5">
      {LOCALES.map((l) => (
        <a
          key={l}
          href={localeMeta[l].path}
          hrefLang={localeMeta[l].hreflang}
          lang={l}
          aria-current={locale === l ? "page" : undefined}
          className={"rounded-full px-2.5 py-1.5 text-xs font-semibold tracking-wide transition " + (locale === l ? "bg-white text-black" : "text-white/70 hover:text-white")}
        >
          {localeMeta[l].label}
        </a>
      ))}
    </nav>
  );
}
