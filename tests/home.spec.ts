import { expect, test } from "@playwright/test";
import { site } from "../src/data/site";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("hero", () => {
  test("states the offer in a single H1", async ({ page }) => {
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText("Better digital channels for air travel.");
  });

  test("shows audience, offer and main action without scrolling", async ({ page }) => {
    const main = page.getByRole("main");
    for (const element of [
      main.getByRole("heading", { level: 1 }),
      main.getByText("Digital design & development for air travel"),
      main.getByText(
        "We design and build websites and web applications for airlines and travel agencies, supporting online sales, customer self-service and everyday operations.",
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

  test("places the eyebrow above the headline", async ({ page }) => {
    const order = await page.getByRole("main").evaluate((main) => {
      const eyebrow = main.querySelector("[data-hero-eyebrow]");
      const heading = main.querySelector("h1");
      return Boolean(
        eyebrow &&
          heading &&
          eyebrow.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
    expect(order).toBe(true);
  });

  test("loads the passenger photograph with priority", async ({ page }) => {
    const image = page
      .getByRole("main")
      .getByRole("img", { name: "A traveler looking toward the departure area in an airport terminal" });
    await expect(image).toHaveAttribute("fetchpriority", "high");
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("shows the aircraft photograph in the hero collage", async ({ page }) => {
    const image = page
      .getByRole("main")
      .getByRole("img", { name: "An aircraft at an airport gate with ground service equipment" });
    await expect(image).toBeVisible();
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("shows a non-interactive illustrative flight search", async ({ page }) => {
    const sample = page.getByRole("main").getByRole("img", {
      name: "Illustrative, non-interactive flight search interface",
    });
    await expect(sample).toBeVisible();
    await expect(sample.locator("a, button, input, select, textarea")).toHaveCount(0);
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
      copy: "Design clearer search, booking and purchase experiences aligned with how your airline or travel agency sells.",
      work: [
        "Flight search and booking flows",
        "Fare and ancillary presentation",
        "Destination and campaign pages",
      ],
    },
    {
      name: "Customer self-service",
      image: "Passenger checking her phone in an airport terminal",
      teams: "For digital channel and customer experience teams",
      copy: "Make it easier for customers to manage their journeys, access information and complete common tasks.",
      work: [
        "Manage-booking journeys",
        "Check-in experiences",
        "Travel information and service updates",
      ],
    },
    {
      name: "Travel operations",
      image: "Customer service agent working on an operations dashboard",
      teams: "For operations and customer service teams",
      copy: "Build web applications that help airline and agency teams work with the right information and simpler workflows.",
      work: [
        "Staff-facing web applications",
        "Operational dashboards",
        "Customer service tools",
      ],
    },
  ];

  test("introduces where Paxshift helps travel businesses", async ({ page }) => {
    const services = page.locator("section#services");
    await expect(services.getByRole("heading", { level: 2 })).toHaveText(
      "Where we help travel businesses",
    );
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

test.describe("capabilities", () => {
  const capabilities = [
    {
      name: "Website design & development",
      copy: "Digital experiences that communicate your offer and support your online channels.",
    },
    {
      name: "Web application design & development",
      copy: "Tools and interfaces shaped around customer journeys, business rules and travel workflows.",
    },
    {
      name: "Digital experience improvement",
      copy: "Identify friction, prioritise opportunities and improve existing digital experiences.",
    },
  ];

  test("introduces the design and development offer", async ({ page }) => {
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Designed for travel. Built for your business.",
      }),
    ).toBeVisible();
  });

  test("presents the three capabilities in order", async ({ page }) => {
    const section = page.locator("section").filter({
      has: page.getByRole("heading", {
        level: 2,
        name: "Designed for travel. Built for your business.",
      }),
    });
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(
      capabilities.map(({ name }) => name),
    );
    for (const capability of capabilities) {
      await expect(section.getByText(capability.copy)).toBeVisible();
    }
  });

  test("shows the team photograph beside the offer", async ({ page }) => {
    const section = page.locator("section").filter({
      has: page.getByRole("heading", {
        level: 2,
        name: "Designed for travel. Built for your business.",
      }),
    });
    const image = section.getByRole("img", {
      name: "Two colleagues reviewing a website on a laptop in an airport terminal",
    });
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("loading", "lazy");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("keeps the capabilities route decorative", async ({ page }) => {
    const route = page.locator("[data-capabilities-route]");
    await expect(route).toHaveAttribute("aria-hidden", "true");
    await expect(route).toHaveCSS("pointer-events", "none");
    await expect(page.locator(".capabilities .route-wide")).toHaveCSS("pointer-events", "none");
  });

  test("contains no links or buttons", async ({ page }) => {
    const section = page.locator("section").filter({
      has: page.getByRole("heading", {
        level: 2,
        name: "Designed for travel. Built for your business.",
      }),
    });
    await expect(section.locator("a, button")).toHaveCount(0);
  });
});

test.describe("experience", () => {
  test("attributes prior airline work to the team", async ({ page }) => {
    const section = page.locator("#experience");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "We understand air travel from the inside.",
    );
    await expect(
      section.getByText(
        "Our team's background in airline software and complex digital products helps us approach each project with an understanding of the industry's workflows and constraints.",
      ),
    ).toBeVisible();
    await expect(
      section.getByText(
        "This experience comes from our team members' previous roles. It does not represent Paxshift client work.",
      ),
    ).toBeVisible();
    await expect(section.getByText(/KIU/i)).toHaveCount(0);
  });

  test("names the team's prior professional domains", async ({ page }) => {
    const section = page.locator("#experience");
    await expect(section.getByText("Airline passenger services")).toBeVisible();
    await expect(section.getByText("Booking, manage booking and check-in.")).toBeVisible();
    await expect(section.getByText("Airline systems & operations")).toBeVisible();
    await expect(section.getByText("Reservation systems and operational tools.")).toBeVisible();
  });

  test("labels the check-in photograph as illustrative", async ({ page }) => {
    const section = page.locator("#experience");
    const image = section.getByRole("img", {
      name: "An airline agent assisting a passenger at a check-in counter",
    });
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute("loading", "lazy");
    await expect(section.getByText("Illustrative image.")).toBeVisible();
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth))
      .toBeGreaterThan(0);
  });
});

test.describe("how we work", () => {
  const steps = [
    {
      name: "Understand the challenge",
      copy: "We start with your commercial goals, the people involved and the systems already in place.",
    },
    {
      name: "Design the solution",
      copy: "We agree on priorities and shape the experience with your team.",
    },
    {
      name: "Build and refine",
      copy: "We develop within the agreed scope and refine with your team's feedback.",
    },
  ];

  test("explains the collaboration model", async ({ page }) => {
    const section = page.locator("#how-we-work");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("Built together.");
    await expect(
      section.getByText(
        "We work alongside your commercial, digital and technology teams to understand the challenge, agree on priorities and design and develop the right solution for your project.",
      ),
    ).toBeVisible();
  });

  test("lists the three steps in order", async ({ page }) => {
    const section = page.locator("#how-we-work");
    await expect(section.getByRole("list")).toHaveJSProperty("tagName", "OL");
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(steps.map(({ name }) => name));
    for (const step of steps) {
      await expect(section.getByText(step.copy)).toBeVisible();
    }
  });
});

test.describe("contact", () => {
  test("invites a conversation without a form", async ({ page }) => {
    const section = page.locator("#contact");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "Let's talk about your next digital project.",
    );
    await expect(
      section.getByText("Tell us what you're working on. Let's explore how Paxshift can help."),
    ).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);
  });

  test("shows only the configured contact destinations", async ({ page }) => {
    const section = page.locator("#contact");
    if (site.contact.email) {
      await expect(section.getByText(site.contact.email)).toBeVisible();
      await expect(section.getByRole("link", { name: site.contact.email })).toHaveAttribute(
        "href",
        `mailto:${site.contact.email}`,
      );
    } else {
      await expect(section.locator('a[href^="mailto:"]')).toHaveCount(0);
    }

    if (site.contact.linkedin) {
      await expect(section.getByRole("link", { name: "Connect on LinkedIn" })).toHaveAttribute(
        "href",
        site.contact.linkedin,
      );
    } else {
      await expect(section.locator('a[href*="linkedin.com"]')).toHaveCount(0);
    }

    if (site.contact.email) {
      await expect(section.getByRole("link", { name: "Email us" })).toHaveAttribute(
        "href",
        `mailto:${site.contact.email}`,
      );
    } else {
      await expect(section.getByRole("link", { name: "Email us" })).toHaveCount(0);
    }

    if (!site.contact.linkedin) {
      await expect(section.getByRole("link", { name: "Connect on LinkedIn" })).toHaveCount(0);
    }
  });

  test("places Experience before How we work and Contact last", async ({ page }) => {
    const order = await page.locator("main section[id]").evaluateAll((sections) =>
      sections.map((section) => section.id),
    );
    expect(order).toEqual(["services", "experience", "how-we-work", "contact"]);
  });
});

test.describe("page foundation", () => {
  test("declares English and the page title", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle("Paxshift | Digital design & development for air travel");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "Paxshift designs and builds websites and web applications for airlines and travel agencies, supporting online sales, customer self-service and everyday operations.",
    );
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

  test("points every in-page link at an existing target", async ({ page }) => {
    const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href"))
        .filter((href): href is string => Boolean(href && href !== "#"))
        .filter((href) => !document.querySelector(href)),
    );
    expect(missing).toEqual([]);
  });

  test("never scrolls sideways", async ({ page }) => {
    await expect(page.getByRole("contentinfo")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});

test("@release publishes at least one contact destination", () => {
  expect(Boolean(site.contact.email || site.contact.linkedin)).toBe(true);
});
