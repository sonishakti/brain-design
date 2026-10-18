#!/usr/bin/env node
// Look gate: runs the product's guard tests (the surfaces and design-gates
// tests, and any *guard*.test file) with the product's own vitest.
// It also checks contrast (R50): every control-boundary token (--input, --ring, any
// --*-control-border and --scrollbar-thumb) against --background, --card and --popover,
// in light and dark, at 3:1, in the stylesheets this sprint changed inside the allowed
// scope (R159); `--all` checks every stylesheet. Out-of-scope pairs are listed, never failed.
// Usage: node look.mjs <project root> [--json] [--all]
// Prints one summary line ("look · 42 guards pass" or "look · 2 of 42 guards fail").
// Exits 1 when a guard or an in-scope contrast pair fails. Writes nothing in the project.

import { existsSync, readdirSync, readFileSync, statSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { execSync } from 'node:child_process'
import { tokenContrast, NON_TEXT_MIN } from './checks.mjs'

const args = process.argv.slice(2)
const asJson = args.includes('--json')
const root = resolve(args.find(a => !a.startsWith('--')) ?? '.')

const GUARD = /^(surfaces|design-gates)\.test\.tsx?$|guard.*\.test\.tsx?$/
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage', '.worktrees', '.claude'])

const say = (summary, extra = {}) => {
  console.log(asJson ? JSON.stringify({ summary, ...extra }) : summary)
}

const guards = []
const sheets = []
const walk = dir => {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue
    const path = join(dir, name)
    const stat = statSync(path)
    if (stat.isDirectory()) walk(path)
    else if (GUARD.test(name)) guards.push(relative(root, path))
    else if (name.endsWith('.css')) sheets.push(relative(root, path))
  }
}
const src = join(root, 'src')
if (!existsSync(src)) {
  say('look · no src folder')
  process.exit(2)
}
walk(src)

// Contrast (R50), kept to the sheets this sprint changed inside the allowed scope (R159).
const inScope = (() => {
  if (args.includes('--all')) return () => true
  let changed
  try {
    const git = cmd => execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n').filter(Boolean)
    const top = git('git rev-parse --show-toplevel')[0]
    const prefix = relative(top, root)
    changed = new Set([...git('git diff --name-only HEAD'), ...git('git ls-files --others --exclude-standard')].map(p => relative(prefix, p)))
  } catch {
    return () => true
  }
  const allowFile = join(root, '.design-ops', 'scope-allow.txt')
  const allow = existsSync(allowFile)
    ? readFileSync(allowFile, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    : null
  return rel =>
    changed.has(rel) && (!allow || allow.some(p => (p.endsWith('*') ? rel.startsWith(p.slice(0, -1)) : rel === p || rel.startsWith(p.replace(/\/?$/, '/')))))
})()
const pairs = sheets.flatMap(sheet => tokenContrast(readFileSync(join(root, sheet), 'utf8')).map(row => ({ ...row, sheet, inScope: inScope(sheet) })))
const low = pairs.filter(p => !p.pass && p.inScope)
const outOfScope = pairs.filter(p => !p.pass && !p.inScope)
const contrastFailures = low.map(p => `${p.sheet}  ${p.edge} on ${p.surface} is ${p.ratio}:1 in ${p.theme}, under ${NON_TEXT_MIN}:1 (R50)`)
const contrastNote = low.length === 0 ? '' : ` · ${low.length} contrast under ${NON_TEXT_MIN}:1`

if (guards.length === 0) {
  const summary = low.length === 0 ? 'look · no guard tests' : `look · ${low.length} contrast pairs failed`
  if (asJson) say(summary, { failures: contrastFailures, contrast: pairs, outOfScope })
  else {
    for (const f of contrastFailures) console.log(`FAIL  ${f}`)
    say(summary)
  }
  process.exit(low.length > 0 ? 1 : 0)
}

const vitest = join(root, 'node_modules', '.bin', 'vitest')
if (!existsSync(vitest)) {
  say('look · vitest not installed')
  process.exit(2)
}

const out = join(tmpdir(), `design-desk-look-${process.pid}.json`)
const run = spawnSync(vitest, ['run', ...guards, '--reporter=json', `--outputFile=${out}`], {
  cwd: root,
  encoding: 'utf8',
  timeout: 9 * 60 * 1000,
})
if (!existsSync(out)) {
  say('look · guards did not run', { error: (run.stderr || run.stdout || '').slice(-2000) })
  process.exit(2)
}
const report = JSON.parse(readFileSync(out, 'utf8'))
rmSync(out, { force: true })

const total = report.numTotalTests ?? 0
const failed = (report.numFailedTests ?? 0)
const passed = report.numPassedTests ?? total - failed
const failures = (report.testResults ?? []).flatMap(file =>
  (file.assertionResults ?? [])
    .filter(t => t.status === 'failed')
    .map(t => `${relative(root, file.name)}  ${t.fullName ?? t.title}`),
).concat(contrastFailures)
const summary = (failed === 0 ? `look · ${passed} guards pass` : `look · ${failed} of ${total} guards fail`) + contrastNote

if (asJson) {
  say(summary, { total, passed, failed, failures, guards, contrast: pairs, outOfScope })
} else {
  for (const f of failures) console.log(`FAIL  ${f}`)
  say(summary)
}
process.exit(failed > 0 || low.length > 0 ? 1 : 0)
