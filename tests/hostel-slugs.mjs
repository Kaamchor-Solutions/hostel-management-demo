// Reads hostel slugs and names from data/index.ts without a TypeScript loader.
import { readFileSync } from "node:fs"

const source = readFileSync(new URL("../data/index.ts", import.meta.url), "utf8")
const block = source.slice(source.indexOf("export const hostels"), source.indexOf("export const students"))
const slugs = [...block.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1])
const names = [...block.matchAll(/\bname: "([^"]+)"/g)].map((m) => m[1])

export const hostels = slugs.map((slug, i) => ({ slug, name: names[i] }))
if (hostels.length === 0) throw new Error("no hostels found in data/index.ts")
