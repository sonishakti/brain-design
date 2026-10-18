#!/usr/bin/env node
// Pages gate: the editorial canon's fold budget over an HTML artifact.
// Usage: node pages.mjs <page.html> [--json]
// Prints the fold table, then one summary line ("pages · clean" or
// "pages · 2 folds over budget"). Exits 1 when any fold is over.

import { existsSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const args = process.argv.slice(2)
const asJson = args.includes('--json')
const page = args.find(a => !a.startsWith('--'))
const script = join(homedir(), '.claude', 'skills', 'ss-design-editorial-designer', 'scripts', 'fold_budget.py')

const say = (summary, extra = {}) => console.log(asJson ? JSON.stringify({ summary, ...extra }) : summary)

if (page === undefined || !existsSync(resolve(page))) {
  say('pages · no page given')
  process.exit(2)
}
if (!existsSync(script)) {
  say('pages · fold budget script missing')
  process.exit(2)
}
const run = spawnSync('python3', [script, resolve(page)], { encoding: 'utf8' })
const rows = (run.stdout ?? '').trim().split('\n').filter(Boolean)
const over = rows.filter(r => /\bover\b|✗|FAIL/i.test(r)).length
const summary = run.status === 0 ? 'pages · clean' : `pages · ${over || 'some'} folds over budget`
if (!asJson) for (const r of rows) console.log(r)
say(summary, { rows })
process.exit(run.status === 0 ? 0 : 1)
