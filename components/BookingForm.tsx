"use client";
import { useState } from "react";
import { ui, type Locale } from "@/lib/i18n";

type ApiResponse = { ok?: boolean; error?: string };
type Tr = (typeof ui)["uk"];

const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
// Підпис вибраної дати: значення періоду зберігається українським ключем, на екрані — підпис мови
const label = (s: string, period: string, tr: Tr) => {
  const d = parse(s);
  const periodLabel = tr.periods.find(([v]) => v === period)?.[1] ?? "";
  const word = periodLabel ? periodLabel.split(" ")[0].toLowerCase() : "";
  return tr.dateLabel(tr.weekdaysShort[d.getDay()], d.getDate(), tr.monthsGen[d.getMonth()], word);
};

/* Календар тимчасово вимкнено: дати підтягнемо з clinicards.
function DatePicker({ date, period, setDate, setPeriod, fieldCls, tr }: { date: string; period: string; setDate: (v: string) => void; setPeriod: (v: string) => void; fieldCls: string; tr: Tr }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), 1); });
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))];
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const shift = (n: number) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1));

  return (
    <div ref={box} className="relative">
      <input type="hidden" name="date" value={date} /><input type="hidden" name="period" value={period} />
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)} className={fieldCls + " flex items-center justify-between gap-2 text-left"}>
        <span className={date ? "" : "text-fg/40"}>{date ? label(date, period, tr) : tr.pickDate}</span>
        <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-tide" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
      </button>
      {open && (
        <div role="dialog" aria-label={tr.pickDateAria} className="absolute left-0 top-full z-50 mt-2 w-[19rem] max-w-[calc(100vw-3rem)] rounded-3xl bg-card p-4 text-fg shadow-2xl ring-1 ring-fg/10">
          <div className="flex items-center justify-between">
            <button type="button" aria-label={tr.prevMonth} disabled={!canPrev} onClick={() => shift(-1)} className="grid size-9 place-items-center rounded-full hover:bg-fg/5 disabled:opacity-25">‹</button>
            <p className="font-semibold">{tr.monthsNom[view.getMonth()]} {view.getFullYear()}</p>
            <button type="button" aria-label={tr.nextMonth} onClick={() => shift(1)} className="grid size-9 place-items-center rounded-full hover:bg-fg/5">›</button>
          </div>
          <div className="mt-3 grid grid-cols-7 text-center text-xs text-fg/50">{tr.weekdaysCal.map((d) => <span key={d} className="py-1">{d}</span>)}</div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (!d) return <span key={i} />;
              const v = iso(d); const off = d < today || !site.workDays.includes(d.getDay()); const sel = v === date;
              return (
                <button type="button" key={i} disabled={off} onClick={() => setDate(v)} aria-pressed={sel}
                  className={"aspect-square rounded-full text-sm transition " + (sel ? "bg-btn font-semibold text-btnfg" : off ? "text-fg/25" : "hover:bg-fg/10") + (v === iso(today) && !sel ? " ring-1 ring-tide" : "")}>
                  {d.getDate()}
                </button>
              );
            })}
          </div>
          {date && (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-fg/10 pt-3">
              {tr.periods.map(([value, text]) => (
                <button type="button" key={value} aria-pressed={period === value} onClick={() => { setPeriod(period === value ? "" : value); }}
                  className={"rounded-full border px-3 py-1.5 text-xs transition " + (period === value ? "border-btn bg-btn text-btnfg" : "border-fg/20 hover:border-tide")}>{text}</button>
              ))}
            </div>
          )}
          <button type="button" onClick={() => setOpen(false)} className="mt-3 w-full rounded-xl bg-btn py-2.5 text-sm font-semibold text-btnfg hover:bg-hover">{tr.done}</button>
          <p className="mt-2 text-center text-xs text-fg/50">{tr.exactTime}</p>
        </div>
      )}
    </div>
  );
}
*/

export default function BookingForm({ locale }: { locale: Locale }) {
  const tr = ui[locale];
  const [sent, setSent] = useState<string | null>(null);
  // Дата тимчасово вимкнена (див. закоментований календар), тому значення порожні
  const [date] = useState("");
  const [period] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const field = "w-full rounded-xl border border-fg/15 bg-paper px-4 py-3 text-base placeholder:text-fg/40 focus:border-tide";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "booking",
          name: f.name,
          phone: f.phone,
          topic: f.topic,
          date,
          period,
          website: f.website,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as ApiResponse;
      if (!res.ok || !json.ok) {
        // Серверні повідомлення про помилки — українською; для англійської показуємо загальний текст
        setError(locale === "uk" ? (json.error ?? tr.errSend) : tr.errGeneric);
        return;
      }
      setSent(date ? label(date, period, tr) : "");
    } catch {
      setError(tr.errNet);
    } finally {
      setSending(false);
    }
  }

  return (
    <div id="booking" data-reveal className="rounded-[2rem] bg-card p-6 shadow-2xl shadow-black/10 ring-1 ring-black/5 dark:ring-white/10 sm:p-8">
      {sent !== null ? (
        <div role="status">
          <p className="font-display text-3xl font-semibold">{tr.bookDone}</p>
          <p className="mt-2 text-fg/70">{sent ? tr.bookedAt(sent) : ""}{tr.bookFollow}</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid items-end gap-6 lg:grid-cols-[0.8fr_2fr_auto]">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight">{tr.bookH2}</h2>
            <p className="mt-1 text-sm text-fg/60">{tr.bookSub}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">{tr.bookNameLabel}<input name="name" required autoComplete="name" className={field + " mt-1"} placeholder={tr.bookNamePh} /></label>
            <label className="text-sm font-medium">{tr.bookPhoneLabel}<input name="phone" type="tel" required autoComplete="tel" className={field + " mt-1"} placeholder="+380" /></label>
            {/* Дата тимчасово прибрана:
<div className="text-sm font-medium">{tr.bookDateLabel}<div className="mt-1"><DatePicker date={date} period={period} setDate={setDate} setPeriod={setPeriod} fieldCls={field} tr={tr} /></div></div>
            */}
            <label className="text-sm font-medium sm:col-span-2">{tr.bookTopicLabel}
              <select name="topic" className={field + " mt-1"}>
                {tr.topics.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>
          </div>

          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />

          <button disabled={sending} className="rounded-xl bg-btn px-8 py-4 font-semibold text-btnfg transition hover:bg-hover disabled:opacity-60">
            {sending ? tr.bookSending : tr.bookSubmit}
          </button>
          {error && <p role="alert" className="text-sm text-red-600 lg:col-span-full">{error}</p>}
        </form>
      )}
    </div>
  );
}
