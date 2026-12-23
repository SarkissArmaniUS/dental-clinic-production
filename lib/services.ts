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
  fr: {
    caries: "traitement-caries",
    implant: "implants-dentaires",
    crown: "protheses-dentaires",
    clean: "hygiene-professionnelle",
    whitening: "blanchiment-dentaire",
    kids: "dentisterie-pediatrique",
  },
  de: {
    caries: "kariesbehandlung",
    implant: "zahnimplantate",
    crown: "zahnprothetik",
    clean: "professionelle-zahnreinigung",
    whitening: "zahnaufhellung",
    kids: "kinderzahnheilkunde",
  },
  it: {
    caries: "cura-carie",
    implant: "impianti-dentali",
    crown: "protesi-dentali",
    clean: "igiene-professionale",
    whitening: "sbiancamento-dentale",
    kids: "odontoiatria-pediatrica",
  },
};

export const servicesBase: Record<Locale, string> = { en: "/services", uk: "/uk/poslugy", fr: "/fr/services", de: "/de/leistungen", it: "/it/servizi" };

export function servicePages(locale: Locale) {
  return content[locale].services.map((service) => ({ slug: serviceSlugs[locale][service.icon], service }));
}

export function findService(locale: Locale, slug: string): Service | undefined {
  return servicePages(locale).find((p) => p.slug === slug)?.service;
}
