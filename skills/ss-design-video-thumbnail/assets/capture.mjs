// Captures clean product screenshots for the stack, from a list of shots.
//   node capture.mjs shots.json [out-dir]
// Each shot opens a page, runs its steps, then saves one PNG (see shots.example.json):
//   steps: {"click": "<selector>"} | {"press": "<key>"} | {"type": "<text>"} | {"wait": <ms>}
//   frame: {"element": "<selector>"} | {"clip": {x, y, width, height}} | {"clip": {...}, "from": "<selector>"}
//          ("from" makes x and y relative to that element's box; negative width or height trims from its far edge)
// Selectors are Playwright's: role=button[name="Save"], text=Save, css, and [include-hidden] for elements under a modal.
import { mkdirSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { chromium } from "./browser.mjs"

const file = resolve(process.argv[2] ?? "shots.json")
const config = JSON.parse(readFileSync(file, "utf8"))
const out = resolve(process.argv[3] ?? config.out ?? join(dirname(file), "shots"))
mkdirSync(out, { recursive: true })

const [width, height] = config.viewport ?? [1440, 900]
const browser = await chromium().launch()
const page = await browser.newPage({
  viewport: { width, height },
  deviceScaleFactor: config.scale ?? 2,
  colorScheme: config.colorScheme ?? "light",
})

for (const shot of config.shots) {
  const url = /^https?:/.test(shot.url) ? shot.url : `${config.base ?? ""}${shot.url}`
  await page.goto(url, { waitUntil: "networkidle" })
  await page.waitForTimeout(shot.settle ?? config.settle ?? 2000)
  for (const step of shot.steps ?? []) {
    if (step.click) await page.locator(step.click).first().click()
    if (step.press) await page.keyboard.press(step.press)
    if (step.type) await page.keyboard.type(step.type)
    await page.waitForTimeout(step.wait ?? 600)
  }
  const path = join(out, `${shot.name}.png`)
  if (shot.element) {
    await page.locator(shot.element).last().screenshot({ path })
  } else if (shot.clip) {
    let clip = { x: 0, y: 0, width, height, ...shot.clip }
    if (shot.from) {
      const box = await page.locator(shot.from).last().boundingBox()
      clip = {
        x: box.x + (shot.clip.x ?? 0),
        y: box.y + (shot.clip.y ?? 0),
        width: shot.clip.width > 0 ? shot.clip.width : box.width - (shot.clip.x ?? 0) + (shot.clip.width ?? 0),
        height: shot.clip.height > 0 ? shot.clip.height : box.height - (shot.clip.y ?? 0) + (shot.clip.height ?? 0),
      }
    }
    await page.screenshot({ path, clip })
  } else {
    await page.screenshot({ path })
  }
  console.log("captured", path)
}
await browser.close()
