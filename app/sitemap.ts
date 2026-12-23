import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { servicePages } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { "uk-UA": site.url, "en-US": `${site.url}/en` } };
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1, alternates },
    { url: `${site.url}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates },
    ...servicePages("uk").map((p) => ({ url: `${site.url}/poslugy/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...servicePages("en").map((p) => ({ url: `${site.url}/en/services/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
