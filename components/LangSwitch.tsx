import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";

// Language switch: EN is the root (/), UA is /uk. Plain links so each language has its own URL for SEO.
export default function LangSwitch({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const item = (l: Locale, href: string, text: string) => (
    <a
      href={href}
      hrefLang={l}
      lang={l}
      aria-current={locale === l ? "page" : undefined}
      className={"rounded-full px-2.5 py-1.5 text-xs font-semibold tracking-wide transition " + (locale === l ? "bg-white text-black" : "text-white/70 hover:text-white")}
    >
      {text}
    </a>
  );
  return (
    <nav aria-label={t.langAria} className="flex items-center whitespace-nowrap rounded-full border border-white/20 p-0.5">
      {item("en", "/", "EN")}
      {item("uk", "/uk", "UA")}
    </nav>
  );
}
