import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/ServicePage";
import { findService, servicePages } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages("en").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = findService("en", slug);
  if (!s) return {};
  return { title: s.title, description: s.text, alternates: { canonical: `/en/services/${slug}` } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = findService("en", slug);
  if (!s) notFound();
  return <ServicePage locale="en" service={s} />;
}
