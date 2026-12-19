import { defineConfig, devices } from "@playwright/test";

const port = 4329;
// PW_EXE points at an installed Chromium when the bundled browsers are not available.
const launchOptions = process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {};

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: `http://localhost:${port}`, trace: "retain-on-failure" },
  webServer: { command: `npm run preview -- --port ${port} --ignore-lock`, url: `http://localhost:${port}/`, reuseExistingServer: false },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], launchOptions } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
