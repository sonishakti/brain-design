// The gates' pure checks (gates/checks.mjs): what words.mjs and look.mjs flag, without running a process.
import { expect, test } from 'claude-code/testing'
import { contrast, copyReasons, roleOfTag, tokenContrast, ONE_LINE } from '../gates/checks.mjs'

const SMALL = new Set(['a', 'an', 'and', 'the', 'to', 'of', 'in', 'on'])
const reasons = (text: string, kind = 'text', role?: 'confirm' | 'tooltip') =>
  copyReasons(text, kind, role, SMALL).filter(r => r.level === 'hard').map(r => r.reason)

test('gates: contrast follows WCAG 2, alpha laid over the theme', async () => {
  expect(contrast('#767676', '#ffffff')?.toFixed(2)).toBe('4.54')
  expect(contrast('#000000', '#ffffff')?.toFixed(0)).toBe('21')
  // 10% black on white is a hairline at about 1.2:1, far under 3:1.
  expect((contrast('#0000001a', '#ffffff') ?? 0) < 1.3).toBe(true)
  expect(contrast('oklch(1 0 0)', '#000000')?.toFixed(0)).toBe('21')
  expect(contrast('color-mix(in oklab, red 50%, blue)', '#fff')).toBe(undefined)
})

test('gates: a control-boundary token under 3:1 fails in the theme it fails in, and var() chains resolve', async () => {
  const css = `
    :root { --gray-a: #0000003d; --background: #ffffff; --card: var(--background); --input: var(--gray-a); --ring: #0b6bcb; }
    .dark { --gray-a: #ffffff8a; --background: #0a0a0a; }
  `
  const rows = tokenContrast(css)
  const failing = rows.filter(r => !r.pass).map(r => `${r.theme} ${r.edge} ${r.surface}`)
  expect(failing).toEqual(['light --input --background', 'light --input --card'])
  expect(rows.filter(r => r.theme === 'dark' && r.edge === '--input').every(r => r.pass)).toBe(true)
  expect(rows.some(r => r.edge === '--ring' && r.theme === 'light' && r.pass)).toBe(true)
})

test('gates: a named control border and a scrollbar thumb are boundaries too', async () => {
  const rows = tokenContrast(':root { --background: #fff; --field-control-border: #eeeeee; --scrollbar-thumb: #8a8a8a; }')
  expect(rows.find(r => r.edge === '--field-control-border')?.pass).toBe(false)
  expect(rows.find(r => r.edge === '--scrollbar-thumb')?.pass).toBe(true)
})

test('gates: copy that narrates what will happen is flagged; a plain empty state is not', async () => {
  expect(reasons('Edits will appear here once you change a setting.')).toContain('narrating copy (R55, R124)')
  expect(reasons('On the current draft only. Comments on the published version stay in its history.')).toContain('narrating copy (R55, R124)')
  expect(reasons('Publish puts them live when you publish.')).toContain('narrating copy (R55, R124)')
  expect(reasons('None yet')).toEqual([])
})

test('gates: a confirm body and a tooltip hold one line of 60 characters; other copy has no such limit', async () => {
  const long = 'Customers see the new shipping rules and the new tax table at once.'
  expect(long.length > ONE_LINE).toBe(true)
  expect(reasons(long, 'text', 'confirm')[0]).toMatch(/^confirm body past one line/)
  expect(reasons(long, 'text', 'tooltip')[0]).toMatch(/^tooltip past one line/)
  expect(reasons('Customers see the new shipping rules at once.', 'text', 'confirm')).toEqual([])
  expect(reasons(long, 'text')).toEqual([])
})

test('gates: the one-line role comes from the dialog body or tooltip tag', async () => {
  expect(roleOfTag('AlertDialogDescription')).toBe('confirm')
  expect(roleOfTag('DialogDescription')).toBe('confirm')
  expect(roleOfTag('TooltipContent')).toBe('tooltip')
  expect(roleOfTag('SheetDescription')).toBe(undefined)
})

test('gates: the rules the copy lint already had still hold', async () => {
  expect(reasons('Calls start when you press Start — nothing runs before.')).toContain('em or en dash')
  expect(reasons('0.5 (default)')).toContain('the word "default"')
  expect(reasons('Data Points Shown', 'title')).toContain('title case')
})
