import { expect, test, type Page } from "@playwright/test";

// Модалка «Сайт ще допрацьовується» з'являється після заставки; закриваємо її, якщо вона є
async function dismissNotice(page: Page) {
  const dialog = page.getByRole("dialog");
  // waitFor ждёт появления (isVisible этого не делает); если модалки не будет — просто идём дальше
  const appeared = await dialog.waitFor({ state: "visible", timeout: 8000 }).then(() => true, () => false);
  if (appeared) {
    await dialog.getByRole("button").first().click();
    await expect(dialog).toBeHidden();
  }
}

test.describe("Ukrainian version (/)", () => {
  test("renders the Ukrainian page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Стоматологія");
  });

  test("booking form has no date field", async ({ page }) => {
    await page.goto("/");
    await dismissNotice(page);
    await expect(page.locator("#booking")).toBeVisible();
    await expect(page.locator("#booking")).not.toContainText("Бажана дата");
  });

  test("concern menu shows the phone example placeholder", async ({ page }) => {
    await page.goto("/");
    await dismissNotice(page);
    await expect(page.getByPlaceholder("+38", { exact: true })).toBeVisible();
  });

  test("booking anchor is not hidden under the navbar", async ({ page }) => {
    await page.goto("/");
    await dismissNotice(page);
    await page.getByRole("link", { name: "Записатися онлайн", exact: true }).click();
    await expect
      .poll(async () => {
        const booking = await page.locator("#booking").boundingBox();
        const header = await page.locator("header").boundingBox();
        return booking && header ? booking.y - (header.y + header.height) : -1;
      })
      .toBeGreaterThanOrEqual(0);
  });
});

test.describe("English version (/en)", () => {
  test("renders the English page", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Dentistry");
  });

  test("language switch moves between versions", async ({ page }) => {
    await page.goto("/");
    await dismissNotice(page);
    await page.getByRole("navigation", { name: "Мова сайту" }).getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test("site notice appears and closes", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible({ timeout: 8000 });
  await dialog.getByRole("button").first().click();
  await expect(dialog).toBeHidden();
});
