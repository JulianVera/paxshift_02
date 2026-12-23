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

  test("loads the hero photograph with priority", async ({ page }) => {
    const image = page
      .getByRole("main")
      .getByRole("img", { name: "Airline staff member using a tablet in an airport terminal" });
    await expect(image).toHaveAttribute("fetchpriority", "high");
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("shows an illustrative digital interface beside the photograph", async ({ page }) => {
    const image = page
      .getByRole("main")
      .getByRole("img", { name: "Laptop showing an illustrative flight search interface" });
    await expect(image).toBeVisible();
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("shows the brand tagline", async ({ page }) => {
    await expect(page.getByRole("main").getByText("Making travel feel effortless.")).toBeVisible();
  });

  test("keeps the coral route decorative", async ({ page }) => {
    const route = page.locator("[data-route-line]");
    await expect(route).toHaveAttribute("aria-hidden", "true");
    await expect(route).toHaveCSS("pointer-events", "none");
  });
});

test.describe("business areas", () => {
  const areas = [
    {
      name: "Online sales & booking",
      image: "Traveller searching for flights on a laptop",
      teams: "For commercial and e-commerce teams",
      copy: "Design clearer search, booking and purchase experiences aligned with your airline's commercial needs.",
      work: [
        "Flight search and booking flows",
        "Fare and ancillary presentation",
        "Destination and campaign pages",
      ],
    },
    {
      name: "Passenger self-service",
      image: "Passenger checking her phone in an airport terminal",
      teams: "For digital channel and customer experience teams",
      copy: "Make it easier for passengers to manage their journeys, access information and complete common tasks.",
      work: [
        "Manage-booking journeys",
        "Check-in experiences",
        "Travel information and service updates",
      ],
    },
    {
      name: "Airline operations",
      image: "Customer service agent working on an operations dashboard",
      teams: "For operations and customer service teams",
      copy: "Build web applications that help airline teams work with the right information and simpler workflows.",
      work: [
        "Staff-facing web applications",
        "Operational dashboards",
        "Customer service tools",
      ],
    },
  ];

  test("introduces where Paxshift helps airlines", async ({ page }) => {
    const services = page.locator("section#services");
    await expect(services.getByRole("heading", { level: 2 })).toHaveText("Where we help airlines");
    await expect(
      services.getByText(
        "We design and build websites and web applications for the teams that sell, serve and operate.",
      ),
    ).toBeVisible();
  });

  test("presents the three areas in the brief's order", async ({ page }) => {
    await expect(
      page.locator("section#services").getByRole("heading", { level: 3 }),
    ).toHaveText(areas.map(({ name }) => name));
  });

  for (const area of areas) {
    test(`explains ${area.name} for its teams`, async ({ page }) => {
      const article = page
        .locator("section#services article")
        .filter({ has: page.getByRole("heading", { level: 3, name: area.name }) });
      await expect(article.getByText(area.teams)).toBeVisible();
      await expect(article.getByText(area.copy)).toBeVisible();
      await expect(article.getByRole("listitem")).toHaveText(area.work);
      await expect(article.getByRole("img", { name: area.image })).toHaveAttribute(
        "loading",
        "lazy",
      );
    });
  }

  test("contains no links or buttons", async ({ page }) => {
    const services = page.locator("section#services");
    await expect(services).toBeAttached();
    await expect(services.locator("a, button")).toHaveCount(0);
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
