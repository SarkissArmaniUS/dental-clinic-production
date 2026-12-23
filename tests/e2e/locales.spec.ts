import { expect, test } from "@playwright/test";

for (const [path, lang] of [["/fr", "fr"], ["/de", "de"], ["/it", "it"]] as const) {
  test(`renders the ${lang} page at ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).not.toBeEmpty();
  });
}
