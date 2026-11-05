#!/usr/bin/env node
// Claude Code hook for the drift kit (design-drift 0.1.0; upstream design-brain kits/drift/hook.mjs,
// copy it unchanged). The design-brain dispatcher
// (kits/drift/claude-hook.mjs, installed at user level) runs it with the hook event on stdin:
//   post  after Edit, Write or MultiEdit on a file in scope: findings the baseline lacks go to
//         Claude on stderr with exit 2. The edit stands; Claude fixes it or marks it drift-ok.
//   pre   before a Bash `git push ... <config.push.branch>`: ratchets the commit being pushed. New
//         findings at config.push.failOn block the push (exit 2); new warnings only inform.
// Any internal error exits 0: the hook must never stop work because the tool itself broke.
import { appendFileSync, readFileSync } from "node:fs"
import { dirname, isAbsolute, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { tmpdir } from "node:os"
import { formatFinding, lint, loadConfig, ratchet, readBaseline } from "./drift.mjs"

const SEVERITY = { error: 3, warn: 2, info: 1 }
const HERE = dirname(fileURLToPath(import.meta.url))
const mode = process.argv[2]

function onFile(config, event) {
  const input = event.tool_input ?? {}
  const file = input.file_path ?? input.notebook_path
  if (!file) return 0
  const abs = isAbsolute(file) ? file : resolve(event.cwd ?? process.cwd(), file)
  const rel = relative(config.root, abs)
  if (rel.startsWith("..")) return 0
  const result = lint(config, { files: [rel] })
  if (!result.files) return 0 // out of scope
  const baseline = readBaseline(config)
  const { fresh } = ratchet(result, { files: { [rel]: baseline?.files?.[rel] ?? {} } })
  const shown = fresh.filter((f) => SEVERITY[f.severity] >= SEVERITY.warn)
  if (!shown.length) return 0
  const tool = relative(config.root, join(HERE, "drift.mjs"))
  const lines = [
    `design drift: ${shown.length} new in ${rel}${config.rulesDoc ? ` (rules: ${config.rulesDoc})` : ""}`,
    ...shown.slice(0, 12).map((f) => formatFinding(config, f)),
    shown.length > 12 ? `  ... and ${shown.length - 12} more: node ${tool} --files ${rel}` : "",
    "Fix each one, or keep it on purpose with a comment on its line: // drift-ok: <reason>",
  ].filter(Boolean)
  process.stderr.write(lines.join("\n") + "\n")
  return 2
}

function onPush(config, event) {
  const command = event.tool_input?.command ?? ""
  const branch = config.push?.branch
  if (!branch) return 0
  const push = command.match(/\bgit\b[^;&|\n]*?\bpush\b([^;&|\n]*)/)
  if (!push || !push[1].includes(branch)) return 0
  const spec = push[1].match(new RegExp(`\\+?(\\S+):(?:refs/heads/)?${branch.replace(/[/.]/g, "\\$&")}(?![\\w/-])`))
  const ref = spec ? spec[1] : "HEAD"
  const result = lint(config, { ref })
  const { fresh } = ratchet(result, readBaseline(config, { ref }))
  const failOn = config.push?.failOn ?? "error"
  const failing = fresh.filter((f) => SEVERITY[f.severity] >= (SEVERITY[failOn] ?? 99))
  const tool = relative(config.root, join(HERE, "drift.mjs"))
  if (failing.length) {
    const lines = [
      `design drift: push to ${branch} stopped. ${failing.length} new ${failOn}-level finding${failing.length === 1 ? "" : "s"} in ${ref} that the baseline does not hold:`,
      ...failing.slice(0, 15).map((f) => formatFinding(config, f)),
      failing.length > 15 ? `  ... and ${failing.length - 15} more: node ${tool} --ref ${ref} --ratchet` : "",
      "Fix them and commit, or keep one on purpose with // drift-ok: <reason> on its line.",
      `If the owner asked for it, accept it into the baseline in the same commit: node ${tool} --write-baseline`,
    ].filter(Boolean)
    process.stderr.write(lines.join("\n") + "\n")
    return 2
  }
  if (fresh.length) {
    const context = `design drift: this push adds ${fresh.length} warning${fresh.length === 1 ? "" : "s"} the baseline does not hold (not blocking): ${fresh
      .slice(0, 8)
      .map((f) => `${f.file}:${f.line} ${f.rule} ${f.match}`)
      .join("; ")}`
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext: context } }) + "\n")
  }
  return 0
}

try {
  const event = JSON.parse(readFileSync(0, "utf8") || "{}")
  const config = loadConfig()
  process.exitCode = mode === "pre" ? onPush(config, event) : mode === "post" ? onFile(config, event) : 0
} catch (error) {
  try {
    appendFileSync(join(tmpdir(), "design-drift-hook.log"), `${new Date().toISOString()} ${mode} ${error.stack}\n`)
  } catch {}
  process.exitCode = 0
}
