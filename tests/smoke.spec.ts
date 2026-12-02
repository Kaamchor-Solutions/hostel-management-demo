import { test, expect, type Page } from "@playwright/test"

const BASE = "/hostel-management-demo"

// Fail on any request that leaves the local preview server or comes back with an error.
function watchRequests(page: Page) {
  const problems: string[] = []
  page.on("request", (req) => {
    const url = new URL(req.url())
    if (!["127.0.0.1", "localhost"].includes(url.hostname) && !url.protocol.startsWith("data")) problems.push(`external: ${req.url()}`)
  })
  page.on("response", (res) => {
    if (res.status() >= 400) problems.push(`${res.status()}: ${res.url()}`)
  })
  return problems
}

test.beforeEach(async ({ page }) => {
  // Skip the first-visit guide overlay so it does not cover the page.
  await page.addInitScript(() => localStorage.setItem("hostelos_guide_seen_v2", "1"))
})

test("home page loads under the Pages sub-path", async ({ page }) => {
  const problems = watchRequests(page)
  await page.goto(`${BASE}/`)
  await expect(page).toHaveTitle(/HostelOS/)
  await expect(page.getByRole("link", { name: /Demo with invented data/ })).toBeVisible()
  await expect(page.getByRole("link", { name: "More demos" })).toBeVisible()
  await page.waitForLoadState("networkidle")
  expect(problems).toEqual([])
})

test("a hostel page loads and links back", async ({ page }) => {
  const problems = watchRequests(page)
  await page.goto(`${BASE}/hostels/uptown-pg-sector-9/`)
  await expect(page.getByRole("heading", { level: 1, name: "Uptown PG — Sector 9" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Student Reviews" })).toBeVisible()
  await page.getByRole("link", { name: "Back to dashboard" }).click()
  await expect(page).toHaveURL(new RegExp(`${BASE}/$`))
  await page.waitForLoadState("networkidle")
  expect(problems).toEqual([])
})

test("student view loads with an initials avatar", async ({ page }) => {
  const problems = watchRequests(page)
  await page.goto(`${BASE}/student/`)
  await expect(page.getByRole("img", { name: "Aarav Sharma avatar" })).toHaveText("AS")
  await page.waitForLoadState("networkidle")
  expect(problems).toEqual([])
})
