"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/i18n";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
type ApiResponse = { ok?: boolean; error?: string };

// Simple menu: concern → upper/lower jaw → contacts. Request is sent with source "planner".
export default function ConcernMenu({ locale }: { locale: Locale }) {
  const tr = ui[locale];
  const concerns = content[locale].concerns;
  const [picked, setPicked] = useState<string[]>([]);
  const [jaws, setJaws] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // The book button in services passes the selected concern here
  useEffect(() => {
    const h = (e: Event) => setPicked((p) => { const c = (e as CustomEvent<string>).detail; return p.includes(c) ? p : [...p, c]; });
    window.addEventListener("concern", h);
    return () => window.removeEventListener("concern", h);
  }, []);

  const jawLabels: [string, string][] = [["upper", tr.upperJaw], ["lower", tr.lowerJaw]];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const jawText = jawLabels.filter(([v]) => jaws.includes(v)).map(([, l]) => l).join(", ");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "planner",
          name: f.name,
          phone: f.phone,
          topic: picked.join(", ").slice(0, 80),
          message: [jawText, f.comment].filter(Boolean).join(". "),
          website: f.website,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as ApiResponse;
      if (!res.ok || !json.ok) {
        setError(locale === "uk" ? (json.error ?? tr.errSend) : tr.errGeneric);
        return;
      }
      setSent(true);
    } catch {
      setError(tr.errNet);
    } finally {
      setSending(false);
    }
  }

  if (sent)
    return (
      <div role="status" className="rounded-3xl bg-card p-10 text-center shadow-xl">
        <p className="font-display text-4xl font-semibold">{tr.thanksT}</p>
        <p className="mt-3 text-fg/70">{tr.thanksS}</p>
      </div>
    );

  const field = "mt-1 w-full rounded-xl border border-fg/15 bg-paper px-4 py-3 text-base placeholder:text-fg/40 focus:border-tide";
  const chip = "rounded-full border px-4 py-2 text-sm transition ";

  return (
    <form onSubmit={submit} className="grid gap-10">
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold">{tr.step1}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {concerns.map(([value, label]) => (
              <button type="button" key={value} aria-pressed={picked.includes(value)} onClick={() => setPicked(toggle(picked, value))}
                className={chip + (picked.includes(value) ? "border-btn bg-btn text-btnfg" : "border-fg/20 bg-card hover:border-tide")}>{label}</button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold">{tr.step2}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {jawLabels.map(([value, label]) => (
              <button type="button" key={value} aria-pressed={jaws.includes(value)} onClick={() => setJaws(toggle(jaws, value))}
                className={chip + (jaws.includes(value) ? "border-btn bg-btn text-btnfg" : "border-fg/20 bg-card hover:border-tide")}>{label}</button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold">{tr.step3}</h3>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">{tr.nameLabel}<input name="name" required autoComplete="name" className={field} /></label>
            <label className="text-sm font-medium">{tr.phoneLabel}<input name="phone" type="tel" required autoComplete="tel" className={field} placeholder="+38" /></label>
          </div>
          <p className="mt-2 text-sm text-fg/60">{tr.phoneHint}</p>
          <label className="mt-4 block text-sm font-medium">{tr.commentLabel}<textarea name="comment" rows={2} className={field} placeholder={tr.commentPh} /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
          <button disabled={sending} className="mt-6 rounded-xl bg-btn px-8 py-4 font-semibold text-btnfg transition hover:bg-hover disabled:opacity-60">
            {sending ? tr.bookSending : tr.sendToDoctor}
          </button>
          {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
        </div>
      </div>

      <aside className="flex flex-col gap-6 rounded-3xl bg-ink p-8 text-white ring-1 ring-gold/25 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <p className="text-sm text-white/60">{tr.adminL}</p>
          <a href={site.phoneHref} className="mt-2 block font-display text-3xl font-bold tracking-tight sm:text-4xl">{site.phone}</a>
          <p className="mt-4 max-w-sm text-white/65">{tr.adminNote}</p>
        </div>
        <a href={site.phoneHref} className="mt-0 inline-block w-max rounded-full bg-btn px-7 py-3.5 font-semibold text-btnfg transition hover:bg-hover">{tr.callNow}</a>
      </aside>
    </form>
  );
}
