// Service page URLs. Key is the icon from lib/content.ts (stable service id).
import { content, type Service } from "./content";
import type { Locale } from "./i18n";

export const serviceSlugs: Record<Locale, Record<string, string>> = {
  uk: {
    caries: "likuvannya-karyesu",
    implant: "implantatsiya",
    crown: "protezuvannya",
    clean: "profesiyna-hihiyena",
    whitening: "vidbilyuvannya",
    kids: "dytyacha-stomatolohiya",
  },
  en: {
    caries: "caries-treatment",
    implant: "dental-implants",
    crown: "dental-prosthetics",
    clean: "professional-hygiene",
    whitening: "teeth-whitening",
    kids: "pediatric-dentistry",
  },
};

export const servicesBase: Record<Locale, string> = { uk: "/uk/poslugy", en: "/services" };

export function servicePages(locale: Locale) {
  return content[locale].services.map((service) => ({ slug: serviceSlugs[locale][service.icon], service }));
}

export function findService(locale: Locale, slug: string): Service | undefined {
  return servicePages(locale).find((p) => p.slug === slug)?.service;
}
