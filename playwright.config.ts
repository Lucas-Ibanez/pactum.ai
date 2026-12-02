import { defineConfig, devices } from "@playwright/test";

const porta = Number(process.env.PLAYWRIGHT_PORT ?? 4173);
const baseURL = `http://127.0.0.1:${porta}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    {
      name: "tablet",
      use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 } },
    },
    {
      name: "notebook",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile-reduzido",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        reducedMotion: "reduce",
      },
    },
  ],
  webServer: {
    command: `npm run preview -- --port ${porta}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
