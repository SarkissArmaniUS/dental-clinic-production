import type { Lead } from "./schema";
import { intlPhone, tgText } from "./leadMessageHtml";

export async function sendTelegram(l: Lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  const num = intlPhone(l.phone);
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat,
      text: tgText(l),
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
      reply_markup: { inline_keyboard: [[
          { text: "💬 WhatsApp", url: `https://wa.me/${num}` },
          { text: "✈️ Telegram", url: `https://t.me/+${num}` },
        ]] },
    }),
  });
  if (!r.ok) throw new Error(`telegram ${r.status}: ${await r.text()}`);
  console.log("Sent Telegram message");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- отправка письма временно закомментирована
export async function sendEmail(l: Lead) {
  const { RESEND_API_KEY, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !LEAD_EMAIL_TO || !LEAD_EMAIL_FROM) return;
  try {
    console.log("Sending email to RESEND");
  } catch (err) {
    console.error(err);
  }
  // const r = await fetch("https://api.resend.com/emails", {
  //   method: "POST",
  //   headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     from: LEAD_EMAIL_FROM,
  //     to: LEAD_EMAIL_TO,
  //     subject: `Нова заявка: ${l.name} · ${l.phone}`,
  //     html: emailHtml(l),
  //     text: plainText(l),
  //   }),
  // });
  // if (!r.ok) throw new Error(`email ${r.status}: ${await r.text()}`);
}