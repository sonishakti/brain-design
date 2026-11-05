#!/usr/bin/env node
// design-drift dispatcher for Claude Code user-level hooks (install-claude-hooks.sh adds it).
// Brand-agnostic: it finds the repository an event touches and hands the event, unchanged, to that
// repository's own drift hook. A repository without the kit is left alone. Never blocks on its own
// errors: any failure here exits 0.
import { execFileSync, spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import { dirname, isAbsolute, join, resolve } from "node:path"

// Where a repository may keep its kit (the first that exists wins).
const KIT_PATHS = ["docs/design/ds/tools/drift/hook.mjs", "tools/drift/hook.mjs", ".design-drift/hook.mjs"]

function main() {
  const mode = process.argv[2]
  const raw = readFileSync(0, "utf8")
  const event = JSON.parse(raw)
  const input = event.tool_input ?? {}
  const base = event.cwd ?? process.cwd()
  const unquote = (m) => (m ? (m[2] ?? m[3] ?? m[4]) : undefined)
  let dir
  if (mode === "post") {
    const file = input.file_path ?? input.notebook_path
    if (!file) return 0
    dir = dirname(isAbsolute(file) ? file : resolve(base, file))
  } else if (mode === "pre") {
    const command = input.command ?? ""
    if (!/\bgit\b[^;&|\n]*\bpush\b/.test(command)) return 0
    const viaC = unquote(command.match(/\bgit\s+-C\s+("([^"]+)"|'([^']+)'|(\S+))/))
    const viaCd = unquote(command.match(/(?:^|[;&|]\s*)cd\s+("([^"]+)"|'([^']+)'|(\S+))/))
    dir = resolve(base, viaC ?? viaCd ?? ".")
  } else return 0
  while (dir && dir !== dirname(dir) && !existsSync(dir)) dir = dirname(dir)
  const root = execFileSync("git", ["-C", dir, "rev-parse", "--show-toplevel"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim()
  const hook = KIT_PATHS.map((p) => join(root, p)).find((p) => existsSync(p))
  if (!hook) return 0
  const run = spawnSync(process.execPath, [hook, mode], { input: raw, stdio: ["pipe", "inherit", "inherit"], cwd: root })
  return run.status ?? 0
}

try {
  process.exitCode = main()
} catch {
  process.exitCode = 0
}
