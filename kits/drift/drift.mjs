#!/usr/bin/env node
// design-drift 0.1.0: the static layer of the drift catcher.
// Upstream: design-brain kits/drift/drift.mjs, brand-agnostic; copy it unchanged. Each project's
// scope, token sources, scales and rule overrides live in drift.config.json beside this file.
// No dependencies; runs on Node 18+ or Bun.
//
//   node drift.mjs                         lint the working tree, print a summary
//   node drift.mjs --ref <git-ref>         lint a commit's tree without checking it out
//   node drift.mjs --files a.tsx,b.css     lint only these files (repo-relative or absolute)
//   node drift.mjs --changed [<base>]      lint files changed against <base> (config.changedBase);
//                                          with --ratchet, only what those changes add
//   node drift.mjs --ratchet               list only findings the baseline does not hold
//   node drift.mjs --fail-on error|warn|info|never   exit 1 when the ratchet finds new ones
//   node drift.mjs --baseline-ref <ref>    ratchet against another ref's baseline ("worktree" = on disk);
//                                          the upstream check: --ref origin/<upstream> --ratchet --baseline-ref worktree --fail-on never
//   node drift.mjs --write-baseline        accept today's findings as the baseline
//   node drift.mjs --report <file.md>      write the Markdown report
//   node drift.mjs --json <file.json>      write every finding as JSON
//
// A finding marked on its line, or the line above, with a comment holding
// "drift-ok: <reason>" counts as intentional: it is listed, never counted as drift.
import { execFileSync, spawnSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, isAbsolute, join, relative, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

export const VERSION = "0.1.0"
const HERE = dirname(fileURLToPath(import.meta.url))
const SEVERITY = { error: 3, warn: 2, info: 1, off: 0 }

// Every rule: default severity, the program topic that owns it, and the fix hint.
export const RULES = {
  "raw-colour": { severity: "error", owner: "ds-color", hint: "use a semantic token utility, or add a token to the token layer" },
  "named-colour": { severity: "warn", owner: "ds-color", hint: "use a semantic token instead of a CSS colour keyword" },
  "palette-class": { severity: "error", owner: "ds-color", hint: "Tailwind's default palette is not the product's; use a semantic utility" },
  "palette-bw": { severity: "warn", owner: "ds-color", hint: "white and black do not flip with the theme; use a semantic utility" },
  "arbitrary-colour": { severity: "error", owner: "ds-color", hint: "no colour inside [..]; use a token utility or bg-(--token)" },
  "primitive-token": { severity: "warn", owner: "ds-color", hint: "components read semantic tokens, never the primitive palette" },
  "shadow": { severity: "error", owner: "ds-surface", hint: "no shadows on page surfaces; a hairline or a ring separates them" },
  "arbitrary-text-size": { severity: "error", owner: "ds-type", hint: "type sits on the type scale (text-xs, text-sm and up), never text-[13px]" },
  "arbitrary-type": { severity: "warn", owner: "ds-type", hint: "line height, tracking and weight come from the scale, not [..]" },
  "off-scale-type": { severity: "warn", owner: "ds-type", hint: "this size is outside the type scale in drift.config.json" },
  "off-scale-weight": { severity: "warn", owner: "ds-type", hint: "weights are regular, medium and semibold" },
  "font-family": { severity: "error", owner: "ds-type", hint: "never name a face in a component; use font-sans or font-mono" },
  "css-raw-type": { severity: "warn", owner: "ds-type", hint: "use a type token such as var(--text-sm)" },
  "arbitrary-spacing": { severity: "warn", owner: "ds-spacing", hint: "padding, margin and gaps come from the spacing scale, not [..]" },
  "off-grid-spacing": { severity: "warn", owner: "ds-spacing", hint: "this step is off the spacing grid in drift.config.json" },
  "inline-style": { severity: "warn", owner: "ds-spacing", hint: "no raw spacing or type values in style={{ }}; use a utility or a token" },
  "css-raw-spacing": { severity: "warn", owner: "ds-spacing", hint: "use the spacing scale (calc(var(--spacing) * n)) or a layout token" },
  "arbitrary-radius": { severity: "warn", owner: "ds-surface", hint: "corners come from the radius tokens" },
  "css-raw-radius": { severity: "warn", owner: "ds-surface", hint: "use a radius token" },
  "arbitrary-size": { severity: "info", owner: "ds-spacing", hint: "a raw width or height; fine for a measured layout, else a layout token" },
  "css-raw-size": { severity: "info", owner: "ds-spacing", hint: "a raw width or height; fine for a measured layout, else a layout token" },
  "reduced-motion": { severity: "warn", owner: "ds-motion", hint: "every animation needs a still form: motion-reduce:animate-none, motion-safe:, or a prefers-reduced-motion block" },
  "local-token": { severity: "info", owner: "ds-ops", hint: "a custom property defined outside the token layer" },
  "arbitrary-other": { severity: "info", owner: "ds-ops", hint: "an arbitrary value; check a token or utility does not already exist" },
}

const SPACING_UTIL = "p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|scroll-m[trblxyse]?|scroll-p[trblxyse]?"
const SIZE_UTIL = "w|h|size|min-w|min-h|max-w|max-h|basis|inset|inset-x|inset-y|top|right|bottom|left|start|end|translate-x|translate-y"
const RADIUS_UTIL = "rounded(?:-(?:t|r|b|l|s|e|tl|tr|br|bl|ss|se|es|ee))?"
const HUES = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"
const COLOUR_UTIL = "bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|divide|placeholder|caret|accent|decoration|inset-ring"
const B = "(?<![\\w-])" // a utility starts at a boundary: space, quote, colon (after a variant) or !
const E = "(?![\\w-])"
const COLOUR_FN = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i

// ---------------------------------------------------------------- config

export function loadConfig(configPath = join(HERE, "drift.config.json")) {
  const config = JSON.parse(readFileSync(configPath, "utf8"))
  const root =
    config.root ??
    execFileSync("git", ["-C", dirname(configPath), "rev-parse", "--show-toplevel"], { encoding: "utf8" }).trim()
  config.root = root
  config.configPath = configPath
  config.include = (config.include ?? ["src/**/*.{ts,tsx,css}"]).map(globToRe)
  config.exclude = (config.exclude ?? ["**/*.test.{ts,tsx}"]).map(globToRe)
  config.tokenSourceRes = (config.tokenSources ?? []).map(globToRe)
  config.allowRes = (config.allow ?? []).map((a) => ({ ...a, file: globToRe(a.file), rule: a.rule ?? "*" }))
  config.ownerRes = Object.entries(config.owners ?? {}).map(([glob, owner]) => [globToRe(glob), owner])
  config.rules = Object.fromEntries(
    Object.entries(RULES).map(([id, rule]) => [id, { ...rule, ...(config.rules?.[id] ?? {}) }])
  )
  config.spacingSteps = new Set((config.spacing?.allowedSteps ?? [0, 1, 2, 3, 4, 5, 6, 7, 8]).map(String))
  config.typeSizes = new Set(config.type?.allowedSizes ?? ["xs", "sm", "base", "lg", "xl", "2xl"])
  config.typeWeights = new Set(config.type?.allowedWeights ?? ["normal", "medium", "semibold"])
  const prefixes = (config.primitivePrefixes ?? []).map((p) => escapeRe(p.replace(/^--/, "")))
  config.primitiveRe = prefixes.length
    ? {
        css: new RegExp(`var\\(--(?:${prefixes.join("|")})[\\w-]+\\)`, "g"),
        js: new RegExp(`var\\(--(?:${prefixes.join("|")})[\\w-]+\\)|${B}(?:${COLOUR_UTIL})-(?:${prefixes.join("|")})[\\w-]+`, "g"),
      }
    : null
  config.areaRe = new RegExp(config.areaPattern ?? "^([^/]+/[^/]+)")
  return config
}

export function globToRe(glob) {
  let re = ""
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i]
    if (c === "*" && glob[i + 1] === "*") {
      i++
      if (glob[i + 1] === "/") { i++; re += "(?:.*/)?" } else re += ".*"
    } else if (c === "*") re += "[^/]*"
    else if (c === "?") re += "[^/]"
    else if (c === "{") {
      const end = glob.indexOf("}", i)
      re += "(?:" + glob.slice(i + 1, end).split(",").map(escapeRe).join("|") + ")"
      i = end
    } else re += escapeRe(c)
  }
  return new RegExp("^" + re + "$")
}
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")
const inScope = (config, path) =>
  config.include.some((re) => re.test(path)) && !config.exclude.some((re) => re.test(path))

// ---------------------------------------------------------------- sources

const git = (config, args, input) =>
  execFileSync("git", ["-C", config.root, ...args], { encoding: "utf8", input, maxBuffer: 1 << 28, stdio: ["pipe", "pipe", "pipe"] })

/** Files in scope, read from the working tree or from a commit (`ref`). */
export function readSources(config, { ref, files } = {}) {
  const roots = config.roots ?? ["src"]
  let paths
  if (files) {
    paths = files.map((f) => (isAbsolute(f) ? relative(config.root, f) : f)).filter((p) => inScope(config, p))
  } else if (ref) {
    paths = git(config, ["ls-tree", "-r", "--name-only", ref, "--", ...roots]).split("\n").filter(Boolean)
  } else {
    paths = git(config, ["ls-files", "-co", "--exclude-standard", "--", ...roots]).split("\n").filter(Boolean)
  }
  paths = [...new Set(paths)].filter((p) => inScope(config, p)).sort()
  if (!ref) {
    return paths.filter((p) => existsSync(join(config.root, p))).map((p) => ({ path: p, text: readFileSync(join(config.root, p), "utf8") }))
  }
  return catFiles(config, ref, paths)
}

/** One `git cat-file --batch` for every file: fast even for hundreds of files. */
function catFiles(config, ref, paths) {
  if (!paths.length) return []
  const out = spawnSync("git", ["-C", config.root, "cat-file", "--batch"], {
    input: paths.map((p) => `${ref}:${p}`).join("\n") + "\n",
    maxBuffer: 1 << 30,
  }).stdout
  const sources = []
  let at = 0
  for (const path of paths) {
    const nl = out.indexOf(10, at)
    const header = out.subarray(at, nl).toString()
    at = nl + 1
    if (/ missing$/.test(header)) continue
    const size = Number(header.split(" ")[2])
    sources.push({ path, text: out.subarray(at, at + size).toString("utf8") })
    at += size + 1
  }
  return sources
}

export function readBaseline(config, { ref } = {}) {
  const path = config.baseline
  if (!path) return null
  try {
    const text = ref ? git(config, ["show", `${ref}:${path}`]) : readFileSync(join(config.root, path), "utf8")
    return JSON.parse(text)
  } catch {
    return null
  }
}

// ---------------------------------------------------------------- scanning

/**
 * Splits a file into code, strings and comments, keeping offsets: `strings`
 * holds only string contents (class names live there), `code` has comments
 * blanked, and `comments` lists each comment with the line it ends on.
 */
export function segment(text, lang) {
  const n = text.length
  const code = text.split("")
  const strings = new Array(n)
  for (let i = 0; i < n; i++) strings[i] = text[i] === "\n" ? "\n" : " "
  const comments = []
  const stack = [] // template literal nesting: brace depth inside each ${ }
  let i = 0
  let prev = "" // last significant code character, to tell a regex from a division
  const blank = (from, to) => { for (let k = from; k < to; k++) if (code[k] !== "\n") code[k] = " " }
  const spans = [] // [from, to) of every string chunk, for rules that read one class list at a time
  const keep = (from, to) => {
    for (let k = from; k < to; k++) strings[k] = text[k]
    if (to > from) spans.push([from, to])
  }
  const readString = (quote, from) => {
    let k = from
    while (k < n && text[k] !== quote) {
      if (text[k] === "\\") k++
      else if (text[k] === "\n" && quote === "'") break // a stray apostrophe in JSX text spoils one line, not the file
      k++
    }
    return k
  }
  const readTemplate = (from) => {
    // returns [end of this template chunk, "end" | "expr"]
    let k = from
    while (k < n) {
      if (text[k] === "\\") { k += 2; continue }
      if (text[k] === "`") return [k, "end"]
      if (text[k] === "$" && text[k + 1] === "{") return [k, "expr"]
      k++
    }
    return [n, "end"]
  }
  const enterTemplate = (from) => {
    const [end, why] = readTemplate(from)
    keep(from, end)
    if (why === "end") { i = end + 1; prev = "`" }
    else { stack.push(0); i = end + 2; prev = "{" }
  }
  while (i < n) {
    const c = text[i]
    const d = text[i + 1]
    if (c === "/" && d === "*") {
      const end = text.indexOf("*/", i + 2)
      const stop = end < 0 ? n : end + 2
      comments.push({ start: i, end: stop, text: text.slice(i, stop) })
      blank(i, stop)
      i = stop
      continue
    }
    if (lang === "js" && c === "/" && d === "/") {
      const end = text.indexOf("\n", i)
      const stop = end < 0 ? n : end
      comments.push({ start: i, end: stop, text: text.slice(i, stop) })
      blank(i, stop)
      i = stop
      continue
    }
    if (lang === "js" && c === "/" && (prev === "" || "(,=:[!&|?{};+-*%<>~^".includes(prev))) {
      // a regex literal: skip it whole so quotes inside it never open a string
      let k = i + 1
      let inClass = false
      while (k < n && text[k] !== "\n") {
        if (text[k] === "\\") k++
        else if (text[k] === "[") inClass = true
        else if (text[k] === "]") inClass = false
        else if (text[k] === "/" && !inClass) break
        k++
      }
      i = k + 1
      while (i < n && /[a-z]/i.test(text[i])) i++
      prev = "/"
      continue
    }
    if (c === "'" && lang === "js" && /[A-Za-z0-9]/.test(text[i - 1] ?? "")) {
      i++ // an apostrophe in JSX text ("Can't"), never a string: code cannot put a quote right after a letter
      continue
    }
    if (c === "'" || c === '"') {
      const end = readString(c, i + 1)
      keep(i + 1, end)
      i = end + 1
      prev = c
      continue
    }
    if (lang === "js" && c === "`") {
      enterTemplate(i + 1)
      continue
    }
    if (stack.length && c === "{") stack[stack.length - 1]++
    if (stack.length && c === "}") {
      if (stack[stack.length - 1] === 0) {
        stack.pop()
        enterTemplate(i + 1) // back inside the template literal
        continue
      }
      stack[stack.length - 1]--
    }
    if (!/\s/.test(c)) prev = c
    i++
  }
  return { code: code.join(""), strings: strings.join(""), comments, spans }
}

function lineIndex(text) {
  const starts = [0]
  for (let i = 0; i < text.length; i++) if (text[i] === "\n") starts.push(i + 1)
  return (offset) => {
    let lo = 0
    let hi = starts.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (starts[mid] <= offset) lo = mid
      else hi = mid - 1
    }
    return lo + 1
  }
}

/** Lints one file's text. Returns findings with rule, severity, line and the matched text. */
export function lintSource(config, path, text) {
  const isCss = path.endsWith(".css")
  const lang = isCss ? "css" : "js"
  const { code, strings, comments, spans } = segment(text, lang)
  const lineOf = lineIndex(text)
  const spanOf = (offset) => spans.find(([from, to]) => offset >= from && offset < to)
  const tokenSource = config.tokenSourceRes.some((re) => re.test(path))
  const found = []
  const add = (rule, offset, match, note) => {
    const severity = config.rules[rule]?.severity ?? "info"
    if (severity === "off") return
    const flat = match.trim().replace(/\s+/g, " ")
    found.push({ rule, severity, line: lineOf(offset), match: flat.length > 80 ? flat.slice(0, 77) + "..." : flat, note })
  }
  const each = (re, hay, fn) => { for (const m of hay.matchAll(re)) fn(m) }

  // Class names: in strings for TS/TSX, in @apply lines for CSS.
  const classes = isCss ? applyOnly(code) : strings

  each(new RegExp(`${B}(?:${COLOUR_UTIL})-(?:${HUES})-(?:50|[1-9]00|950)(?:\\/\\d+)?${E}`, "g"), classes, (m) => add("palette-class", m.index, m[0]))
  each(new RegExp(`${B}(?:${COLOUR_UTIL})-(?:white|black)(?:\\/\\d+)?${E}`, "g"), classes, (m) => add("palette-bw", m.index, m[0]))

  each(new RegExp(`${B}-?(${SPACING_UTIL})-(\\d+(?:\\.\\d+)?)(?![\\w.-])`, "g"), classes, (m) => {
    if (!config.spacingSteps.has(String(Number(m[2])))) add("off-grid-spacing", m.index, m[0], `${Number(m[2]) * 4} px`)
  })
  each(new RegExp(`${B}text-(xs|sm|base|lg|xl|[2-9]xl)${E}`, "g"), classes, (m) => {
    if (!config.typeSizes.has(m[1])) add("off-scale-type", m.index, m[0])
  })
  each(new RegExp(`${B}font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)${E}`, "g"), classes, (m) => {
    if (!config.typeWeights.has(m[1])) add("off-scale-weight", m.index, m[0])
  })
  each(new RegExp(`${B}!?(?:shadow|drop-shadow|inset-shadow|text-shadow)(?:-(?:2xs|xs|sm|md|lg|xl|2xl|inner|\\[[^\\]\\s]+\\]|\\([^)\\s]+\\)|[a-z]+-\\d{2,3}))?(?![\\w-])`, "g"), classes, (m) => {
    const prefix = classes.slice(Math.max(0, m.index - 40), m.index)
    if (/focus-visible:$/.test(prefix) && /\(--focus-ring\)/.test(m[0])) return
    const inner = m[0].match(/\[([^\]]+)\]/)
    if (inner && isRingOnly(inner[1].replace(/_/g, " "))) return
    add("shadow", m.index, m[0])
  })
  // Arbitrary values: utility-[value], never a variant (followed by ":").
  each(/(?<![\w-])(-?[a-z][a-z0-9-]*?)-\[([^\]\s]+)\](?!:|\/[\w-]+:)/g, classes, (m) => classifyArbitrary(add, m.index, m[0], m[1], m[2]))
  each(/(?<![\w\]-])\[([a-z-]+):([^\]\s]+)\](?!:|\/[\w-]+:)/g, classes, (m) => {
    const value = m[2]
    if (/var\(--/.test(value) || /^--/.test(value)) return
    if (value.startsWith("#") || COLOUR_FN.test(value)) add("arbitrary-colour", m.index, m[0])
    else add("arbitrary-other", m.index, m[0])
  })

  // Accessibility (drift layer g, static part): every animation has a still form.
  if (isCss) {
    if (/@keyframes|(?<![\w-])animation(?:-name)?\s*:/.test(code) && !/prefers-reduced-motion/.test(code)) {
      each(/(?<![\w-])animation(?:-name)?\s*:\s*([^;{}]+)/g, code, (m) => {
        if (m[1].trim() !== "none") add("reduced-motion", m.index, `animation: ${m[1].trim()}`)
      })
    }
  } else {
    each(new RegExp(`${B}(motion-safe:|motion-reduce:)?animate-(?!none\\b)([a-z][\\w-]*)${E}`, "g"), strings, (m) => {
      if (m[1]) return
      const span = spanOf(m.index)
      const list = span ? text.slice(span[0], span[1]) : ""
      if (/motion-reduce:animate-none|motion-reduce:hidden/.test(list)) return
      add("reduced-motion", m.index, m[0])
    })
  }

  // Colour literals: strings in TS/TSX, declarations in CSS.
  if (!(tokenSource && !isCss)) {
    const hay = isCss ? code : strings
    each(/(?<![\w&/#[-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g, hay, (m) => {
      if (isCss && tokenSource && insideCustomProperty(code, m.index)) return
      add("raw-colour", m.index, m[0])
    })
    each(new RegExp(`(?<![\\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch${isCss ? "|color" : ""})\\(([^()]*(?:\\([^()]*\\)[^()]*)*)\\)`, "gi"), hay, (m) => {
      if (/var\(--|currentcolor|\bfrom\b/i.test(m[1])) return
      if (!/\d/.test(m[1])) return
      if (isCss && tokenSource && insideCustomProperty(code, m.index)) return
      add("raw-colour", m.index, m[0])
    })
  }
  if (isCss) {
    each(/(?<![\w-])(?:color|background(?:-color)?|border(?:-[a-z]+)?-color|fill|stroke|outline-color)\s*:\s*(white|black|red|blue|green|gray|grey|orange|yellow|purple|pink|silver)\b/gi, code, (m) => add("named-colour", m.index, m[0]))
    each(/(?<![\w-])(?:box-shadow|text-shadow)\s*:\s*([^;{}]+)/g, code, (m) => {
      const value = m[1].trim()
      if (value === "none" || /^var\(--focus-ring\)$/.test(value) || isRingOnly(value)) return
      add("shadow", m.index, m[0].split(":")[0] + ": " + value)
    })
    each(/(?<![\w-])filter\s*:\s*[^;{}]*drop-shadow\(/g, code, (m) => add("shadow", m.index, "filter: drop-shadow()"))
    each(/(?<![\w-])font-family\s*:\s*([^;{}]+)/g, code, (m) => {
      if (!/^var\(--[\w-]+\)$/.test(m[1].trim()) && !/^inherit$/.test(m[1].trim())) add("font-family", m.index, "font-family: " + m[1].trim())
    })
    cssDeclarations(code, (prop, value, offset) => {
      const raw = rawLengths(value)
      if (!raw) return
      if (/^(?:padding|margin|gap|row-gap|column-gap|scroll-margin|scroll-padding)/.test(prop)) add("css-raw-spacing", offset, `${prop}: ${value}`)
      else if (/^(?:font-size|line-height|letter-spacing)$/.test(prop)) add("css-raw-type", offset, `${prop}: ${value}`)
      else if (/radius$/.test(prop)) add("css-raw-radius", offset, `${prop}: ${value}`)
      else if (/^(?:width|height|min-width|max-width|min-height|max-height|inset|top|right|bottom|left|flex-basis)$/.test(prop)) add("css-raw-size", offset, `${prop}: ${value}`)
    })
    if (!tokenSource) {
      each(/(?<![\w-])(--[\w-]+)\s*:\s*([^;{}]+)/g, code, (m) => {
        if (rawLengths(m[2])) add("local-token", m.index, `${m[1]}: ${m[2].trim()}`)
      })
    }
    if (!tokenSource && config.primitiveRe) each(config.primitiveRe.css, code, (m) => add("primitive-token", m.index, m[0]))
  } else {
    each(/\b(fontFamily)\s*:/g, code, (m) => add("font-family", m.index, m[0]))
    each(/(?<![\w-])(padding|paddingTop|paddingRight|paddingBottom|paddingLeft|paddingInline|paddingBlock|margin|marginTop|marginRight|marginBottom|marginLeft|marginInline|marginBlock|gap|rowGap|columnGap|fontSize|fontWeight|lineHeight|letterSpacing|borderRadius)\s*:\s*(-?\d+(?:\.\d+)?(?![\w.])|["'`][^"'`\n]*\d(?:px|rem|em)[^"'`\n]*["'`])/g, code, (m) => {
      if (/^-?0(?:px)?$/.test(m[2].replace(/["'`]/g, ""))) return
      add("inline-style", m.index, `${m[1]}: ${m[2]}`)
    })
    each(/\b(?:boxShadow|textShadow)\s*:/g, code, (m) => add("shadow", m.index, m[0]))
    if (!tokenSource && config.primitiveRe) each(config.primitiveRe.js, strings, (m) => add("primitive-token", m.index, m[0]))
  }

  // drift-ok: a comment on the finding's line or the line above marks it intentional.
  const okLines = new Map()
  for (const comment of comments) {
    const m = comment.text.match(/drift-ok\b[:\s-]*([^*\n]*)/)
    if (!m) continue
    const line = lineOf(comment.end - 1)
    okLines.set(line, m[1].trim() || "no reason given")
    okLines.set(line + 1, m[1].trim() || "no reason given")
  }
  for (const f of found) {
    if (okLines.has(f.line)) { f.intentional = true; f.reason = okLines.get(f.line); continue }
    const allowed = config.allowRes.find((a) => a.file.test(path) && (a.rule === "*" || a.rule === f.rule) && (!a.match || a.match === f.match))
    if (allowed) { f.intentional = true; f.reason = allowed.reason }
  }
  return found
}

/** True when every layer of a box-shadow is a ring (0 0 0 spread) or empty: a line, not a cast shadow. */
export function isRingOnly(value) {
  const layers = []
  let depth = 0
  let from = 0
  for (let k = 0; k < value.length; k++) {
    if (value[k] === "(") depth++
    else if (value[k] === ")") depth--
    else if (value[k] === "," && depth === 0) { layers.push(value.slice(from, k)); from = k + 1 }
  }
  layers.push(value.slice(from))
  return layers.every((layer) => {
    const lengths = layer.replace(/var\([^()]*(?:\([^()]*\))?[^()]*\)|[a-z-]+\([^()]*(?:\([^()]*\))?[^()]*\)/gi, " ").match(/-?\d*\.?\d+(?:px|rem|em)?/g) ?? []
    const words = layer.trim()
    if (/^(?:none|transparent|0)$/.test(words)) return true
    return lengths.length >= 4 && lengths.slice(0, 3).every((v) => Number.parseFloat(v) === 0) || (lengths.length >= 3 && lengths.every((v) => Number.parseFloat(v) === 0))
  })
}

function classifyArbitrary(add, offset, whole, utility, value) {
  const u = utility.replace(/^-/, "")
  if (/^var\(--[\w-]+\)$/.test(value) || /^--[\w-]+$/.test(value)) return // a token reference
  if (/^(?:shadow|drop-shadow|inset-shadow|text-shadow)$/.test(u)) return // the shadow rule has it
  const colour = value.startsWith("#") || COLOUR_FN.test(value) || /^color:/.test(value)
  if (colour) {
    if (/var\(--/.test(value) && !/#|\d\s*,|\d\s+\d/.test(value.replace(/var\([^)]*\)/g, ""))) return // built from tokens
    return add("arbitrary-colour", offset, whole)
  }
  if (/^color-mix\(/.test(value)) return /var\(--/.test(value) ? undefined : add("arbitrary-colour", offset, whole)
  if (new RegExp(`^(?:${SPACING_UTIL})$`).test(u)) return add("arbitrary-spacing", offset, whole)
  if (u === "text") return /^(?:length:)?-?\d*\.?\d+(?:px|rem|em|%)?$/.test(value) ? add("arbitrary-text-size", offset, whole) : add("arbitrary-other", offset, whole)
  if (/^(?:leading|tracking)$/.test(u)) return add("arbitrary-type", offset, whole)
  if (u === "font") return /^\d+$/.test(value) || /^weight:/.test(value) ? add("arbitrary-type", offset, whole) : add("font-family", offset, whole)
  if (new RegExp(`^(?:${RADIUS_UTIL})$`).test(u)) return add("arbitrary-radius", offset, whole)
  if (new RegExp(`^(?:${SIZE_UTIL})$`).test(u)) return add("arbitrary-size", offset, whole)
  return add("arbitrary-other", offset, whole)
}

/** CSS: only the @apply lines carry class names. */
function applyOnly(code) {
  return code.replace(/[^\n]+/g, (line) => {
    const at = line.indexOf("@apply")
    return at < 0 ? " ".repeat(line.length) : " ".repeat(at + 6) + line.slice(at + 6)
  })
}

function cssDeclarations(code, fn) {
  for (const m of code.matchAll(/(?<![\w-])([a-z][a-z-]*)\s*:\s*([^;{}]+)/g)) {
    // skip selectors such as a:hover (no space-separated value) by requiring a ; or } after the value
    const after = code[m.index + m[0].length]
    if (after !== ";" && after !== "}") continue
    fn(m[1], m[2].trim(), m.index)
  }
}

function rawLengths(value) {
  const stripped = value.replace(/var\([^()]*(?:\([^()]*\))?[^()]*\)/g, "")
  return /(?<![\w.#-])-?\d*\.?\d+(?:px|rem|em)(?![\w-])/.test(stripped)
}

function insideCustomProperty(code, offset) {
  const start = Math.max(code.lastIndexOf(";", offset), code.lastIndexOf("{", offset), code.lastIndexOf("}", offset))
  return /^\s*--[\w-]+\s*:/.test(code.slice(start + 1, offset))
}

// ---------------------------------------------------------------- results

export function lint(config, options = {}) {
  const sources = readSources(config, options)
  const findings = []
  let lines = 0
  for (const { path, text } of sources) {
    lines += text.split("\n").length
    for (const f of lintSource(config, path, text)) findings.push({ file: path, ...f })
  }
  return { files: sources.length, lines, findings }
}

const key = (f) => `${f.rule}|${f.match}`

/** The baseline is a multiset of rule|match per file, so moved lines never count as new. */
export function toBaseline(config, result, meta = {}) {
  const files = {}
  for (const f of result.findings) {
    if (f.intentional) continue
    const counts = (files[f.file] ??= {})
    counts[key(f)] = (counts[key(f)] ?? 0) + 1
  }
  return { tool: `design-drift ${VERSION}`, ...meta, files }
}

export function ratchet(result, baseline) {
  const left = new Map()
  for (const [file, counts] of Object.entries(baseline?.files ?? {})) {
    for (const [k, n] of Object.entries(counts)) left.set(`${file}\u0000${k}`, n)
  }
  const fresh = []
  for (const f of result.findings) {
    if (f.intentional) continue
    const id = `${f.file}\u0000${key(f)}`
    const n = left.get(id) ?? 0
    if (n > 0) left.set(id, n - 1)
    else fresh.push(f)
  }
  let fixed = 0
  for (const n of left.values()) fixed += n
  return { fresh, fixed }
}

export function formatFinding(config, f) {
  const sev = f.severity.padEnd(5)
  const note = f.note ? ` (${f.note})` : ""
  return `  ${f.file}:${f.line}  ${sev} ${f.rule}  ${f.match}${note}\n      ${config.rules[f.rule]?.hint ?? ""}`
}

// ---------------------------------------------------------------- report

export function areaOf(config, path) {
  const m = path.match(config.areaRe)
  return m ? m[1].replace(/\.(tsx?|css)$/, "") : path.split("/").slice(0, 2).join("/")
}

export function report(config, result, meta) {
  const live = result.findings.filter((f) => !f.intentional)
  const intentional = result.findings.filter((f) => f.intentional)
  const bySev = (sev) => live.filter((f) => f.severity === sev)
  const count = (list, fn) => {
    const m = new Map()
    for (const f of list) m.set(fn(f), (m.get(fn(f)) ?? 0) + 1)
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }
  const fileCount = (list) => new Set(list.map((f) => f.file)).size
  const owner = (path) => config.ownerRes.find(([re]) => re.test(path))?.[1]
  const out = []
  out.push(`# Drift report, ${meta.date}`)
  out.push("")
  out.push(`Static layer (design-drift ${VERSION}) over ${result.files} files and ${result.lines.toLocaleString("en")} lines of ${(config.roots ?? []).join(", ")} at \`${meta.commit}\` (${meta.ref}). Rules, scope and token sources: \`${relative(config.root, config.configPath)}\`.`)
  out.push("")
  out.push("## Headline")
  out.push("")
  out.push("| Severity | Findings | Files | Blocks a push |")
  out.push("| --- | --- | --- | --- |")
  for (const sev of ["error", "warn", "info"]) {
    out.push(`| ${sev} | ${bySev(sev).length} | ${fileCount(bySev(sev))} | ${SEVERITY[sev] >= SEVERITY[config.push?.failOn ?? "error"] ? "yes, when new" : "no"} |`)
  }
  out.push(`| marked intentional (drift-ok) | ${intentional.length} | ${fileCount(intentional)} | no |`)
  out.push("")
  out.push("The baseline holds every finding above, so none of them blocks anything today. A finding blocks only when it is new: not in the baseline and not marked `drift-ok: <reason>`.")
  out.push("")
  out.push("## By rule")
  out.push("")
  out.push("| Rule | Severity | Owner | Findings | Files | Most common |")
  out.push("| --- | --- | --- | --- | --- | --- |")
  for (const [rule, n] of count(live, (f) => f.rule)) {
    const list = live.filter((f) => f.rule === rule)
    const top = count(list, (f) => f.match).slice(0, 4).map(([m, k]) => `\`${m.replace(/\|/g, "\\|")}\` ${k}`).join(", ")
    out.push(`| ${rule} | ${config.rules[rule].severity} | ${config.rules[rule].owner} | ${n} | ${fileCount(list)} | ${top} |`)
  }
  out.push("")
  out.push("## By area")
  out.push("")
  out.push("| Area | error | warn | info |")
  out.push("| --- | --- | --- | --- |")
  const areas = count(live, (f) => areaOf(config, f.file))
  for (const [area] of areas) {
    const list = live.filter((f) => areaOf(config, f.file) === area)
    out.push(`| ${area} | ${list.filter((f) => f.severity === "error").length} | ${list.filter((f) => f.severity === "warn").length} | ${list.filter((f) => f.severity === "info").length} |`)
  }
  out.push("")
  out.push("## Files with the most errors and warnings")
  out.push("")
  out.push("| File | error | warn | Note |")
  out.push("| --- | --- | --- | --- |")
  const serious = live.filter((f) => f.severity !== "info")
  for (const [file] of count(serious, (f) => f.file).slice(0, 15)) {
    const list = serious.filter((f) => f.file === file)
    out.push(`| \`${file.startsWith(`${config.roots?.[0]}/`) ? file.slice(config.roots[0].length + 1) : file}\` | ${list.filter((f) => f.severity === "error").length} | ${list.filter((f) => f.severity === "warn").length} | ${owner(file) ? `owned by ${owner(file)}` : ""} |`)
  }
  out.push("")
  const histogram = (title, rows, lead) => {
    out.push(`## ${title}`)
    out.push("")
    out.push(lead)
    out.push("")
    out.push("| Value | Uses |")
    out.push("| --- | --- |")
    for (const [value, n] of rows) out.push(`| \`${value}\` | ${n} |`)
    out.push("")
  }
  const usage = meta.usage
  histogram("Spacing steps in use (for ds-spacing)", usage.spacing.slice(0, 24), "Every padding, margin and gap step in class names, on the grid or off it. Tailwind v4 accepts any number (p-13 is 52 px), so the grid lives in `drift.config.json`, not in Tailwind.")
  histogram("Type sizes and weights in use (for ds-type)", [...usage.textSizes, ...usage.weights], "Every `text-<size>` and `font-<weight>` class.")
  histogram("Colour literals outside the token layer (for ds-color)", count(live.filter((f) => /colour|palette/.test(f.rule)), (f) => f.match).slice(0, 20), "Raw values and palette classes, most used first.")
  if (intentional.length) {
    out.push("## Marked intentional")
    out.push("")
    out.push("| File | Rule | Value | Reason |")
    out.push("| --- | --- | --- | --- |")
    for (const f of intentional.slice(0, 40)) out.push(`| \`${f.file}:${f.line}\` | ${f.rule} | \`${f.match}\` | ${f.reason} |`)
    out.push("")
  }
  out.push("## How to read it")
  out.push("")
  out.push(`- error: a rule the owner already made (no raw colour, no default palette, no shadow, no ad-hoc text size, no named face). A new one blocks a push to \`${config.push?.branch ?? "the design branch"}\`.`)
  out.push("- warn: a value off today's provisional scales. It is reported on every edit and never blocks until its phase locks its tokens.")
  out.push("- info: inventory for the phase owners (raw sizes, local tokens, other arbitrary values).")
  out.push("- To keep a value on purpose, mark its line: `// drift-ok: <reason>` (CSS: `/* drift-ok: <reason> */`). The LLM judge reads these reasons.")
  out.push("")
  return out.join("\n")
}

/** Class usage histograms over the scope, for the phase owners. */
export function usage(config, sources) {
  const tally = (re, pick) => {
    const m = new Map()
    for (const { path, text } of sources) {
      const isCss = path.endsWith(".css")
      const { code, strings } = segment(text, isCss ? "css" : "js")
      const hay = isCss ? applyOnly(code) : strings
      for (const hit of hay.matchAll(re)) m.set(pick(hit), (m.get(pick(hit)) ?? 0) + 1)
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }
  return {
    spacing: tally(new RegExp(`${B}-?(?:${SPACING_UTIL})-(\\d+(?:\\.\\d+)?)(?![\\w.-])`, "g"), (h) => `${h[1]} (${Number(h[1]) * 4} px)`),
    textSizes: tally(new RegExp(`${B}text-(xs|sm|base|lg|xl|[2-9]xl)${E}`, "g"), (h) => `text-${h[1]}`),
    weights: tally(new RegExp(`${B}font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)${E}`, "g"), (h) => `font-${h[1]}`),
  }
}

// ---------------------------------------------------------------- CLI

function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (!a.startsWith("--")) { args._.push(a); continue }
    const name = a.slice(2)
    const next = argv[i + 1]
    if (["ratchet", "write-baseline", "quiet"].includes(name)) args[name] = true
    else if (name === "changed") { args.changed = next && !next.startsWith("--") ? (i++, next) : true }
    else { args[name] = next; i++ }
  }
  return args
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  const config = loadConfig(args.config ? resolve(args.config) : undefined)
  let files
  if (args.files) files = args.files.split(",").map((f) => f.trim()).filter(Boolean)
  if (args.changed) {
    const base = args.changed === true ? config.changedBase ?? "origin/main" : args.changed
    files = git(config, ["diff", "--name-only", `${base}...HEAD`]).split("\n").filter(Boolean)
    files.push(...git(config, ["ls-files", "-mo", "--exclude-standard"]).split("\n").filter(Boolean))
  }
  const ref = args.ref
  const result = lint(config, { ref, files })
  const commit = (() => { try { return git(config, ["rev-parse", "--short", ref ?? "HEAD"]).trim() } catch { return "unknown" } })()
  const date = new Date().toISOString().slice(0, 10)

  if (args["write-baseline"]) {
    const path = join(config.root, config.baseline)
    mkdirSync(dirname(path), { recursive: true })
    const b = toBaseline(config, result, { commit, date, scope: config.roots })
    writeFileSync(path, JSON.stringify(b, null, 1) + "\n")
    console.log(`baseline: ${result.findings.filter((f) => !f.intentional).length} findings in ${Object.keys(b.files).length} files written to ${config.baseline}`)
  }
  if (args.json) writeFileSync(resolve(args.json), JSON.stringify({ tool: `design-drift ${VERSION}`, commit, date, ...result }, null, 1) + "\n")
  if (args.report) {
    const sources = readSources(config, { ref, files })
    writeFileSync(resolve(args.report), report(config, result, { date, commit, ref: ref ?? "working tree", usage: usage(config, sources) }) + "\n")
    console.log(`report: ${args.report}`)
  }

  const live = result.findings.filter((f) => !f.intentional)
  if (args.ratchet) {
    const from = args["baseline-ref"] ?? ref
    let baseline = readBaseline(config, { ref: from === "worktree" ? undefined : from })
    if (baseline && files) {
      const linted = new Set(result.findings.map((f) => f.file).concat(files))
      baseline = { ...baseline, files: Object.fromEntries(Object.entries(baseline.files).filter(([f]) => linted.has(f))) }
    }
    const { fresh, fixed } = ratchet(result, baseline)
    const failOn = args["fail-on"] ?? config.push?.failOn ?? "error"
    const failing = fresh.filter((f) => SEVERITY[f.severity] >= (SEVERITY[failOn] ?? 99))
    if (!baseline) console.log("drift: no baseline yet; every finding counts as new (run --write-baseline)")
    if (fresh.length) {
      console.log(`drift: ${fresh.length} new finding${fresh.length === 1 ? "" : "s"} since the baseline (${failing.length} at ${failOn} or above)`)
      for (const f of fresh.slice(0, 40)) console.log(formatFinding(config, f))
      if (fresh.length > 40) console.log(`  ... and ${fresh.length - 40} more`)
      console.log("  Fix it, or mark it on its line: // drift-ok: <reason>")
    } else if (!args.quiet) console.log(`drift: nothing new since the baseline (${live.length} known, ${fixed} fixed since it was written)`)
    process.exitCode = failing.length ? 1 : 0
    return
  }
  if (!args.quiet && !args.report && !args["write-baseline"]) {
    const by = {}
    for (const f of live) by[f.severity] = (by[f.severity] ?? 0) + 1
    console.log(`drift: ${result.files} files, ${live.length} findings (error ${by.error ?? 0}, warn ${by.warn ?? 0}, info ${by.info ?? 0}), ${result.findings.length - live.length} marked intentional`)
    for (const f of live.filter((x) => x.severity !== "info").slice(0, 30)) console.log(formatFinding(config, f))
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main()
  } catch (error) {
    console.error(`drift: ${error.message}`)
    process.exitCode = 2
  }
}
