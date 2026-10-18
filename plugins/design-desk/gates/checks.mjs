// Pure checks the gates share: no file, process or network access, so the desk's tests import them.
//   copyReasons(text, kind, role)  the copy rules one string breaks, as { level, reason }
//   contrast(fg, bg)               the WCAG 2 contrast ratio of two CSS colours, alpha composited
//   tokenContrast(css)             every control-boundary token against every surface token, per theme

/** Words a confirm body or a tooltip may hold before it wraps (R66, R127). */
export const ONE_LINE = 60

/** The least contrast a control boundary needs against its surface (R50). */
export const NON_TEXT_MIN = 3

/** Copy that narrates how the product works or what will happen, instead of saying what is here (R55, R124). */
const NARRATES =
  /\b(will (appear|show( up)?|be (listed|shown|saved|published))|(appear|appears|show up|shows up) here|once you\b|as soon as you\b|when you (publish|save|deploy)|(goes|go) live (when|once|after)|stays? in (its |your |the )?(draft|history)|only (on|in) the (current )?draft|(on|in) the current draft only)/i

/** The copy rules one string breaks. `role` is "confirm" or "tooltip" for a one-line surface. */
export const copyReasons = (text, kind, role, smallWords) => {
  const value = text.replace(/\s+/g, ' ').trim()
  const out = []
  if (value === '' || !/[A-Za-z]/.test(value)) return out
  const hard = reason => out.push({ level: 'hard', reason })
  const soft = reason => out.push({ level: 'soft', reason })

  if (/[—–]/.test(value)) hard('em or en dash')
  if (/[←-⇿⟵-⟿➔➜]|->|=>/.test(value)) hard('arrow')
  if (value === 'Settings') hard('bare "Settings"')
  if (/\bdefault\b/i.test(value)) hard('the word "default"')
  if (/^(this section|here you|this is where)\b/i.test(value)) hard('meta opener')
  if (NARRATES.test(value)) hard('narrating copy (R55, R124)')
  if (role === 'confirm' && value.length > ONE_LINE) hard(`confirm body past one line, ${value.length} of ${ONE_LINE} characters (R66)`)
  if (role === 'tooltip' && value.length > ONE_LINE) hard(`tooltip past one line, ${value.length} of ${ONE_LINE} characters (R127)`)
  if (['title', 'label', 'aria-label'].includes(kind) || (kind === 'text' && value.split(' ').length <= 6 && !/[.?!:]$/.test(value))) {
    const words = value.split(' ').filter(w => /^[A-Za-z]/.test(w))
    const rest = words.slice(1).filter(w => !smallWords.has(w.toLowerCase()))
    const isCapped = rest.length > 0 && rest.every(w => /^[A-Z][a-z]/.test(w))
    if (isCapped && rest.length >= 2) hard('title case')
    else if (isCapped) soft('title case, unless it is a name')
  }
  if (/\b(please|simply|just|click here)\b/i.test(value)) soft('filler word')
  if (/(\.\.\.|…)/.test(value)) soft('ellipsis')
  if (/!/.test(value)) soft('exclamation')
  return out
}

/** The one-line role of a JSX tag: a confirm dialog's body or a tooltip's content. */
export const roleOfTag = tag => {
  if (/(^|\.)(Alert)?DialogDescription$|Confirm\w*(Body|Description)$/.test(tag)) return 'confirm'
  if (/(^|\.)Tooltip(Content|Body)$/.test(tag)) return 'tooltip'
  return undefined
}

// ---------------------------------------------------------------- colour

const clamp = n => Math.min(1, Math.max(0, n))

/** sRGB channel (0..1) from linear light. */
const toGamma = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

/** OKLCH to sRGB, gamut clipped. */
const oklchToRgb = (l, c, h) => {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const r = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
  const g = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
  const bl = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_
  return [r, g, bl].map(v => clamp(toGamma(v)))
}

const hslToRgb = (h, s, l) => {
  const k = n => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  return [0, 8, 4].map(n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))
}

const num = (s, scale = 1) => (s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s) / scale)

/** A CSS colour as [r, g, b, alpha] in 0..1, or undefined when it cannot be read without a browser. */
export const parseColor = input => {
  const s = String(input).trim().toLowerCase()
  if (s === 'transparent') return [0, 0, 0, 0]
  if (s === 'white') return [1, 1, 1, 1]
  if (s === 'black') return [0, 0, 0, 1]
  let m = /^#([0-9a-f]{3,8})$/.exec(s)
  if (m) {
    let hex = m[1]
    if (hex.length === 3 || hex.length === 4) hex = [...hex].map(ch => ch + ch).join('')
    if (hex.length !== 6 && hex.length !== 8) return undefined
    const at = i => parseInt(hex.slice(i, i + 2), 16) / 255
    return [at(0), at(2), at(4), hex.length === 8 ? at(6) : 1]
  }
  m = /^(rgba?|hsla?|oklch)\(\s*([^)]*)\)$/.exec(s)
  if (!m) return undefined
  const parts = m[2].replace(/,/g, ' ').replace(/\//g, ' / ').split(/\s+/).filter(Boolean)
  const slash = parts.indexOf('/')
  const channels = slash === -1 ? parts.slice(0, 3) : parts.slice(0, slash)
  const alphaPart = slash === -1 ? parts[3] : parts[slash + 1]
  const alpha = alphaPart === undefined ? 1 : clamp(num(alphaPart))
  if (channels.length !== 3) return undefined
  if (m[1].startsWith('rgb')) return [...channels.map(c => clamp(num(c, 255))), alpha]
  if (m[1].startsWith('hsl')) return [...hslToRgb(parseFloat(channels[0]), num(channels[1], 100), num(channels[2], 100)), alpha]
  const l = channels[0].endsWith('%') ? parseFloat(channels[0]) / 100 : parseFloat(channels[0])
  return [...oklchToRgb(l, parseFloat(channels[1]), parseFloat(channels[2]) || 0), alpha]
}

const luminance = ([r, g, b]) => {
  const lin = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** Lays a colour with alpha over an opaque one. */
const over = (top, under) => {
  const a = top[3]
  return [0, 1, 2].map(i => top[i] * a + under[i] * (1 - a)).concat(1)
}

/** WCAG 2 contrast of fg over bg, with bg laid over `base` (white for light, black for dark) first. Undefined when unreadable. */
export const contrast = (fg, bg, base = '#ffffff') => {
  const f = parseColor(fg)
  const b = parseColor(bg)
  const z = parseColor(base)
  if (!f || !b || !z) return undefined
  const ground = over(b, z)
  const top = over(f, ground)
  const [hi, lo] = [luminance(top), luminance(ground)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// ---------------------------------------------------------------- tokens

/** The tokens drawn as a control's edge, and the surfaces controls sit on (R50). */
export const BOUNDARY_TOKENS = ['--input', '--ring']
const BOUNDARY_NAME = /^--(.+-)?(control|field|input)-border(-.+)?$|^--scrollbar-thumb$/
export const SURFACE_TOKENS = ['--background', '--card', '--popover']

const themeOf = selector => {
  if (/\.dark\b|\[data-theme=["']?dark/.test(selector)) return 'dark'
  if (/:root|\.light\b|\[data-theme=["']?light/.test(selector)) return 'light'
  return undefined
}

/** Custom properties per theme from a stylesheet's rule blocks; dark inherits light, as `.dark` on the root does. */
export const themeTokens = css => {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const light = {}
  const dark = {}
  for (const m of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const theme = themeOf(m[1])
    if (theme === undefined) continue
    for (const d of m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);?/g)) (theme === 'dark' ? dark : light)[d[1]] = d[2].trim()
  }
  return { light, dark: { ...light, ...dark } }
}

/** A token's colour with var() chains followed; undefined when a step cannot be read. */
const resolve = (vars, value, depth = 0) => {
  if (value === undefined || depth > 20) return undefined
  const m = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value.trim())
  if (!m) return parseColor(value) ? value : undefined
  return vars[m[1]] !== undefined ? resolve(vars, vars[m[1]], depth + 1) : resolve(vars, m[2], depth + 1)
}

/** Every boundary token against every surface token in light and dark, as rows with their ratio. */
export const tokenContrast = css => {
  const themes = themeTokens(css)
  const rows = []
  for (const [theme, vars] of Object.entries(themes)) {
    const boundaries = [...new Set([...BOUNDARY_TOKENS, ...Object.keys(vars).filter(k => BOUNDARY_NAME.test(k))])]
    for (const edge of boundaries) {
      const fg = resolve(vars, vars[edge])
      if (fg === undefined) continue
      for (const surface of SURFACE_TOKENS) {
        const bg = resolve(vars, vars[surface])
        if (bg === undefined) continue
        const ratio = contrast(fg, bg, theme === 'dark' ? '#000000' : '#ffffff')
        if (ratio === undefined) continue
        rows.push({ theme, edge, surface, ratio: Math.round(ratio * 100) / 100, pass: ratio >= NON_TEXT_MIN })
      }
    }
  }
  return rows
}
