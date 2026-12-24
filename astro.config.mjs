import { defineConfig, fontProviders } from "astro/config";

const githubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  site: "https://julianvera.github.io",
  base: githubPages ? "/paxshift_02" : "/",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Schibsted Grotesk",
      cssVariable: "--font-schibsted",
      weights: ["400 900"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
    },
  ],
  vite: {
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
});
