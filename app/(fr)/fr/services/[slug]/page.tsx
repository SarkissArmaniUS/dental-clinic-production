import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { findService, servicePages } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages("fr").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = findService("fr", slug);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/fr/services/${slug}` } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = findService("fr", slug);
  if (!s) notFound();
  return <ServicePage locale="fr" service={s} />;
}
