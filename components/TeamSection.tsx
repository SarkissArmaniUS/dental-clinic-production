import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content, type Member } from "@/lib/content";

function Portrait({ m, className = "" }: { m: Member; className?: string }) {
  return (
    <div className={"relative overflow-hidden bg-gradient-to-br from-[#f3efe6] to-[#e2d3ae] dark:from-[#1f1a10] dark:to-[#2d2414] " + className}>
      <div className="absolute inset-0 transition duration-700 group-hover:scale-105">
        {m.photo ? (
          <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        ) : (
          <svg viewBox="0 0 200 240" className="absolute inset-x-0 bottom-0 mx-auto h-[88%] w-auto text-tide/35" fill="currentColor" aria-hidden="true">
            <circle cx="100" cy="78" r="44" /><path d="M16 240c0-54 36-92 84-92s84 38 84 92z" />
          </svg>
        )}
      </div>
    </div>
  );
}

const Tag = ({ t }: { t: string }) => <li className="rounded-full border border-fg/15 px-3 py-1 text-xs text-fg/75">{t}</li>;

export default function TeamSection({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const team = content[locale].team;
  return (
    <section id="team" className="mx-3 mt-3 rounded-[2.5rem] bg-foam py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p data-reveal className="text-sm font-medium text-tide">{t.teamEyebrow}</p>
        <h2 data-reveal className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{t.teamH2a} <span className="text-tide">{t.teamH2b}</span></h2>
        <p data-reveal className="mt-4 max-w-xl text-fg/65">{t.teamSub}</p>

        {/* Two doctors in equal cards; the second is offset down for rhythm */}
        <ul className="mt-14 grid gap-8 md:grid-cols-2 md:gap-12">
          {team.map((m, i) => (
            <li key={m.name + i} data-reveal style={{ "--d": `${i * 0.15}s` } as React.CSSProperties} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <article className="group overflow-hidden rounded-[2rem] bg-card ring-1 ring-fg/5">
                <Portrait m={m} className="aspect-[4/5]" />
                <div className="p-7 sm:p-8">
                  <p className="text-sm font-medium text-tide">{m.role}</p>
                  <h3 className="mt-1 font-display text-3xl font-bold tracking-tight">{m.name}</h3>
                  {m.tags.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.teamTags}>{m.tags.map((tag) => <Tag key={tag} t={tag} />)}</ul>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ink p-8 text-white ring-1 ring-gold/25 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{t.teamCtaT}</p>
            <p className="mt-2 max-w-xl text-white/65">{t.teamCtaS}</p>
          </div>
          <a href="#booking" className="shrink-0 rounded-full bg-btn px-7 py-3.5 font-semibold text-btnfg transition hover:bg-hover">{t.teamCtaBtn}</a>
        </div>
      </div>
    </section>
  );
}
