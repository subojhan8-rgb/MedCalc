import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  expect: { timeout: 8000 },
  timeout: 120000,
  fullyParallel: true,
  workers: 2,
  reporter: process.env.CI ? "github" : "list",
  use: {
    actionTimeout: 8500,
    baseURL: "http://localhost:4174/",
    launchOptions:
      !process.env.CI && existsSync("/usr/bin/chromium")
        ? { executablePath: "/usr/bin/chromium" }
        : process.env.CI
          ? { channel: "chrome" }
          : {},
  },
  webServer: {
    command: "npm run preview -- --port 4174 --strictPort --bypass-lock",
    url: "http://localhost:4174",
    reuseExistingServer: false,
  },
});
