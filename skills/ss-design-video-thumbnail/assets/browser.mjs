// Finds a Playwright install: the project's own, then a global one, then the
// screenplay voice tools' copy. Install one with: npm i -D playwright-core && npx playwright install chromium
import { createRequire } from "node:module"
import { existsSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

const places = [
  join(process.cwd(), "node_modules/"),
  join(homedir(), ".local/share/screenplay-tts/node_modules/"),
]

export function chromium() {
  for (const place of places) {
    if (!existsSync(place)) continue
    const require = createRequire(place)
    for (const name of ["playwright-core", "playwright"]) {
      try { return require(name).chromium } catch {}
    }
  }
  console.error("No Playwright found. Run: npm i -D playwright-core && npx playwright install chromium")
  process.exit(1)
}
