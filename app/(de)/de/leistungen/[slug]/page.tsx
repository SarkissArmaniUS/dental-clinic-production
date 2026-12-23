import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { findService, servicePages } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages("de").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = findService("de", slug);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/de/leistungen/${slug}` } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = findService("de", slug);
  if (!s) notFound();
  return <ServicePage locale="de" service={s} />;
}
