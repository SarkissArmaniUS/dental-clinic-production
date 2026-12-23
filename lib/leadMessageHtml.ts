import type { Lead } from "./schema";

const BRAND = "Назва клініки";
const ACCENT = "#0e7490";

const SOURCES: Record<Lead["source"], string> = {
    booking: "Запис на консультацію", planner: "Планувальник", faq: "Питання з FAQ", contact: "Контакти",
};

export const escTg = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const esc = (s: string) => escTg(s).replace(/"/g, "&quot;");

// 0501234567 / +380 50 123 45 67 → 380501234567
export const intlPhone = (p: string) => {
    const d = p.replace(/\D/g, "");
    return d.startsWith("380") ? d : d.startsWith("0") ? "38" + d : d;
};

// e.g. date "2026-11-24" + period label → formatted date and period
export const when = (l: Lead) => {
    if (!l.date) return "";
    try {
        const [y, m, d] = l.date.split("-").map(Number);
        const s = new Intl.DateTimeFormat("uk-UA", { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" })
            .format(new Date(Date.UTC(y, m - 1, d)));
        return l.period ? `${s} · ${l.period}` : s;
    } catch {
        return l.date;
    }
};

const now = () =>
    new Intl.DateTimeFormat("uk-UA", { timeZone: "Europe/Kyiv", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
        .format(new Date());

export const plainText = (l: Lead) =>
    [`Нова заявка (${SOURCES[l.source]})`, `Ім'я: ${l.name}`, `Телефон: ${l.phone}`,
        l.topic && `Тема: ${l.topic}`, when(l) && `Бажаний час: ${when(l)}`, l.message && `Повідомлення: ${l.message}`]
        .filter(Boolean).join("\n");

// ---------- TELEGRAM ----------
export const tgText = (l: Lead) =>
    [
        `🦷 <b>Нова заявка · ${escTg(SOURCES[l.source])}</b>`,
        "",
        `👤 <b>Ім'я:</b> ${escTg(l.name)}`,
        `📞 <b>Телефон:</b> ${escTg(l.phone)}`,
        l.topic && `🩺 <b>Тема:</b> ${escTg(l.topic)}`,
        when(l) && `📅 <b>Бажаний час:</b> ${escTg(when(l))}`,
        l.message && `\n💬 <b>Повідомлення:</b>\n<blockquote>${escTg(l.message)}</blockquote>`,
        `\n🕐 <i>${now()}</i>`,
    ].filter(Boolean).join("\n");

// ---------- EMAIL ----------
export const emailHtml = (l: Lead) => {
    const tel = l.phone.replace(/[^\d+]/g, "");
    const row = (label: string, value: string) => `
    <tr><td style="padding:14px 0;border-bottom:1px solid #e5e7eb;">
      <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#6b7280;">${label}</div>
      <div style="margin-top:4px;font-size:16px;color:#111827;line-height:1.5;">${value}</div>
    </td></tr>`;
    const rows = [
        row("Ім'я", esc(l.name)),
        row("Телефон", `<a href="tel:${esc(tel)}" style="color:${ACCENT};text-decoration:none;font-weight:bold;">${esc(l.phone)}</a>`),
        l.topic && row("Тема", esc(l.topic)),
        when(l) && row("Бажаний час", esc(when(l))),
        l.message && row("Повідомлення", esc(l.message).replace(/\n/g, "<br>")),
    ].filter(Boolean).join("");

    return `<!doctype html><html lang="uk"><body style="margin:0;background:#f3f4f6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:28px 12px;"><tr><td align="center">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
      <tr><td style="background:${ACCENT};padding:22px 28px;">
        <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#cffafe;">${esc(BRAND)}</div>
        <div style="margin-top:6px;font-size:22px;color:#ffffff;">Нова заявка · ${esc(SOURCES[l.source])}</div>
      </td></tr>
      <tr><td style="padding:8px 28px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr>
      <tr><td align="center" style="padding:20px 28px 28px;">
        <a href="tel:${esc(tel)}" style="display:inline-block;background:${ACCENT};color:#ffffff;padding:13px 28px;border-radius:8px;font-size:14px;font-weight:bold;text-decoration:none;">Зателефонувати</a>
      </td></tr>
      <tr><td style="padding:14px 28px;border-top:1px solid #e5e7eb;font-size:12px;color:#9ca3af;">Автоматичне повідомлення з сайту · ${now()}</td></tr>
    </table>
  </td></tr></table></body></html>`;
};