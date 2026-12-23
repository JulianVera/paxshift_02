import { defineConfig, devices } from "@playwright/test";

const chromium = (width: number, height: number) => ({
  ...devices["Desktop Chrome"],
  viewport: { width, height },
});

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:4399" },
  projects: [
    { name: "chromium-360", use: chromium(360, 800) },
    { name: "chromium-390", use: chromium(390, 844) },
    { name: "chromium-768", use: chromium(768, 1024) },
    { name: "chromium-1440", use: chromium(1440, 900) },
    {
      name: "webkit-390",
      use: { ...devices["Desktop Safari"], viewport: { width: 390, height: 844 } },
    },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4399",
    url: "http://localhost:4399",
    reuseExistingServer: false,
  },
});
