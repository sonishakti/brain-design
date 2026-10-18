// Pixel crabs for the desk's agents. On a desktop each crab is an SVG that moves by itself, with CSS
// keyframes inside it: an idle crab bobs and blinks, a working crab wobbles, a crab whose stage is
// approved hops. On the terminal it is a mini crab of half-block cells; the working one wobbles there
// too, repainted by the desk's timer. On, a crab's body wears its stage's hue and its hat the deeper
// ink of it; off, the whole crab is grey and still.

import { ROLES } from './desk'

/** How a crab feels: waiting its turn, working, approved, or switched off. */
export type Mood = 'idle' | 'work' | 'done' | 'off'

const BODY = [
  '...CCCCCC...',
  '..CCKCCKCC..',
  'C.CCCCCCCC.C',
  'CCCCCCCCCCCC',
  '..CCCCCCCC..',
  '..C.C..C.C..',
  '.C..C..C..C.',
]

/** A body row swapped for one of the role's own, by row index: a prop in a claw, goggles over the eyes. */
const withRows = (rows: Record<number, string>) => BODY.map((row, i) => rows[i] ?? row)

/**
 * Each crab is a hat on the shared body, and some hold a prop, so each role reads at a glance: the
 * CPO's top hat, the PM's cap and clipboard, the researcher's lens, the UX beret, the UI pencil, the
 * copy quill, QA's goggles, the head's crown and the police cap and badge.
 */
const CRABS: Record<string, string[]> = {
  cpo: ['...HHHHHH...', '...HWWWWH...', '.HHHHHHHHHH.', ...BODY],
  pm: ['............', '..HHHHHH....', '..HHHHHHHHHH', ...withRows({ 1: '..CCKCCKCCWW', 2: 'C.CCCCCCCCWW', 3: 'CCCCCCCCCCWW' })],
  research: ['............', '...HHHHHH...', '..HHHHHHHH..', ...withRows({ 0: '...CCCCCCLLL', 1: '..CCKCCKCL.L', 2: 'C.CCCCCCCLLL', 3: 'CCCCCCCCDCCC' })],
  ux: ['.....H......', '..HHHHHHH...', '.HHHHHHHHH..', ...BODY],
  ui: ['.........Y..', '..HHHHHHYD..', '..HHHHHYHH..', ...BODY],
  copy: ['......WW....', '.....WW.....', '..HHHWHHHH..', ...BODY],
  qa: ['............', '..HHHHHHHH..', '..HHHHHHHH..', ...withRows({ 1: '.DLLKLLKLLD.' })],
  head: ['..G..GG..G..', '..GGGGGGGG..', '..GGRGGRGG..', ...BODY],
  police: ['...HHHHHH...', '..HHHYYHHH..', '.HHHHHHHHHH.', ...BODY],
  illustration: ['.........W..', '..HHHHHHW...', '.HHHHHHHHH..', ...BODY],
  gates: ['....HHHH....', '...HHHHHH...', '.HHHHHHHHHH.', ...BODY],
}

/** The eyes, where an idle crab's lids close for a blink: row 4 of the map, columns 4 and 7. */
const EYES = [
  [4, 4],
  [7, 4],
]

const hexOf = (color: string) => Number.parseInt(color.replace('#', ''), 16)

/** Each agent's hue (its body) and the deeper ink of it (its hat): a stage's own, the police's navy, the check runner's gold. */
const HUES: Record<string, { body: number; hat: number }> = {
  ...Object.fromEntries(Object.values(ROLES).map(role => [role.id, { body: hexOf(role.color), hat: hexOf(role.ink) }])),
  gates: { body: 0xc9a227, hat: 0x7a6012 },
}

/** The pixels every crab shares: the eyes, white, glass, gold, a pencil's yellow, a jewel's red and a dark trim. */
const SHARED_ON: Record<string, number> = { K: 0x1a1a1a, W: 0xf2e6d8, L: 0xd9ecff, G: 0xf2c94c, Y: 0xf2c94c, R: 0xe5484d, D: 0x2b2b2b }
const OFF: Record<string, number> = { C: 0x8a8f98, K: 0x3a3d42, H: 0x5f636b, W: 0xa3a7ad, L: 0xa3a7ad, G: 0xa3a7ad, Y: 0xa3a7ad, R: 0xa3a7ad, D: 0x5f636b }

const colorsOf = (name: string, isOn: boolean): Record<string, number> => {
  if (!isOn) return OFF
  const hue = HUES[name] ?? { body: 0xd97757, hat: 0x8a3315 }
  return { ...SHARED_ON, C: hue.body, H: hue.hat }
}

const hex = (color: number) => `#${color.toString(16).padStart(6, '0')}`

/** The crab's pixels as SVG rects, one unit to the pixel. */
const rectsOf = (name: string, isOn: boolean) => {
  const colors = colorsOf(name, isOn)
  const rects: string[] = []
  ;(CRABS[name] ?? []).forEach((row, y) => {
    ;[...row].forEach((pixel, x) => {
      const color = colors[pixel]
      if (color !== undefined) rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${hex(color)}"/>`)
    })
  })
  return rects.join('')
}

/** The moves, in the crab's own units: a bob of half a pixel, a wobble of 7 degrees, a hop of two pixels with a squash. */
const KEYFRAMES = [
  '@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-.6px)}}',
  '@keyframes walk{0%,100%{transform:translateX(-.5px) rotate(-6deg)}25%{transform:translateX(0) rotate(0) translateY(-.4px)}50%{transform:translateX(.5px) rotate(6deg)}75%{transform:translateX(0) rotate(0) translateY(-.4px)}}',
  '@keyframes hop{0%,100%{transform:translateY(0) scale(1,1)}15%{transform:translateY(0) scale(1.08,.9)}40%{transform:translateY(-2px) scale(.95,1.06)}70%{transform:translateY(0) scale(1.06,.94)}85%{transform:translateY(0) scale(1,1)}}',
  '@keyframes blink{0%,91%,100%{opacity:0}93%,97%{opacity:1}}',
  '@keyframes fall{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(16px) rotate(200deg);opacity:0}}',
].join('')

/** Idle crabs bob, a working crab walks, an approved crab hops once and rests. */
const MOVES: Record<Mood, string> = {
  idle: 'bob 2.6s ease-in-out infinite',
  work: 'walk .8s ease-in-out infinite',
  done: 'hop .9s ease-out 1 both',
  off: 'none',
}

const STILL = '@media (prefers-reduced-motion:reduce){.c,.e,.f{animation:none!important}}'

/** One crab's group: its body, moving as its mood says, and lids that blink while it is on. */
const crabGroup = (name: string, mood: Mood, delay: number) => {
  const isOn = mood !== 'off'
  const body = colorsOf(name, isOn).C ?? 0x8a8f98
  const lids = isOn
    ? `<g class="e" style="animation-delay:${(delay * 1.7).toFixed(2)}s">${EYES.map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${hex(body)}"/>`).join('')}</g>`
    : ''
  return `<g class="c" style="animation:${MOVES[mood]};animation-delay:${delay.toFixed(2)}s">${rectsOf(name, isOn)}${lids}</g>`
}

const STYLE = `<style>.c{transform-box:fill-box;transform-origin:50% 100%}.e{opacity:0;animation:blink 4.2s infinite}.f{opacity:0;animation:fall 2.8s ease-in 1 both}${KEYFRAMES}${STILL}</style>`

/**
 * The crab as an SVG document that moves by itself: `size` CSS pixels a side, two pixels of headroom
 * above it so a hop never clips. `delay` (seconds) keeps a column of crabs from moving in step.
 */
export const crabSvg = (name: string, mood: Mood, size = 24, delay = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 -2 12 12" shape-rendering="crispEdges">${STYLE}${crabGroup(name, mood, mood === 'done' ? 0 : -delay)}</svg>`

/** Colours of the confetti over a finished sprint. */
const CONFETTI = ['#D97757', '#14A6CB', '#22B585', '#F2C94C', '#8F86E8', '#E0608D']

/** Every crab of a finished sprint in a row, hopping one after another under falling confetti. */
export const paradeSvg = (names: string[], size = 22) => {
  const step = 14
  const width = Math.max(1, names.length) * step
  const crabs = names
    .map((name, i) => `<g transform="translate(${i * step + 1} 0)">${crabGroup(name, 'done', i * 0.18)}</g>`)
    .join('')
  const bits = Array.from({ length: Math.max(6, names.length * 2) }, (_, i) => {
    const x = ((i * 37) % 100) * (width / 100)
    const color = CONFETTI[i % CONFETTI.length] ?? '#D97757'
    return `<rect class="f" x="${x.toFixed(1)}" y="-8" width="1.2" height="1.8" fill="${color}" style="animation-delay:${((i * 0.29) % 2.8).toFixed(2)}s"/>`
  }).join('')
  const unit = size / 12
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width * unit)}" height="${Math.round(20 * unit)}" viewBox="0 -10 ${width} 20" shape-rendering="crispEdges">${STYLE}${bits}${crabs}</svg>`
}

// ------------------------------------------------------------------ the terminal's mini crab

/**
 * The mini crab, 8 pixels by 4: a free top row, so a column of crabs never runs together; then raised
 * claws around its hat, a body with two eyes, and four legs.
 */
const MINI = ['........', 'C.CHHC.C', 'CCKCCKCC', '.C.CC.C.']

/** The legs of the walk's second step: the outer pair in, the inner pair out. */
const STEP = 'C..CC..C'

export const MINI_COLUMNS = 9
export const MINI_ROWS = 2

const DEFAULT = 0x01000000
const UPPER = 0x2580
const LOWER = 0x2584

/**
 * The mini crab as terminal cells, two pixels to a cell, in a box one column wider than the crab: a
 * working crab steps one column right on odd frames, which reads as a wobble.
 */
export const crabMiniCells = (name: string, mood: Mood, frame = 0) => {
  const colors = colorsOf(name, mood !== 'off')
  // A working crab walks in two frames: a step right with the other legs down, then back.
  const isStep = mood === 'work' && frame % 2 === 1
  const dx = isStep ? 1 : 0
  const map = isStep ? [...MINI.slice(0, 3), STEP] : MINI
  const at = (x: number, y: number) => colors[map[y]?.[x - dx] ?? '.']
  const words: number[] = []
  for (let row = 0; row < MINI_ROWS; row += 1) {
    for (let x = 0; x < MINI_COLUMNS; x += 1) {
      const top = at(x, row * 2)
      const bottom = at(x, row * 2 + 1)
      if (top !== undefined) words.push(UPPER, top, bottom ?? DEFAULT)
      else if (bottom !== undefined) words.push(LOWER, bottom, DEFAULT)
      else words.push(0x20, DEFAULT, DEFAULT)
    }
  }
  return encode(words)
}

const encode = (words: number[]) => {
  const bytes = new Uint8Array(Uint32Array.from(words).buffer)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}
