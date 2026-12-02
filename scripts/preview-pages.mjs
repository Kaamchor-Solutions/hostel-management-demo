// Serve the static export the way GitHub Pages does: under /hostel-management-demo/.
// Copies out/ into .pages-preview/hostel-management-demo/ and serves the parent folder.
import { cpSync, existsSync, rmSync } from "node:fs"
import { spawn } from "node:child_process"
import { fileURLToPath } from "node:url"
import path from "node:path"

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const out = path.join(root, "out")
const preview = path.join(root, ".pages-preview")
const port = process.env.PORT ?? "4317"

if (!existsSync(path.join(out, "index.html"))) {
  console.error("out/ is missing. Run `npm run build:pages` first.")
  process.exit(1)
}
rmSync(preview, { recursive: true, force: true })
cpSync(out, path.join(preview, "hostel-management-demo"), { recursive: true })

const serveBin = path.join(root, "node_modules", "serve", "build", "main.js")
const child = spawn(process.execPath, [serveBin, preview, "--listen", port, "--no-clipboard"], { stdio: "inherit" })
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig))
child.on("exit", (code) => process.exit(code ?? 0))
