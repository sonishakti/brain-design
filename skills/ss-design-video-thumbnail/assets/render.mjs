// Renders the cover to 1920 x 1080 (PNG, or JPEG for a .jpg name).
//   node render.mjs <out.png|out.jpg> "<query>" [--preset brand.json] [--preset product.json]
// The query fills the template: release=v2&items=1–8&list=A|B|C&date=…&shots=a.png,b.png
// A preset is a JSON object of the same keys (colours, fonts, eyebrow, where). Presets merge in
// order (organisation, then product) and the query wins. Screenshot paths are read from the folder you run this in.
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { chromium } from "./browser.mjs"

const args = process.argv.slice(2)
const preset = {}
for (let at = args.indexOf("--preset"); at >= 0; at = args.indexOf("--preset")) {
  Object.assign(preset, JSON.parse(readFileSync(args.splice(at, 2)[1], "utf8")))
}
delete preset.$comment
const [out = "thumbnail.png", query = ""] = args

const params = new URLSearchParams(Object.entries(preset).map(([k, v]) => [k, Array.isArray(v) ? v.join(k === "list" ? "|" : ",") : String(v)]))
for (const [key, value] of new URLSearchParams(query)) params.set(key, value)
if (params.get("shots")) {
  params.set("shots", params.get("shots").split(",").map((s) => /^(https?|file|data):/.test(s.trim()) ? s.trim() : pathToFileURL(resolve(s.trim())).href).join(","))
}

const page_url = pathToFileURL(fileURLToPath(new URL("./thumbnail.html", import.meta.url)))
page_url.search = params.toString()

const browser = await chromium().launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 })
await page.goto(page_url.href, { waitUntil: "networkidle" })
await page.evaluate(() => window.thumbnailReady)
await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())))
await page.waitForTimeout(150)
const jpeg = /\.jpe?g$/i.test(out)
await page.screenshot({ path: out, type: jpeg ? "jpeg" : "png", ...(jpeg ? { quality: 90 } : {}) })
await browser.close()
console.log("rendered", out)
