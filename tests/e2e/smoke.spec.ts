import { expect, test, type Page } from "@playwright/test";

// The portfolio notice appears after the preloader; close it when it is shown.
async function dismissNotice(page: Page) {
  const dialog = page.getByRole("dialog");
  const appeared = await dialog.waitFor({ state: "visible", timeout: 8000 }).then(() => true, () => false);
  if (appeared) {
    await dialog.getByRole("button").first().click();
    await expect(dialog).toBeHidden();
  }
}

test.describe("English version (/)", () => {
  test("renders the English page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Dentistry");
  });

  test("booking anchor is not hidden under the navbar", async ({ page }) => {
    await page.goto("/");
    await dismissNotice(page);
    await page.getByRole("link", { name: "Book online", exact: true }).click();
    await expect
      .poll(async () => {
        const booking = await page.locator("#booking").boundingBox();
        const header = await page.locator("header").boundingBox();
        return booking && header ? booking.y - (header.y + header.height) : -1;
      })
      .toBeGreaterThanOrEqual(0);
  });
});

test.describe("Ukrainian version (/uk)", () => {
  test("renders the Ukrainian page", async ({ page }) => {
    await page.goto("/uk");
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Стоматологія");
  });

  test("language switch moves between versions", async ({ page }) => {
    await page.goto("/uk");
    await dismissNotice(page);
    await page.getByRole("navigation", { name: "Мова сайту" }).getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test("site notice shows the portfolio disclaimer in English and Ukrainian", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible({ timeout: 8000 });
  await expect(dialog).toContainText("Portfolio demo");
  await expect(dialog).toContainText("Демо-проєкт");
  await dialog.getByRole("button").first().click();
  await expect(dialog).toBeHidden();
});
