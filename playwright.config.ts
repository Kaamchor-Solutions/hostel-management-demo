import { defineConfig, devices } from "@playwright/test"

// Runs against the static export served under /hostel-management-demo/, like GitHub Pages.
// Build it first: npm run build:pages
export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.ts",
  reporter: process.env.CI ? "list" : "line",
  use: { baseURL: "http://127.0.0.1:4317" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "node scripts/preview-pages.mjs",
    url: "http://127.0.0.1:4317/hostel-management-demo/",
    reuseExistingServer: !process.env.CI,
  },
})
