import { describe, expect, it } from "vitest";
import { content } from "@/lib/content";
import { ui } from "@/lib/i18n";
import { site } from "@/lib/site";

// Значення, що зберігаються в заявках (concerns, topics, periods, категорії FAQ), мають бути однаковими в обох мовах
const keysOf = (pairs: string[][]) => pairs.map(([value]) => value);

describe("UI strings", () => {
  it("uk and en define the same keys", () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.uk).sort());
  });

  it("list-like strings have the same length in both locales", () => {
    for (const key of ["areas", "monthsNom", "monthsGen", "weekdaysCal", "weekdaysShort", "topics", "periods"] as const) {
      expect(ui.en[key].length, key).toBe(ui.uk[key].length);
    }
  });

  it("stored topic and period values are identical", () => {
    expect(keysOf(ui.en.topics)).toEqual(keysOf(ui.uk.topics));
    expect(keysOf(ui.en.periods)).toEqual(keysOf(ui.uk.periods));
  });
});

describe("content", () => {
  it("services and steps have the same count in both locales", () => {
    expect(content.en.services.length).toBe(content.uk.services.length);
    expect(content.en.steps.length).toBe(content.uk.steps.length);
  });

  it("concern values and FAQ category keys are identical", () => {
    expect(keysOf(content.en.concerns)).toEqual(keysOf(content.uk.concerns));
    expect(keysOf(content.en.faqCats)).toEqual(keysOf(content.uk.faqCats));
  });

  it("every FAQ item belongs to an existing category", () => {
    for (const locale of ["uk", "en"] as const) {
      const cats = keysOf(content[locale].faqCats);
      for (const item of content[locale].faq) {
        expect(cats, item.q).toContain(item.cat);
      }
    }
  });

  it("FAQ has the same number of questions in both locales", () => {
    expect(content.en.faq.length).toBe(content.uk.faq.length);
  });

  it("team has the same number of members in both locales", () => {
    expect(content.en.team.length).toBe(content.uk.team.length);
  });
});

describe("site", () => {
  it("tel link matches the displayed phone number", () => {
    expect(site.phoneHref).toBe("tel:" + site.phone.replace(/[^\d+]/g, ""));
  });
});
