import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/content";

export default function ServicePage({ locale, service }: { locale: Locale; service: Service }) {
  const uk = locale === "uk";
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-5 py-24">
      <Link href={uk ? "/uk#services" : "/#services"} className="text-sm font-semibold text-tide underline underline-offset-4">
        {uk ? "← Усі послуги" : "← All services"}
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{service.title}</h1>
      <p className="mt-6 text-lg text-fg/75">{service.text}</p>
    </main>
  );
}
