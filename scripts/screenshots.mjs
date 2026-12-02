// Captures README screenshots from a running preview (npm run preview, port 4317).
import { chromium } from "@playwright/test"

const base = process.env.PREVIEW_URL ?? "http://127.0.0.1:4317/hostel-management-demo"
const shots = [
  ["dashboard", "/"],
  ["hostel-page", "/hostels/uptown-pg-sector-9/"],
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.addInitScript(() => localStorage.setItem("hostelos_guide_seen_v2", "1"))
for (const [name, path] of shots) {
  await page.goto(`${base}${path}`, { waitUntil: "networkidle" })
  await page.waitForTimeout(800)
  await page.screenshot({ path: `docs/media/${name}.png` })
}
await browser.close()
