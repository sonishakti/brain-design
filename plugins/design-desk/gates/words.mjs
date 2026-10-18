#!/usr/bin/env node
// Words gate: a copy lint over the JSX text and string props of a product folder.
// Usage: node words.mjs <folder> [--json]
// Prints each hit as file:line, then one summary line ("words · clean" or
// "words · 2 found"). Exits 1 when any hard hit is found.
// The rules live in checks.mjs: dashes, arrows, "default", meta openers, narrating copy,
// title case, and the one-line limit on a confirm body and a tooltip (R66, R127).

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { dirname, join, relative, resolve } from 'node:path'
import { copyReasons, roleOfTag } from './checks.mjs'

const args = process.argv.slice(2)
const asJson = args.includes('--json')
const folder = resolve(args.find(a => !a.startsWith('--')) ?? '.')

const COPY_PROPS = new Set(['title', 'label', 'placeholder', 'aria-label', 'description', 'toast'])
const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with'])
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage', '__tests__', '__mocks__'])
const isTestFile = name => /\.(test|spec)\.[jt]sx?$/.test(name) || /\.stories\.[jt]sx?$/.test(name)

const files = []
const walk = dir => {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name) || name.startsWith('.')) continue
    const path = join(dir, name)
    const stat = statSync(path)
    if (stat.isDirectory()) walk(path)
    else if (/\.(tsx|jsx)$/.test(name) && !isTestFile(name)) files.push(path)
  }
}
if (!existsSync(folder)) {
  console.log(`words · no folder at ${folder}`)
  process.exit(2)
}
statSync(folder).isDirectory() ? walk(folder) : files.push(folder)

// Scope (R159): lint only files changed in this sprint inside the project's allowed
// scope. `--all` lints everything. Outside a git repo, the walk stands as it is.
const inScope = (() => {
  if (args.includes('--all')) return null
  let root
  try {
    root = execSync('git rev-parse --show-toplevel', { cwd: statSync(folder).isDirectory() ? folder : dirname(folder), stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return null
  }
  const git = cmd => execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().split('\n').filter(Boolean)
  const changed = new Set([
    ...git('git diff --name-only HEAD'),
    ...git('git ls-files --others --exclude-standard'),
  ])
  const allowFile = join(root, '.design-ops', 'scope-allow.txt')
  const allow = existsSync(allowFile)
    ? readFileSync(allowFile, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    : null
  return file => {
    const rel = relative(root, file)
    if (!changed.has(rel)) return false
    // Each allow line is a path or a glob ending in "*" ("src/app/*", "src/routes/app.*").
    return !allow || allow.some(p => (p.endsWith('*') ? rel.startsWith(p.slice(0, -1)) : rel === p || rel.startsWith(p.replace(/\/?$/, '/'))))
  }
})()
if (inScope) files.splice(0, files.length, ...files.filter(inScope))

/** The product's own TypeScript, found by walking up from the folder. */
const findTypescript = () => {
  let dir = folder
  for (;;) {
    if (existsSync(join(dir, 'node_modules', 'typescript', 'package.json'))) {
      return createRequire(join(dir, 'package.json'))('typescript')
    }
    const up = dirname(dir)
    if (up === dir) return null
    dir = up
  }
}
const ts = findTypescript()

const hits = []
const check = (file, line, text, kind, role) => {
  const value = text.replace(/\s+/g, ' ').trim()
  const at = { file: relative(process.cwd(), file), line, text: value, kind }
  for (const { level, reason } of copyReasons(text, kind, role, SMALL_WORDS)) hits.push({ ...at, level, reason })
}

/** The one-line role a JSX node's text takes from its nearest enclosing element (R66, R127). */
const roleOf = (node, sf) => {
  for (let up = node.parent; up; up = up.parent) {
    if (ts.isJsxElement(up)) return roleOfTag(up.openingElement.tagName.getText(sf))
  }
  return undefined
}

const scanWithTypescript = (file, source) => {
  const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.JSX
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind)
  const lineOf = node => sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1
  const stringOf = node =>
    node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined
  const visit = node => {
    if (ts.isJsxText(node)) {
      check(file, lineOf(node), node.text, 'text', roleOf(node, sf))
    } else if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sf)
      // A dialog's description prop is its body; a tooltip's content prop is its line.
      const tag = node.parent?.parent?.tagName?.getText(sf) ?? ''
      const role = name === 'description' && /Dialog|Confirm/.test(tag) ? 'confirm' : name === 'content' && /Tooltip/.test(tag) ? 'tooltip' : undefined
      if ((COPY_PROPS.has(name) || role !== undefined) && node.initializer) {
        const init = node.initializer
        const value = stringOf(init) ?? (ts.isJsxExpression(init) ? stringOf(init.expression) : undefined)
        if (value !== undefined) check(file, lineOf(node), value, name, role)
      }
    } else if (ts.isPropertyAssignment(node)) {
      const name = node.name.getText(sf).replace(/['"]/g, '')
      const value = stringOf(node.initializer)
      if (COPY_PROPS.has(name) && value !== undefined) check(file, lineOf(node), value, name)
    } else if (ts.isCallExpression(node) && /^toast(\.\w+)?$/.test(node.expression.getText(sf))) {
      const value = stringOf(node.arguments[0])
      if (value !== undefined) check(file, lineOf(node), value, 'toast')
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
}

/** Without TypeScript: comments stripped, then text between tags and the copy props. */
const scanWithPatterns = (file, source) => {
  const blank = s => s.replace(/[^\n]/g, ' ')
  const clean = source.replace(/\/\*[\s\S]*?\*\//g, blank).replace(/(^|[^:])\/\/[^\n]*/g, (m, p) => p + blank(m.slice(p.length)))
  const lineAt = index => clean.slice(0, index).split('\n').length
  // The text's role comes from the tag that opens right before it (a dialog body, a tooltip).
  for (const m of clean.matchAll(/(?:<([\w.]+)[^<>]*)?>([^<>{}\n]*[A-Za-z][^<>{}\n]*)</g)) {
    check(file, lineAt(m.index), m[2], 'text', m[1] === undefined ? undefined : roleOfTag(m[1]))
  }
  for (const m of clean.matchAll(/\b(title|label|placeholder|aria-label|description)\s*[=:]\s*\{?\s*(["'`])([^"'`\n]*)\2/g)) {
    check(file, lineAt(m.index), m[3], m[1])
  }
  // A dialog's description prop is its body; a tooltip's content prop is its line.
  for (const m of clean.matchAll(/<([\w.]*(?:Dialog|Confirm|Tooltip)[\w.]*)\b[^<>]*?\b(description|content)\s*=\s*\{?\s*(["'`])([^"'`\n]*)\3/g)) {
    const role = m[2] === 'description' && /Dialog|Confirm/.test(m[1]) ? 'confirm' : m[2] === 'content' && /Tooltip/.test(m[1]) ? 'tooltip' : undefined
    if (role === 'tooltip') check(file, lineAt(m.index), m[4], m[2], role)
    else if (role === 'confirm') hits.push(...copyReasons(m[4], m[2], role, SMALL_WORDS).filter(r => r.reason.startsWith('confirm')).map(r => ({ file: relative(process.cwd(), file), line: lineAt(m.index), text: m[4], kind: m[2], ...r })))
  }
}

for (const file of files) {
  const source = readFileSync(file, 'utf8')
  ts ? scanWithTypescript(file, source) : scanWithPatterns(file, source)
}

const hard = hits.filter(h => h.level === 'hard')
const soft = hits.filter(h => h.level === 'soft')
const summary = hard.length === 0 ? 'words · clean' : `words · ${hard.length} found`

if (asJson) {
  console.log(JSON.stringify({ summary, hard, soft, files: files.length, parser: ts ? 'typescript' : 'patterns' }))
} else {
  for (const h of [...hard, ...soft]) {
    console.log(`${h.level === 'hard' ? 'HARD' : 'soft'}  ${h.file}:${h.line}  ${h.reason}  "${h.text}"`)
  }
  console.log(summary)
}
process.exit(hard.length > 0 ? 1 : 0)
