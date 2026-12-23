import { describe, expect, it } from "vitest";
import { content } from "@/lib/content";
import { LOCALES, ui } from "@/lib/i18n";
import { site } from "@/lib/site";

// Stored form values (concerns, topics, periods, FAQ categories) must match in all languages
const keysOf = (pairs: string[][]) => pairs.map(([value]) => value);
const base = "en";

describe("UI strings", () => {
  it("every locale defines the same keys as the base locale", () => {
    for (const locale of LOCALES) {
      expect(Object.keys(ui[locale]).sort(), locale).toEqual(Object.keys(ui[base]).sort());
    }
  });

  it("list-like strings have the same length in every locale", () => {
    for (const key of ["areas", "monthsNom", "monthsGen", "weekdaysCal", "weekdaysShort", "topics", "periods"] as const) {
      for (const locale of LOCALES) {
        expect(ui[locale][key].length, `${locale}.${key}`).toBe(ui[base][key].length);
      }
    }
  });

  it("stored topic and period values are identical in every locale", () => {
    for (const locale of LOCALES) {
      expect(keysOf(ui[locale].topics), locale).toEqual(keysOf(ui[base].topics));
      expect(keysOf(ui[locale].periods), locale).toEqual(keysOf(ui[base].periods));
    }
  });
});

describe("content", () => {
  it("services and steps have the same count in every locale", () => {
    for (const locale of LOCALES) {
      expect(content[locale].services.length, locale).toBe(content[base].services.length);
      expect(content[locale].steps.length, locale).toBe(content[base].steps.length);
    }
  });

  it("concern values and FAQ category keys are identical in every locale", () => {
    for (const locale of LOCALES) {
      expect(keysOf(content[locale].concerns), locale).toEqual(keysOf(content[base].concerns));
      expect(keysOf(content[locale].faqCats), locale).toEqual(keysOf(content[base].faqCats));
    }
  });

  it("every FAQ item belongs to an existing category", () => {
    for (const locale of LOCALES) {
      const cats = keysOf(content[locale].faqCats);
      for (const item of content[locale].faq) {
        expect(cats, item.q).toContain(item.cat);
      }
    }
  });

  it("FAQ, team and service counts match in every locale", () => {
    for (const locale of LOCALES) {
      expect(content[locale].faq.length, locale).toBe(content[base].faq.length);
      expect(content[locale].team.length, locale).toBe(content[base].team.length);
    }
  });
});

describe("site", () => {
  it("tel link matches the displayed phone number", () => {
    expect(site.phoneHref).toBe("tel:" + site.phone.replace(/[^\d+]/g, ""));
  });
});
