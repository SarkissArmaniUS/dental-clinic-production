import Image from "next/image";
import Header from "@/components/Header";
import BookingForm from "@/components/BookingForm";
import ConcernChips from "@/components/ConcernChips";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import ScrollFx from "@/components/ScrollFx";
import LogoLines from "@/components/LogoLines";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import ConcernMenu from "@/components/ConcernMenu";
import SiteNotice from "@/components/SiteNotice";
// Стара форма планувальника тимчасово закоментована (файл components/ToothPlanner.tsx залишено)
// import ToothPlanner from "@/components/ToothPlanner";
import { site } from "@/lib/site";
import { content } from "@/lib/content";
import { ui, type Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const c = content[locale];
  const steps = c.steps;
  return (
    <>
      <JsonLd locale={locale} />
      <SiteNotice locale={locale} />
      <ScrollFx />
      <Header locale={locale} />
      <div className="relative">
      <div className="hero-stage relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-hero pb-28 text-herofg lg:pb-32">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          {site.heroVideo && (
            <video className="hero-video absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata">
              <source src={site.heroVideo} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35 dark:from-black/85 dark:via-black/70 dark:to-black/50" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 sm:px-8">
          {/*<div data-speed="0.06" className="pointer-events-none absolute right-[12%] top-[23%] z-0 w-[44%] max-w-[580px]"><LogoLines /></div>*/}
          <div data-speed="0.06" className="pointer-events-none absolute right-[24%] top-[39%] z-[5] hidden w-[26%] max-w-[430px] lg:block xl:right-[22%] xl:top-[35%] xl:w-[28%]">
            <LogoLines />
          </div>

          <section className="relative z-10 pt-28 lg:pt-20">
            <p className="hidden text-right text-sm lg:block"><span className="text-herofg/50">{"// " + t.openNow}</span><br /><span className="font-medium">{c.hours}</span></p>
            <h1 className="-mt-4 text-[clamp(3rem,10.5vw,9.5rem)] font-bold leading-[.9] tracking-[-0.045em]">
              {t.h1a}<br />{t.h1b} <span className="text-mint">{t.h1c}</span>
            </h1>
            <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,460px)_1fr] lg:pl-24">
              <div>
                <p className="text-lg text-herofg/75">{t.heroSub}</p>
                <a href="#booking" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-black shadow-sm transition hover:bg-btn hover:text-btnfg">{t.bookCta} <span aria-hidden="true">→</span></a>
                <div className="mt-8"><ConcernChips locale={locale} /></div>
              </div>
            </div>

            {/*<div data-speed="-0.14" className="absolute right-0 top-[42%] hidden lg:block">*/}
            <div data-speed="-0.14" className="absolute right-0 top-[62%] hidden lg:block">
              <div className="pop-in [--d:0.7s] relative flex items-center gap-4 rounded-3xl bg-white p-4 pr-7 text-black shadow-2xl">
                <span className="absolute right-3 top-3 size-2.5 rounded-full bg-emerald-500" />
                <span className="grid size-14 place-items-center rounded-full bg-black/5 text-tide"><svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></span>
                <span><span className="block text-xs text-black/55">{t.onlineTitle}</span><span className="font-semibold">{t.onlineSub}</span></span>
              </div>
            </div>
            <div data-speed="0.1" className="absolute right-0 top-[14%] hidden lg:block">
              <div className="pop-in [--d:0.4s] flex items-center gap-4 rounded-3xl bg-ink p-4 pr-7 text-white shadow-2xl ring-1 ring-gold/30">
                <span className="grid size-14 place-items-center rounded-full bg-mint text-black"><svg viewBox="0 0 24 24" className="size-6" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" /></svg></span>
                <span><span className="block font-semibold">{t.comfortTitle}</span><span className="text-sm text-white/60">{t.comfortSub}</span></span>
              </div>
            </div>

            <div className="mt-16 flex items-end justify-between gap-6 border-t border-herofg/15 pt-6">
              <p className="flex items-center gap-3 text-sm text-herofg/65"><span className="text-5xl font-bold tracking-tight text-herofg">6</span>{t.statA}<br />{t.statB}</p>
              <a href="#services" aria-label={t.downAria} className="grid size-14 place-items-center rounded-full border border-herofg/20 hover:bg-btn hover:text-btnfg">↓</a>
              <p className="flex items-center gap-3 text-right text-sm text-herofg/65">{t.statC}<br />{t.statD}<span className="text-5xl font-bold tracking-tight text-mint">✓</span></p>
            </div>
          </section>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 translate-y-[calc(100%-9.75rem)] lg:translate-y-[calc(60%-5.75rem)]"><div className="mx-auto max-w-6xl px-5"><BookingForm locale={locale} /></div></div>
      </div>

      <main>
        <ServicesSection locale={locale} />

        <section id="planner" className="mx-3 mt-3 rounded-[2.5rem] bg-foam py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
            {/* Закріплена картка зліва: при прокрутці меню справа карточка стоїть на місці */}
            <aside className="order-2 rounded-[2rem] bg-ink p-8 text-white ring-1 ring-white/10 sm:p-10 lg:sticky lg:top-8 lg:order-1">
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{t.processH2a} <span className="text-btn">{t.processH2b}</span></h2>
              <ol className="relative mt-10 space-y-9">
                {/* Лінія-таймлайн, що з’єднує кроки від першого до останнього */}
                <span aria-hidden="true" className="absolute left-[17px] top-5 bottom-5 w-px bg-gradient-to-b from-btn via-white/30 to-transparent" />
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal style={{ "--d": `${i * 0.12}s` } as React.CSSProperties} className="relative pl-11">
                    <span className="absolute left-0 top-0 grid size-9 place-items-center rounded-full bg-btn font-semibold text-btnfg shadow-[0_0_0_6px_rgba(255,255,255,0.06)]">{i + 1}</span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-white/65">{s.text}</p>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="order-1 lg:order-2">
              <h2 data-reveal className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{t.plannerH2a} <span className="text-tide">{t.plannerH2b}</span></h2>
              <p data-reveal className="mt-3 max-w-xl text-fg/65">{t.plannerSub}</p>
              {/* Стара форма (тимчасово закоментована):
              <div data-reveal className="mt-10"><ToothPlanner locale={locale} /></div>
              */}
              <div data-reveal className="mt-10"><ConcernMenu locale={locale} /></div>
            </div>
          </div>
        </section>

        <TeamSection locale={locale} />

        <FaqSection locale={locale} />

        <section id="contacts" className="mx-3 mt-3 rounded-[2.5rem] bg-contact py-24 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
            <div data-reveal>
              <Image src="/logo.png" alt="" width={72} height={72} />
              <h2 className="mt-6 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{t.contactH2}</h2>
              <p className="mt-4 max-w-md text-white/65">{t.contactSub}</p>
            </div>
            <address data-reveal className="space-y-5 not-italic">
              <div><p className="text-sm text-white/60">{t.addressL}</p><a href={site.mapUrl} className="text-lg underline underline-offset-4">{c.address}</a></div>
              <div><p className="text-sm text-white/60">{t.phoneL}</p><a href={site.phoneHref} className="text-lg">{site.phone}</a></div>
              <div><p className="text-sm text-white/60">{t.hoursL}</p><p className="text-lg">{c.hours}</p></div>
              <div><p className="text-sm text-white/60">{t.igL}</p><a href={site.instagram} className="text-lg underline underline-offset-4">{t.igLink}</a></div>
            </address>
          </div>
        </section>

        <section id="map" className="mx-3 mt-3 rounded-[2.5rem] bg-paper py-24">
          <div className="mx-auto max-w-6xl px-5">
            <h2 data-reveal className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{t.mapH2a} <span className="text-tide">{t.mapH2b}</span></h2>
            <p data-reveal className="mt-3 text-fg/65">{c.address}</p>
            <div data-reveal className="mt-10 overflow-hidden rounded-[2rem] ring-1 ring-fg/10">
              <iframe title={t.mapTitle} src={site.mapEmbed} className="block h-[420px] w-full border-0 sm:h-[480px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
            <a href={site.mapUrl} className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-tide">{t.mapOpen}</a>
          </div>
        </section>
      </main>
      <footer className="px-5 py-8 text-center text-sm text-fg/50">{t.footer(new Date().getFullYear(), site.name, c.city)}</footer>
    </>
  );
}
