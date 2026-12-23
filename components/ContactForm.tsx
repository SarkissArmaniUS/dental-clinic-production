"use client";
import { useState } from "react";

type Props = {
  tone?: "dark" | "light";
  title: string;
  intro: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  rows?: number;
  button?: string;
  compact?: boolean;
};

export default function ContactForm({ tone = "dark", title, intro, messageLabel = "Повідомлення", messagePlaceholder = "Коротко опишіть, чим можемо допомогти", rows = 5, button = "Надіслати →", compact = false }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const dark = tone === "dark";

  const wrap = dark ? "border border-white/10 bg-white/5 text-white" : "bg-card text-fg ring-1 ring-fg/10 shadow-xl shadow-black/5";
  const muted = dark ? "text-white/60" : "text-fg/60";
  const label = dark ? "text-white/80" : "text-fg/80";
  const field = "mt-1.5 w-full rounded-2xl border px-4 py-3.5 text-base transition " + (dark
    ? "field-dark border-white/15 bg-white/5 placeholder:text-white/35 focus:border-gold focus:bg-white/10"
    : "border-fg/15 bg-paper placeholder:text-fg/40 focus:border-tide");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
  }

  if (status === "ok") {
    return (
      <div role="status" className={`rounded-[2rem] p-8 sm:p-10 ${wrap}`}>
        <p className="font-display text-3xl font-semibold">Дякуємо, надіслано</p>
        <p className={`mt-2 ${muted}`}>Ми зв’яжемося з вами найближчим часом у робочий графік.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm underline underline-offset-4 hover:text-gold">Написати ще</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`rounded-[2rem] p-6 sm:p-10 ${compact ? "sm:p-8" : ""} ${wrap}`} aria-label={title}>
      <h3 className="font-display text-3xl font-semibold leading-tight">{title}</h3>
      <p className={`mt-2 max-w-lg ${muted}`}>{intro}</p>
      <div className={`mt-7 grid gap-5 ${compact ? "" : "md:grid-cols-2"}`}>
        <label className={`text-sm font-medium ${label}`}>Ім’я
          <input name="name" required autoComplete="name" className={field} placeholder="Олена" />
        </label>
        <label className={`text-sm font-medium ${label}`}>Телефон або e-mail
          <input name="contact" required autoComplete="email" className={field} placeholder="+380… або name@email.com" />
        </label>
        <label className={`text-sm font-medium ${label} ${compact ? "" : "md:col-span-2"}`}>{messageLabel}
          <textarea name="message" required rows={rows} className={field + " resize-y"} placeholder={messagePlaceholder} />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" /> {/* honeypot */}
      </div>
      <div className={`mt-6 flex gap-4 ${compact ? "flex-col" : "flex-col sm:flex-row sm:items-center sm:justify-between"}`}>
        <label className={`flex items-start gap-3 text-sm ${muted}`}>
          <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[#c9a35f]" />
          <span>Погоджуюсь на обробку персональних даних для відповіді на звернення</span>
        </label>
        <button disabled={status === "sending"} data-magnetic className="rounded-full bg-btn px-8 py-4 font-semibold text-btnfg transition-colors hover:bg-hover disabled:opacity-60">
          {status === "sending" ? "Надсилаємо…" : button}
        </button>
      </div>
      {status === "error" && <p role="alert" className={`mt-4 text-sm ${dark ? "text-red-300" : "text-red-600"}`}>Не вдалося надіслати. Спробуйте ще раз або зателефонуйте нам.</p>}
    </form>
  );
}
