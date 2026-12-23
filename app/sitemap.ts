import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { servicePages } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { "en-US": site.url, "uk-UA": `${site.url}/uk` } };
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1, alternates },
    { url: `${site.url}/uk`, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates },
    ...servicePages("en").map((p) => ({ url: `${site.url}/services/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...servicePages("uk").map((p) => ({ url: `${site.url}/uk/poslugy/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
