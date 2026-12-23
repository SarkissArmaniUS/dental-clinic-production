import Link from "next/link";
import ServiceCta from "@/components/ServiceCta";
import { serviceSlugs, servicesBase } from "@/lib/services";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content } from "@/lib/content";

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const TOOTH = "M12 6.5C10.8 5.5 9.6 5 8.2 5 5.7 5 4 6.8 4 9.3c0 1.9.6 3.2 1.1 4.7.5 1.6.7 3.4 1.2 4.9.3.9.8 1.6 1.5 1.6.8 0 1.2-.9 1.5-2.2.3-1.4.8-3 2.7-3s2.4 1.6 2.7 3c.3 1.3.7 2.2 1.5 2.2.7 0 1.2-.7 1.5-1.6.5-1.5.7-3.3 1.2-4.9.5-1.5 1.1-2.8 1.1-4.7C20 6.8 18.3 5 15.8 5c-1.4 0-2.6.5-3.8 1.5z";

const ICONS: Record<string, React.ReactNode> = {
  caries: <Svg><path d={TOOTH} /><circle cx="12" cy="11.5" r="1.6" /></Svg>,
  implant: <Svg><path d="M7 3.5h10c1.4 0 2 1.4 1.5 2.8-.4 1.3-1.5 1.9-2.5 1.9H8c-1 0-2.1-.6-2.5-1.9C5 4.9 5.6 3.5 7 3.5z" /><path d="M9.5 10.5h5M9.8 13h4.4M10.3 15.5h3.4M11 18l1 2.5 1-2.5" /></Svg>,
  crown: <Svg><path d="M4 8l3.5 3L12 5l4.5 6L20 8l-1.6 9H5.6z" /><path d="M6 20h12" /></Svg>,
  clean: <Svg><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM5 17l.6 1.4L7 19l-1.4.6L5 21l-.6-1.4L3 19l1.4-.6z" /></Svg>,
  whitening: <Svg><circle cx="12" cy="12" r="3.6" /><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M5.6 18.4l1.7-1.7M16.7 7.3l1.7-1.7" /></Svg>,
  kids: <Svg><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01M8.5 14.3c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2" /></Svg>,
};

export default function ServicesSection({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const services = content[locale].services;
  return (
    <section id="services" className="relative z-20 mx-3 -mt-20 rounded-[2.5rem] bg-paper pb-24 pt-[35rem] sm:pt-[24rem] lg:pt-48">
      <div className="mx-auto max-w-6xl px-5">
        <p data-reveal className="text-sm font-medium text-tide">{t.servicesEyebrow}</p>
        <h2 data-reveal className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{t.servicesH2a} <span className="text-tide">{t.servicesH2b}</span></h2>
        <p data-reveal className="mt-4 max-w-xl text-fg/65">{t.servicesSub}</p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties}>
              <div className="group flex h-full flex-col rounded-[2rem] bg-card p-7 ring-1 ring-fg/5 transition duration-300 hover:shadow-xl hover:shadow-black/5 hover:ring-tide/40">
                <div className="flex items-start justify-between">
                  <span className="grid size-16 place-items-center rounded-2xl bg-tide/10 text-tide transition-colors duration-300 group-hover:bg-btn group-hover:text-btnfg">{ICONS[s.icon]}</span>
                  <span className="font-display text-sm tabular-nums text-fg/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-2 flex-1 text-fg/65">{s.text}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2"><ServiceCta concern={s.concern} locale={locale} />
                <Link href={`${servicesBase[locale]}/${serviceSlugs[locale][s.icon]}`} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-fg/80 ring-1 ring-fg/20 transition hover:text-tide hover:ring-tide">{locale === "uk" ? "Детальніше" : "Learn more"}</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-8 text-sm text-fg/60">{t.notFoundA} <a href="#booking" className="font-semibold text-tide underline underline-offset-4">{t.notFoundLink}</a>{t.notFoundB}</p>
      </div>
    </section>
  );
}
