// The desk's words and files: the roles, the Build steps and the Fix checklist with their tags, the
// project files it reads, the blocks it adds to a prompt, and the cross-check of the agent's report.
// Nothing here talks to the engine, so all of it is tested directly.

import type { Launch, LaunchGroup, Mode, NorthStar, Queued, Skipped, Tagged } from '../types'

/** A role the desk hands work to: its crab, its model and its knowledge card. */
export type Role = { id: string; name: string; model: 'Opus' | 'Sonnet' | 'Haiku'; card: string; color: string; ink: string }

export const ROLES: Record<string, Role> = {
  cpo: { id: 'cpo', name: 'CPO', model: 'Opus', card: 'plan', color: '#E0B13A', ink: '#2B2B2B' },
  pm: { id: 'pm', name: 'PM', model: 'Opus', card: 'define', color: '#5BAA3C', ink: '#2E5E1B' },
  research: { id: 'research', name: 'UX researcher', model: 'Sonnet', card: 'research', color: '#1FB59A', ink: '#0B5E50' },
  ux: { id: 'ux', name: 'UX designer', model: 'Opus', card: 'ux', color: '#9B6DE0', ink: '#4F2F8F' },
  ui: { id: 'ui', name: 'UI designer', model: 'Opus', card: 'ui', color: '#14A6CB', ink: '#0B5F76' },
  copy: { id: 'copy', name: 'Copy', model: 'Sonnet', card: 'copy', color: '#B07C5C', ink: '#5E3B25' },
  qa: { id: 'qa', name: 'QA', model: 'Sonnet', card: 'qa', color: '#F08A24', ink: '#7A3F08' },
  head: { id: 'head', name: 'Head of design', model: 'Opus', card: 'head', color: '#E5484D', ink: '#8A1E22' },
  police: { id: 'police', name: 'Police', model: 'Opus', card: 'police', color: '#3B4FC4', ink: '#1A2466' },
}

const roleOf = (id: string): Role => ROLES[id] ?? (ROLES.ui as Role)

/** Who does the work, on which model, and where they read first. */
export const ownerLine = (roleId: string, plugin: string) => {
  const role = roleOf(roleId)
  return `${role.name} on ${role.model}, reading the "## Card" section of ${plugin}/knowledge/${role.card}.md first`
}

// ------------------------------------------------------------------ the checklists

/** One checklist item: its tag, its words, and whether it is ticked until the designer changes it. */
export type Item = { tag: string; text: string; isOn: boolean }

/** One Build step: its tag, its role and its checklist. */
export type Step = { id: string; tag: string; name: string; role: string; items: Item[] }

const item = (tag: string, text: string, isOn = true): Item => ({ tag, text, isOn })

/** The five Build steps, in order. Each item is a best practice the agent must do or say why it skipped. */
export const STEPS: Step[] = [
  {
    id: 'stars',
    tag: 'B1',
    name: 'North stars',
    role: 'cpo',
    items: [
      item('B1.1', 'Name the moment the customer gets value, in one line'),
      item('B1.2', 'Pick at most two north stars a team can move every week'),
      item('B1.3', 'Give each a goal number and its scope, never a date'),
      item('B1.4', 'Research the closest competitors and benchmarks first', false),
      item('B1.5', 'Save the strategy, objective and north stars to work/northstars.md'),
      item('B1.6', 'Name one guardrail metric that must not get worse'),
    ],
  },
  {
    id: 'scope',
    tag: 'B2',
    name: 'Scope',
    role: 'pm',
    items: [
      item('B2.1', 'Read the task list in work/ and the API docs'),
      item('B2.2', 'Pull the latest call notes into work/ notes'),
      item('B2.3', 'Give each item one verdict: add, keep, descope, blocked or ask'),
      item('B2.4', 'Cite the source of each verdict: call and minute, doc section or task'),
      item('B2.5', 'Change no task until I confirm'),
    ],
  },
  {
    id: 'plan',
    tag: 'B3',
    name: 'Stories and plan',
    role: 'pm',
    items: [
      item('B3.1', 'Write one user story per in-scope item, tied to a north star'),
      item('B3.2', 'Write "Done when" lines a person can check'),
      item('B3.3', 'Order the stories, smallest useful one first, and start it now'),
      item('B3.4', 'Plan fixed phases with dates', false),
      item('B3.5', 'Give each task one owner, a priority and a release'),
      item('B3.6', 'Set a stop rule to test later in PostHog: stop if X by date Y', false),
    ],
  },
  {
    id: 'ux',
    tag: 'B4',
    name: 'UX',
    role: 'ux',
    items: [
      item('B4.1', 'Read what exists first: research, decisions and the history of the screen'),
      item('B4.2', 'Research how at least four competitors solve the job'),
      item('B4.3', 'List everything the live or previous screen has: every filter, menu item, option, column, action and state'),
      item('B4.4', 'Map every path: happy, rainy, empty and error, each with a way back and a way out'),
      item('B4.5', 'Start from the component library\'s own patterns; try a new pattern or interaction where it serves the job better, and say why'),
      item('B4.6', 'Cover first run and permission denied, such as microphone access'),
      item('B4.7', 'Check for dark patterns: hidden costs, forced renewals, shaming opt-outs, pre-ticked consent'),
    ],
  },
  {
    id: 'ui',
    tag: 'B5',
    name: 'UI',
    role: 'ui',
    items: [
      item('B5.1', 'Build only from library components; propose a new one with proof'),
      item('B5.2', 'Use colour tokens by role, never a raw hex value'),
      item('B5.3', 'Use the type scale and spacing steps only, never a raw pixel value'),
      item('B5.4', 'Draw every state: hover, focus, disabled, loading, empty and error'),
      item('B5.5', 'Pass contrast in light and dark: 4.5:1 text, 3:1 borders and focus, targets 24 px'),
      item('B5.6', 'Carry over every item from the B4.3 list, or name each one dropped and why'),
      item('B5.7', 'Write the copy: verbs first, sentence case, no filler (Copy on Sonnet)'),
      item('B5.8', 'Stress-test long strings and a second language: nothing clips'),
      item('B5.9', 'Keep personal data out of logs, URLs and shared views'),
      item('B5.10', 'Animate the key interactions with the stageshow skill: one cause per motion, short and calm'),
    ],
  },
  {
    id: 'measure',
    tag: 'B6',
    name: 'Measure',
    role: 'qa',
    items: [
      item('B6.1', 'Read both north stars from PostHog; if it is not connected, say so and change nothing'),
      item('B6.2', 'Read the KPI of each live feature'),
      item('B6.3', 'Name the one step to change next'),
    ],
  },
]

/** One Fix check: the role that owns it, and how to check it when the name alone is not enough. */
export type FixItem = Item & { role: string; how?: string }

/** What Fix can check, with the role that owns each. A shorter list than Build. */
export const FIX_ITEMS: FixItem[] = [
  {
    ...item('F1', 'Carried over from production', false),
    role: 'ux',
    how: 'list every filter, menu item, menu option, column, action and state on the previous build or production, from its code and its live screen, then confirm each one exists here and name every one that is missing',
  },
  { ...item('F2', 'Information architecture', false), role: 'ux' },
  { ...item('F3', 'Flows', false), role: 'ux' },
  { ...item('F4', 'Buttons', false), role: 'ui' },
  { ...item('F5', 'Colour tokens', false), role: 'ui', how: 'every colour comes from a token by role, never a raw hex value' },
  { ...item('F6', 'Type scale', false), role: 'ui' },
  { ...item('F7', 'Spacing', false), role: 'ui' },
  { ...item('F8', 'States', false), role: 'ui', how: 'hover, focus, disabled, loading, empty and error are all drawn' },
  { ...item('F9', 'Light and dark', false), role: 'qa', how: '4.5:1 text, 3:1 borders and focus, in both themes' },
  { ...item('F10', 'Copy', false), role: 'copy' },
  { ...item('F11', 'Design system drift', false), role: 'ui', how: 'run `npx --yes ahoybuoy@0.8.11 drift check --json` on the changed files' },
  { ...item('F12', 'Target sizes', false), role: 'qa', how: 'measure the smallest target: 24 by 24 CSS px on web, 44 pt on iOS, 48 dp on Android' },
  { ...item('F13', 'Long strings and a second language', false), role: 'ui', how: 'nothing clips or overflows' },
  { ...item('F14', 'Dark patterns', false), role: 'ux', how: 'no hidden costs, forced renewals, shaming opt-outs or pre-ticked consent' },
  { ...item('F15', 'Personal data', false), role: 'qa', how: 'none in logs, URLs or shared views' },
]

/** Whether an item is ticked: the designer's choice, else its default. */
export const isTicked = (one: Item, checked: Record<string, boolean>) => checked[one.tag] ?? one.isOn

/** How work/northstars.md is written, so the desk can read it back. */
export const STARS_FORMAT = 'Write work/northstars.md as `Strategy: <one line>`, `Objective: <one line>`, then one line per north star: `- <goal> · <name> · <scope>`.'

/** The block for one Build step: its ticked items, tagged, handed to its role. */
export const buildBlock = (step: Step, checked: Record<string, boolean>, plugin: string): Queued => {
  const ticked = step.items.filter(one => isTicked(one, checked))
  return {
    key: `build|${step.id}`,
    title: `Build · ${step.name} (${step.tag})`,
    lines: [
      `${step.name}, by the ${ownerLine(step.role, plugin)}:`,
      ...ticked.map(one => `- [${one.tag}] ${one.text}`),
      ...(step.id === 'stars' && ticked.some(one => one.tag === 'B1.5') ? [STARS_FORMAT] : []),
    ],
    tags: ticked.map(one => ({ tag: one.tag, text: one.text })),
  }
}

/** The block for a Fix check: each ticked item on the chosen scope, handed to the role that owns it. */
export const fixBlock = (scope: string, checked: Record<string, boolean>, plugin: string, library = ''): Queued => {
  const ticked = FIX_ITEMS.filter(one => isTicked(one, checked)).map(one =>
    one.tag === 'F11' && library !== '' ? { ...one, how: `${one.how}, against ${library}` } : one,
  )
  return {
    key: `fix|${scope}`,
    title: `Fix · ${scope}`,
    lines: [
      `Check ${scope} for each item below. Where something is wrong or missing, fix it at the root, never at a call site:`,
      ...ticked.map(one => `- [${one.tag}] ${one.text}: ${roleOf(one.role).name} on ${roleOf(one.role).model}${one.how === undefined ? '' : `; ${one.how}`}`),
    ],
    tags: ticked.map(one => ({ tag: one.tag, text: `${one.text} on ${scope}` })),
  }
}

/** The police, called by hand: audit the last turn and write the case. Carries no tags. */
export const policeBlock = (plugin: string, brain: string, skipped: Skipped[] = []): Queued => ({
  key: 'police',
  title: 'Police',
  lines: [
    `Police, by the ${ownerLine('police', plugin)}: audit the last turn against the checklist it was given and the hard rules in ${brain}/AGENTS.md.`,
    ...(skipped.length > 0 ? [`It left out: ${skipped.map(one => one.tag).join(', ')}.`] : []),
    'Name what was skipped or broken, then write a three-part case: what happened, why it was missed, and the new rule with its check.',
  ],
  tags: [],
})

/** Send back: do the skipped items now, with the same tags, so the next report is checked again. */
export const sendBackBlock = (skipped: Skipped[]): Queued => ({
  key: 'sendback',
  title: 'Send back',
  lines: ['Do these now; they were skipped in the last turn:', ...skipped.map(one => `- [${one.tag}] ${one.text}`)],
  tags: skipped.map(one => ({ tag: one.tag, text: one.text })),
})

/** Check current numbers: ask for the north stars from PostHog, in chat. No tags. */
export const numbersBlock = (stars: NorthStar[]): Queued => ({
  key: 'numbers',
  title: 'Check current numbers',
  lines: [
    `Run PostHog and report the current numbers for ${stars.length === 0 ? 'the north stars' : stars.map(one => `${one.goal} (${one.scope}, goal ${one.big})`).join(' and ')}. If PostHog is not connected, say so and change nothing.`,
  ],
  tags: [],
})

/** Every tag the queue carries, in order, each once. */
export const tagsOf = (queue: Queued[]): Tagged[] => {
  const seen = new Set<string>()
  const out: Tagged[] = []
  for (const block of queue) for (const one of block.tags) if (!seen.has(one.tag)) {
    seen.add(one.tag)
    out.push(one)
  }
  return out
}

/** The step a tag belongs to, in words: the Build step's name, or Fix. */
export const stepNameOf = (tag: string) =>
  STEPS.find(step => step.items.some(one => one.tag === tag))?.name ?? (/^F\d/.test(tag) ? 'Fix' : /^S\d/.test(tag) ? 'Set-up' : '')

/** A table cell: one line, no pipes. */
const cell = (text: string) => text.replace(/\|/g, '/').replace(/\s+/g, ' ').trim()

/**
 * The report the agent ends with: one row per check, its step and the check in words, so the designer reads
 * the result without decoding tags. The desk fills Tag, Step and Check; the agent fills Status and Note.
 */
export const reportTable = (tags: Tagged[]) =>
  [
    `End your reply with this table, one row per check, ${tags.length} in all. Fill Status with done or skipped, and Note with why for a skip. Keep each Tag as written; the desk checks every row.`,
    '',
    '| Tag | Step | Check | Status | Note |',
    '|---|---|---|---|---|',
    ...tags.map(one => `| ${one.tag} | ${stepNameOf(one.tag)} | ${cell(one.text)} |  |  |`),
  ].join('\n')

/** The text the next prompt carries: the phase, every queued block, then one report rule for all the tags. */
export const promptOf = (queue: Queued[], phase = '', library = ''): string | undefined => {
  if (queue.length === 0 && phase === '') return undefined
  const tags = tagsOf(queue)
  const parts = ['Design desk', ...(phase === '' ? [] : [phase]), ...queue.map(block => block.lines.join('\n'))]
  if (tags.length > 0) {
    parts.push(reportTable(tags))
    if (tags.some(one => SYSTEM_TAGS.has(one.tag))) parts.push(systemAsk(library))
  }
  return parts.join('\n\n')
}

// ------------------------------------------------------------------ the cross-check

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * What the agent left out: each expected tag the answer never reports as done. A tag reported
 * skipped keeps its reason; a tag never mentioned says so.
 */
export const crossCheck = (expected: Tagged[], answer: string): Skipped[] =>
  expected.flatMap(one => {
    // The table row first (| Tag | Step | Check | Status | Note |), then the older one-line form (Tag · done).
    const row = new RegExp(`\\|\\s*\\[?${escape(one.tag)}\\]?\\s*\\|(?:[^|\\n]*\\|){2}\\s*\\**(done|skipped)\\b[^|\\n]*\\|\\s*([^|\\n]*)`, 'i').exec(answer)
    const line = row ?? new RegExp(`\\[?${escape(one.tag)}\\]?\\s*·\\s*(done|skipped)\\b(?:\\s*·\\s*([^\\n\`]+))?`, 'i').exec(answer)
    if (line !== null && (line[1] ?? '').toLowerCase() === 'done') return []
    return [{ tag: one.tag, text: one.text, reason: line === null ? 'not reported' : (line[2] ?? '').trim() || 'skipped, no reason given' }]
  })

// ------------------------------------------------------------------ the tag in the message box

/** The short name of a queued block, as the tag in the message box shows it. */
export const shortName = (block: Queued) =>
  block.key.startsWith('build|') ? block.title.replace(/^Build · /, '').replace(/\s*\(B\d+\)$/, '') : block.title

/** The tag the message box carries while blocks wait: `[Desk: Scope, Fix · This build] `. Empty with none. */
export const markerOf = (queue: Queued[]) => (queue.length === 0 ? '' : `[Desk: ${queue.map(shortName).join(', ')}] `)

/** A message without the desk's tag at its start. */
export const withoutMarker = (text: string) => text.replace(/^\s*\[Desk:[^\]\n]*\]\s*/, '')

/** What the message says once the tag is taken off; a bare tag still sends, as a request to run the checks. */
export const ownWords = (text: string) => {
  const rest = withoutMarker(text)
  return rest.trim() === '' && text.trim() !== '' ? 'Run the desk checks below.' : rest
}

// ------------------------------------------------------------------ followed: how much the agent did

/** The tags that measure the design system: components, colour, type, spacing and drift. */
export const SYSTEM_TAGS = new Set(['B5.1', 'B5.2', 'B5.3', 'F5', 'F6', 'F7', 'F11'])

/** The one extra report line those tags ask for. */
export const systemAsk = (library = '') =>
  `Then one more line, \`System · <n>%\`: the share of components, colours, type and spacing on the changed screens that come from ${library === '' ? "this project's own library" : library}.`

/** The System share the agent reported, 0 to 100, or null when it reported none. */
export const systemOf = (answer: string): number | null => {
  const hit = /\bSystem\s*·\s*(\d{1,3}(?:\.\d+)?)\s*%/i.exec(answer)
  return hit === null ? null : Math.min(100, Math.max(0, Math.round(Number(hit[1]))))
}

/** Which mode a tag belongs to: B is Build, F is Fix; setup and the rest count toward neither. */
export const modeOfTag = (tag: string): Mode | null => (/^B\d/.test(tag) ? 'build' : /^F\d/.test(tag) ? 'fix' : null)

/** One mode's last measure: the share of its tags reported done, and the System share; null until measured. */
export type Score = { checklist: number | null; system: number | null }
export type Followed = Record<Mode, Score>
export const NO_FOLLOWED: Followed = { build: { checklist: null, system: null }, fix: { checklist: null, system: null } }

/**
 * The scores after one report. Each mode the prompt carried tags for gets the share of those tags done;
 * the System share goes to the modes whose tags asked for it. A mode the prompt left out keeps its last score.
 */
export const followedOf = (before: Followed, expected: Tagged[], missed: Skipped[], answer: string): Followed => {
  const system = systemOf(answer)
  const lost = new Set(missed.map(one => one.tag))
  const next: Followed = { build: { ...before.build }, fix: { ...before.fix } }
  for (const which of ['build', 'fix'] as const) {
    const mine = expected.filter(one => modeOfTag(one.tag) === which)
    if (mine.length === 0) continue
    const done = mine.filter(one => !lost.has(one.tag)).length
    next[which].checklist = Math.round((done / mine.length) * 100)
    if (system !== null && mine.some(one => SYSTEM_TAGS.has(one.tag))) next[which].system = system
  }
  return next
}

// ------------------------------------------------------------------ which Build steps are done

/**
 * The Build steps done after one report: a step whose tags rode this round and all came back done joins
 * the list; one with a tag skipped leaves it, to be done again. Steps that did not ride keep their state.
 */
export const stepsDoneAfter = (before: string[], expected: Tagged[], missed: Skipped[]): string[] => {
  const lost = new Set(missed.map(one => one.tag))
  const rode = new Set(expected.map(one => one.tag))
  const done = new Set(before)
  for (const step of STEPS) {
    const mine = step.items.map(one => one.tag).filter(tag => rode.has(tag))
    if (mine.length === 0) continue
    if (mine.some(tag => lost.has(tag))) done.delete(step.id)
    else done.add(step.id)
  }
  return STEPS.map(step => step.id).filter(id => done.has(id))
}

// ------------------------------------------------------------------ the project's own library

/**
 * What this project's design system is, in a few words: "## Design system" in the rules file wins,
 * else a shadcn components.json gives its components folder and its tokens file. Empty when neither says.
 */
export const libraryOf = (componentsJson: string, rulesText = ''): string => {
  const named = listUnder(rulesText, /design system/i)[0]
  if (named !== undefined) return named
  try {
    const config = JSON.parse(componentsJson) as { $schema?: string; aliases?: { ui?: string; components?: string }; tailwind?: { css?: string } }
    const folder = (config.aliases?.ui ?? (config.aliases?.components === undefined ? '' : `${config.aliases.components}/ui`)).replace(/^[@~]\//, '')
    const kit = /shadcn/i.test(config.$schema ?? '') ? 'shadcn' : 'the component library'
    if (folder === '') return ''
    return `${kit} in ${folder}${config.tailwind?.css ? `, tokens in ${config.tailwind.css}` : ''}`
  } catch {
    return ''
  }
}

// ------------------------------------------------------------------ the files

/** Where the desk reads, under the project folder: the work system's files. */
export const FILES = { stars: 'work/northstars.md', registry: 'work/registry.yaml', work: 'work' } as const

/** What a fresh project shows: a template, never a product's own goals. */
export const PLACEHOLDER_STARS: NorthStar[] = [
  { big: '--', goal: 'Not set yet', scope: '' },
  { big: '--', goal: 'Not set yet', scope: '' },
]

/** The bullet lines of a file, without the bullet. */
const bullets = (text: string) =>
  text
    .split('\n')
    .map(line => /^\s*[-*]\s+(.+?)\s*$/.exec(line)?.[1] ?? '')
    .filter(line => line !== '')

/** work/northstars.md: `- < 2 min · Time to first value · p80 of new users`, two at most. */
/** The strategy and the objective above the north stars: `Strategy: ...` and `Objective: ...` lines. */
export const parseGoals = (text: string): { strategy: string; objective: string } => {
  const line = (name: string) => new RegExp(`^\\s*(?:[-*]\\s*)?\\**${name}\\**\\s*:\\s*\\**\\s*(.+?)\\s*$`, 'im').exec(text)?.[1] ?? ''
  return { strategy: line('Strategy'), objective: line('Objective') }
}

export const parseNorthStars = (text: string): NorthStar[] =>
  bullets(text)
    .map(line => line.split(/\s+·\s+/).map(part => part.trim()))
    .filter(parts => parts.length >= 2 && (parts[0] ?? '') !== '' && (parts[1] ?? '') !== '')
    .slice(0, 2)
    .map(([big = '', goal = '', ...scope]) => ({ big, goal, scope: scope.join(' · ') }))

/** Each stage of the work system, in the group the launch bar counts it in. Descoped is left out. */
export const STAGE_GROUP: Record<string, LaunchGroup | null> = {
  open: 'todo',
  research: 'wip',
  ux: 'wip',
  ui: 'wip',
  build: 'wip',
  qa: 'wip',
  review: 'review',
  done: 'done',
  blocked: 'blocked',
  descoped: null,
}

/** The frontmatter of a feature file, between its two `---` lines. */
const frontmatterOf = (text: string) => /^---\s*\n([\s\S]*?)\n---/m.exec(text)?.[1] ?? ''

/** The stage of every task in a feature file: indented `stage:` lines under `tasks:`; the feature's own when it has none. */
export const stagesOf = (text: string): string[] => {
  const front = frontmatterOf(text)
  const tasks = /^tasks:\s*$/m.exec(front)
  const scan = tasks === null ? '' : front.slice(tasks.index)
  const taskStages = [...scan.matchAll(/^\s+(?:-\s+)?stage:\s*["']?([A-Za-z]+)/gm)].map(match => match[1] ?? '')
  if (taskStages.length > 0) return taskStages
  const own = /^stage:\s*["']?([A-Za-z]+)/m.exec(front)?.[1]
  return own === undefined ? [] : [own]
}

/** A feature's name from its file: the `name:` field, else the file name without its F number. */
export const featureName = (text: string, file: string) => {
  const named = /^name:\s*["']?(.+?)["']?\s*$/m.exec(frontmatterOf(text))?.[1]
  if (named !== undefined && named !== '') return named
  const base = file.replace(/\.md$/, '').replace(/^F\d+-/, '')
  return base.replace(/-/g, ' ').replace(/^./, first => first.toUpperCase())
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2026-10-22" as "22 Oct". */
export const shortDate = (iso: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (match === null) return iso
  return `${Number(match[3])} ${MONTHS[Number(match[2]) - 1] ?? ''}`.trim()
}

/** The next release in work/registry.yaml: the first dated one on or after today, else the last. */
export const nextRelease = (registry: string, today: string): { name: string; date: string } | null => {
  const section = /^releases:\s*\n((?:[ \t]+.*\n?|\s*\n)*)/m.exec(registry)?.[1] ?? ''
  const releases: { name: string; date: string }[] = []
  for (const chunk of section.split(/^\s*-\s+/m).slice(1)) {
    const name = /(?:^|\n)\s*name:\s*["']?(.+?)["']?\s*(?:\n|$)/.exec(`\n${chunk}`)?.[1] ?? ''
    const date = /(?:^|\n)\s*date:\s*["']?(\d{4}-\d{2}-\d{2})/.exec(`\n${chunk}`)?.[1] ?? ''
    if (date !== '') releases.push({ name, date })
  }
  if (releases.length === 0) return null
  releases.sort((a, b) => a.date.localeCompare(b.date))
  return releases.find(one => one.date >= today) ?? releases[releases.length - 1] ?? null
}

/** The launch from every task stage and the next release. Null without a release or a task. */
export const launchOf = (stages: string[], release: { name: string; date: string } | null): Launch | null => {
  const counts: Record<LaunchGroup, number> = { done: 0, wip: 0, review: 0, blocked: 0, todo: 0 }
  for (const stage of stages) {
    const group = STAGE_GROUP[stage.toLowerCase()]
    if (group !== null && group !== undefined) counts[group] += 1
  }
  const total = counts.done + counts.wip + counts.review + counts.blocked + counts.todo
  if (release === null && total === 0) return null
  return { release: release?.name ?? '', date: release === null ? '' : shortDate(release.date), counts, total }
}

/** A group's share of the launch, rounded: "33". */
export const shareOf = (launch: Launch, group: LaunchGroup) => (launch.total === 0 ? 0 : Math.round((launch.counts[group] / launch.total) * 100))

/** A line cut to fit one row of the band. */
export const shortLine = (line: string, room = 90) => (line.length <= room ? line : `${line.slice(0, room - 1).trimEnd()}…`)

// ------------------------------------------------------------------ the two phases

/** What the project's rules file lists for each phase. Empty lists when the file names none. */
export type PhaseRules = { design: string[]; handoff: string[]; source: string }

export const NO_RULES: PhaseRules = { design: [], handoff: [], source: '' }

/** The rules files the desk reads, in order: the first with both lists wins. */
export const RULES_FILES = ['CLAUDE.local.md', 'CLAUDE.md', 'AGENTS.md'] as const

/** The bullets under the first heading that matches, up to the next heading. */
const listUnder = (text: string, heading: RegExp) => {
  const lines = text.split('\n')
  const at = lines.findIndex(line => /^#{1,6}\s/.test(line) && heading.test(line))
  if (at < 0) return []
  const out: string[] = []
  for (const line of lines.slice(at + 1)) {
    if (/^#{1,6}\s/.test(line)) break
    const bullet = /^\s*(?:[-*]|\d+\.)\s+(.+?)\s*$/.exec(line)?.[1]
    if (bullet !== undefined) out.push(bullet.replace(/`/g, ''))
  }
  return out
}

/** A rules file's two lists: under a "Design phase" heading and under a "Hand-off" heading. */
export const parsePhaseRules = (text: string, source: string): PhaseRules => {
  const design = listUnder(text, /design phase/i)
  const handoff = listUnder(text, /hand-?\s?off/i)
  return design.length === 0 && handoff.length === 0 ? NO_RULES : { design, handoff, source }
}

/** The line under the switch, as board 16 says it. */
export const SWITCH_LINE = {
  off: 'Off: design only. Skips merge, typecheck and tests.',
  on: 'On: merges, typechecks, tests, then opens the pull request.',
}

const rulesLines = (steps: string[], source: string) =>
  steps.length === 0 ? [] : [`Run exactly these, from ${source}; add no step it does not list:`, ...steps.map(step => `- ${step}`)]

/** What the design phase tells the agent, with every Build or Fix block. */
export const designPrompt = (rules: PhaseRules) =>
  [
    'Design phase: nothing goes to engineers yet. The bar is pixel-perfect UI and excellent UX; lean means fewer engineering checks, never lower design quality.',
    "Use the project's own components and tokens, keep data going through the data layer, and change only the allowed folders.",
    'Push, deploy to the review link, and check the changed screen once, in light and dark.',
    'Skip merging the shared branch (that happens once a day), typecheck and tests, and say in one line which you skipped.',
    'One idea per session; past about 150k tokens of history, suggest a fresh session. No multi-agent runs unless I ask.',
    ...rulesLines(rules.design, rules.source),
  ].join('\n')

/** What the hand-off tells the agent, with every Build or Fix block and on the word "hand-off". */
export const handoffPrompt = (rules: PhaseRules) =>
  [
    'Hand-off: the team approved this design; make it ready for engineers, and change nothing the team approved.',
    "Merge the shared branch, keeping the engineers' data and API logic.",
    'Typecheck and fix. Run the tests and fix them; where a test checks wording, rewrite it to check behaviour.',
    'Screenshot every state of the changed screens and compare each with the approved review link.',
    'Record the demo video with agent-screenplay (https://github.com/gmpetrov/agent-screenplay): the approved flow end to end, then link it in the pull request.',
    'Then push to the final branch and update the pull request.',
    'End with two short lists: what you fixed, and what still needs an engineer, each line starting "Needs an engineer:".',
    ...rulesLines(rules.handoff, rules.source),
  ].join('\n')

/** The one question for a push that names neither phase. */
export const ASK_PHASE = 'Before you push, ask me one question and wait: "Design push or hand-off?"'

/** Words that turn hand-off on, desk open or closed. */
export const isHandoffAsk = (text: string) => /\bhand-?\s?off\b/i.test(text)

/** A design push that names neither phase: it gets the one question. */
/** Pushes that are not design rounds: a repo, the brain, a mod or a package. They never get the phase question. */
const NOT_DESIGN = /\b(repo|repository|brain|mod|plugin|package|library|npm|github|gist)\b/i

export const isUnclearPush = (text: string) =>
  /\b(push|deploy|ship)\b/i.test(text) && !isHandoffAsk(text) && !NOT_DESIGN.test(text) && !/\bdesign push\b|\breview link\b|\bfinal designs?\b/i.test(text)

// ------------------------------------------------------------------ a new version

/** The setup checklist for a new epic, feature set or version, tagged so a skip shows. */
export const SETUP_ITEMS: Item[] = [
  item('S1', 'Ask me which shared branch is the base. Never guess'),
  item('S2', 'Take the base once into a work branch and a final branch'),
  item('S3', 'Name the review link and the final link'),
  item('S4', 'Update the allowed folders'),
  item('S5', 'Update any scripts that name the old base'),
]

export const setupBlock = (): Queued => ({
  key: 'setup',
  title: 'New version setup',
  lines: ['Set up the new version before the first push, in this order:', ...SETUP_ITEMS.map(one => `- [${one.tag}] ${one.text}`), 'Only then the first push.'],
  tags: SETUP_ITEMS.map(one => ({ tag: one.tag, text: one.text })),
})

// ------------------------------------------------------------------ after a hand-off

/** The lines of an answer that name what still needs an engineer. */
export const needsEngineer = (answer: string) =>
  answer
    .split('\n')
    .map(line => /needs an engineer:\s*(.+?)\s*$/i.exec(line.replace(/^[\s>*-]+/, ''))?.[1] ?? '')
    .filter(line => line !== '' && !/^none\.?$/i.test(line))

/** Whether the queue holds Build or Fix work: the blocks the phase prompt rides with. */
export const isWork = (queue: Queued[]) => queue.some(block => block.key.startsWith('build|') || block.key.startsWith('fix|') || block.key === 'sendback')

// ------------------------------------------------------------------ Build or Fix from the designer's words

/** Words that mean fixing what exists, and words that mean making something new. Whole words, any case. */
const FIX_WORDS = /\b(fix(es|ed|ing)?|bugs?|broken|break(s|ing)?|audit|qa|review|polish|wrong|issues?|regressions?|misalign(ed)?|off by|doesn'?t work|not working|compare|drift|clean ?up|tidy|cleanup)\b/gi
const BUILD_WORDS = /\b(build|create|new|add|make|explore|prototype|idea|concept|from scratch|start|design (a|an|the) new)\b/gi

/**
 * Which tab the designer's message points to. A fixing word weighs two making words, since "fix the new page"
 * is a fix; null on a tie or a message too short to tell. The desk's own tag never counts.
 */
export const modeOfWords = (text: string): Mode | null => {
  const words = withoutMarker(text)
  if (words.trim().length < 4) return null
  const fix = 2 * (words.match(FIX_WORDS)?.length ?? 0)
  const build = words.match(BUILD_WORDS)?.length ?? 0
  return fix > build ? 'fix' : build > fix ? 'build' : null
}

/** Whether a project opens the desk with every chat: its folder is on the designer's own list, kept by the desk. */
export const opensHere = (list: unknown, project: string) => Array.isArray(list) && list.includes(project)
export const withProject = (list: unknown, project: string, isOn: boolean) => {
  const now = Array.isArray(list) ? list.filter((one): one is string => typeof one === 'string' && one !== project) : []
  return isOn ? [...now, project] : now
}

/** The blank QA deliverable page: a run that makes one copies it and fills it, keeping its format. */
export const QA_TEMPLATE = 'templates/qa-deliverable.html'
const QA_WORDS = /\b(qa|audit|fe vs design|design vs fe|front-?end versus design)\b/i
export const isQaAsk = (text: string) => QA_WORDS.test(withoutMarker(text))
export const qaTemplateLine = (plugin: string) =>
  `If this makes a QA deliverable page, start from the blank template ${plugin}/${QA_TEMPLATE}: copy it, add one row per issue, and keep its title line, columns, fields, classes, tags and styles exactly. Replace every {{...}} placeholder and leave none.`

/** Video asks: the cover comes from the one thumbnail template (design brain, rules/deliverables.md). */
const VIDEO_WORDS = /\b(videos?|screen ?recordings?|re-?record(s|ed|ing)?|thumbnails?|posters?|video covers?|cover (image|art))\b/i
export const isVideoAsk = (text: string) => VIDEO_WORDS.test(withoutMarker(text))
export const VIDEO_OPENING = 'Here are the design updates for <release>, we\'re taking a look at <N> items.'
export const VIDEO_CARD = 'The first feature is <Feature name>.'
export const VIDEO_CLOSE = 'Here were the <N> features for <release>. Please let us know your thoughts and comments.'
export const videoCoverLine = () =>
  `If this records, scripts, publishes or shares a video, make it a feature walkthrough with the ss-design-feature-video skill: it walks a developer through each feature as a task, and works as the team update, a marketing clip and a docs walkthrough. Over the agenda say "${VIDEO_OPENING}"; give each item a "1. <Feature name>" title card, shown in silence after a pause, read as "${VIDEO_CARD}" (or "The first item is <the ask>, fixing <the broken flow>." for a fix); then what the feature is for and why, each control named as it reads on screen, and the result held on screen. Follow the skill's narration rules: "you" is the subject, the reason comes before the control, the product and every provider are named in full, no sentence starts with a number, a neighbouring feature gets one line, nothing is said twice; never "the user" or "Here's what changed". Have a fresh agent write the script from a fact sheet, run stop-slop and the skill's scripts/script_lint.py, and play typing at three times speed. Close with "${VIDEO_CLOSE}". Open the note that shares it the same way as the video. Make its cover with the ss-design-video-thumbnail skill: the release, the item range, up to three lines on what changed and two or three fresh product screenshots, in the colours of the organisation's preset from its brain. Set it as the poster and send it with the video.`
