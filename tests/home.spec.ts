import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("page foundation", () => {
  test("declares English and the page title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle("Paxshift | Digital design & development for airlines");
  });

  test("offers a skip link that leads to the main content", async ({ page }) => {
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toHaveAttribute("href", "#main");
    await skipLink.focus();
    await expect(skipLink).toBeInViewport();
    await expect(page.locator("main#main")).toHaveCount(1);
    const firstFocusable = page.locator("a[href], button, input, [tabindex]").first();
    await expect(firstFocusable).toHaveText("Skip to content");
  });

  test("shows every navigation link without a menu", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [name, href] of [
      ["Services", "#services"],
      ["Experience", "#experience"],
      ["How we work", "#how-we-work"],
    ]) {
      const link = nav.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", href);
    }
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Let's talk" }),
    ).toHaveAttribute("href", "#contact");
  });

  test("never scrolls sideways", async ({ page }) => {
    await expect(page.getByRole("contentinfo")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});
