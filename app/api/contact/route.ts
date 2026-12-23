import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/schema";
import { sendEmail, sendTelegram } from "@/lib/leads";

export async function POST(req: Request) {
    const parsed = leadSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success)
        return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Невірні дані" }, { status: 400 });
    if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot field

    const results = await Promise.allSettled([sendTelegram(parsed.data), sendEmail(parsed.data)]);
    results.forEach((r, i) => r.status === "rejected" && console.error("lead channel failed", i, r.reason));
    if (results.every((r) => r.status === "rejected"))
        return NextResponse.json({ ok: false, error: "Не вдалося надіслати. Зателефонуйте нам." }, { status: 502 });
    return NextResponse.json({ ok: true });
}

// import { NextResponse } from "next/server";
// import { leadSchema } from "@/lib/schema";
// import { sendEmail, sendTelegram } from "@/lib/leads";
//
// export async function POST(req: Request) {
//     const parsed = leadSchema.safeParse(await req.json().catch(() => null));
//     if (!parsed.success)
//         return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Невірні дані" }, { status: 400 });
//     if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot field
//
//     const results = await Promise.allSettled([sendTelegram(parsed.data), sendEmail(parsed.data)]);
//     results.forEach((r, i) => r.status === "rejected" && console.error("lead channel failed", i, r.reason));
//     if (results.every((r) => r.status === "rejected"))
//         return NextResponse.json({ ok: false, error: "Не вдалося надіслати. Зателефонуйте нам." }, { status: 502 });
//     return NextResponse.json({ ok: true });
// }