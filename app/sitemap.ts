import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { LOCALES, localeMeta } from "@/lib/i18n";
import { servicePages } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);
  const languages = Object.fromEntries([...LOCALES.map((l) => [localeMeta[l].hreflang, home(localeMeta[l].path)]), ["x-default", site.url]]);
  const now = new Date();
  return [
    ...LOCALES.map((l) => ({ url: home(localeMeta[l].path), lastModified: now, changeFrequency: "monthly" as const, priority: l === "en" ? 1 : 0.8, alternates: { languages } })),
    ...LOCALES.flatMap((l) => servicePages(l).map((p) => ({ url: `${site.url}${localeMeta[l].servicesPath}/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 }))),
  ];
}
