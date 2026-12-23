import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("hero", () => {
  test("states the offer in a single H1", async ({ page }) => {
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText("Better digital channels for airlines.");
  });

  test("shows audience, offer and main action without scrolling", async ({ page }) => {
    const main = page.getByRole("main");
    for (const element of [
      main.getByRole("heading", { level: 1 }),
      main.getByText("Digital design & development for airlines"),
      main.getByText(
        "We design and build websites and web applications for online sales, passenger self-service and airline operations.",
      ),
      main.getByRole("link", { name: "Let's talk" }),
    ]) {
      await expect(element).toBeInViewport({ ratio: 1 });
    }
  });

  test("links both actions to their sections", async ({ page }) => {
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "Let's talk" })).toHaveAttribute("href", "#contact");
    await expect(main.getByRole("link", { name: "See our services" })).toHaveAttribute(
      "href",
      "#services",
    );
  });

  test("reserves the visual on arrival without third-party imagery", async ({ page }) => {
    await expect(page.locator("[data-hero-visual]")).toBeInViewport({ ratio: 0.2 });
    await expect(page.getByRole("main").locator("img")).toHaveCount(0);
  });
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
