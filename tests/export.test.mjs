// Checks the static export in out/ (run `npm run build:pages` first).
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"

const BASE = "/hostel-management-demo"
const read = (p) => readFileSync(new URL(`../out/${p}`, import.meta.url), "utf8")

test("home page is exported with the demo notice", () => {
  const html = read("index.html")
  assert.match(html, /<title>HostelOS/)
  assert.match(html, /Demo with invented data\./)
  assert.match(html, /utm_campaign=hostel-management-demo/)
  assert.match(html, /github\.com\/Kaamchor-Solutions\/demos/)
})

test("every hostel has its own page", async () => {
  const { hostels } = await import("./hostel-slugs.mjs")
  for (const { slug, name } of hostels) {
    assert.ok(existsSync(new URL(`../out/hostels/${slug}/index.html`, import.meta.url)), `missing page for ${slug}`)
    assert.ok(read(`hostels/${slug}/index.html`).includes(name), `${slug} page lacks its name`)
  }
})

test("other routes are exported", () => {
  for (const route of ["student", "attendance", "mess", "grievances", "revenue"]) {
    assert.ok(existsSync(new URL(`../out/${route}/index.html`, import.meta.url)), `missing ${route}`)
  }
})

test("assets are built for the GitHub Pages sub-path", () => {
  assert.ok(read("index.html").includes(`${BASE}/_next/static/`), "build with PAGES_BASE_PATH=/hostel-management-demo")
})

test("no third-party images, faces or font downloads", () => {
  for (const page of ["index.html", "student/index.html", "hostels/uptown-pg-sector-9/index.html"]) {
    const html = read(page)
    for (const host of ["pravatar.cc", "unsplash.com", "fonts.googleapis.com", "fonts.gstatic.com"]) {
      assert.ok(!html.includes(host), `${page} references ${host}`)
    }
  }
})
