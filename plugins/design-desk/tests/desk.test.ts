import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On, PromptSubmitInput } from 'claude-code'
import { dump } from './dump'
import { NO_FOLLOWED, ROLES, isQaAsk, isVideoAsk, modeOfWords, withProject, crossCheck, stepsDoneAfter, followedOf, launchOf, libraryOf, nextRelease, parseNorthStars, shareOf, stagesOf, systemOf } from '../hooks/desk'
import { crabSvg } from '../hooks/crabs'

const BAND = {
  plugin: 'design-desk',
  component: 'AbovePrompt',
  props: { hasSurvey: false, isWorking: false, maxRows: 10, bodyColumns: 100, scroll: { offset: 0, bodyRows: 9, contentRows: 0 }, view: {} },
} as const

const PANE = {
  plugin: 'design-desk',
  component: 'Pane',
  requestId: 'design-desk',
  props: { title: 'Design desk', isFocused: true, bodyColumns: 100, placement: 'dock', scroll: { offset: 0, bodyRows: 60, contentRows: 0 }, view: {} },
} as const

const ROOT = '/work/app'

const STARS_MD = ['# North stars', '- < 2 min · Time to first value · p80 of new users', '- 90% · Task success rate · all active users'].join('\n')
const REGISTRY = ['projects:', '  - code: AAA', 'releases:', '  - name: Release One', '    date: 2026-10-01', '  - name: Release Two', '    date: 2026-10-22', ''].join('\n')
const featureFile = (name: string, stages: string[]) =>
  ['---', `name: ${name}`, 'stage: UX', 'tasks:', ...stages.flatMap((stage, i) => [`  - id: AAA-${i + 1}`, `    stage: ${stage}`]), '---', '', 'What the user can do.'].join('\n')

/** A project with two features: 1 Done, 2 WIP (UX, Build), 1 Review, 1 Blocked, 1 Open, 1 Descoped. */
const PROJECT: Record<string, string> = {
  'work/northstars.md': STARS_MD,
  'work/registry.yaml': REGISTRY,
  'work/AAA/E1/F1-feature-a.md': featureFile('Feature A', ['Done', 'UX', 'Review']),
  'work/AAA/E1/F2-feature-b.md': featureFile('Feature B', ['Build', 'Blocked', 'Open', 'Descoped']),
}

/** The world beneath the desk: a store, the project's files under ROOT, and a prompt sink. */
type Extra = { stats?: Record<string, { size?: number; mtimeMs?: number }>; worktrees?: string }

const world = (on: On, files: Record<string, string> = {}, store: Record<string, unknown> = {}, extra: Extra = {}) => {
  const clock = mock.clock(on, { now: Date.UTC(2026, 9, 16) })
  const runs: unknown[] = []
  on('turn.complete', (_$, e) => ({ text: e.answer }) as never)
  on('store.get', (_$, e) => ({ value: store[e.key] }) as never)
  on('store.set', (_$, e) => {
    store[e.key] = e.value
    return { value: undefined } as never
  })
  on('command.register', () => ({ value: undefined }) as never)
  on('env.get', () => ({ value: '/home/me' }) as never)
  on('fs.stat', (_$, e) => {
    const hit = Object.keys(extra.stats ?? {}).find(end => e.path.endsWith(end))
    const stat = hit === undefined ? {} : (extra.stats ?? {})[hit]
    return { value: { kind: 'dir', size: stat?.size ?? 0, mtimeMs: stat?.mtimeMs ?? Date.UTC(2026, 9, 16), isLink: false, realPath: e.path } } as never
  })
  on('fs.read', (_$, e) => {
    const rel = e.path.startsWith(`${ROOT}/`) ? e.path.slice(ROOT.length + 1) : e.path
    if (files[rel] === undefined) throw new Error('missing')
    return { value: files[rel] } as never
  })
  on('fs.list', (_$, e) => {
    const rel = e.path.startsWith(`${ROOT}/`) ? e.path.slice(ROOT.length + 1) : e.path === ROOT ? '' : e.path
    const prefix = rel === '' ? '' : `${rel}/`
    const names = new Map<string, 'file' | 'dir'>()
    for (const path of Object.keys(files)) {
      if (!path.startsWith(prefix)) continue
      const rest = path.slice(prefix.length).split('/')
      names.set(rest[0] ?? '', rest.length > 1 ? 'dir' : 'file')
    }
    if (names.size === 0) throw new Error('missing')
    return { value: [...names].map(([name, kind]) => ({ name, kind, size: 1, mtimeMs: 0, isLink: false })) } as never
  })
  on('process.run', (_$, e) => {
    runs.push(e)
    return { value: { exitCode: 0, stdout: extra.worktrees ?? '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } } as never
  })
  const opens: unknown[] = []
  on('ui.open', (_$, e) => {
    opens.push(e)
    return { value: { isPlaced: true } } as never
  })
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return h(Box, null) as never
  })
  const sent: PromptSubmitInput[] = []
  const deskSent: string[] = []
  on('prompt.submit', (_$, e) => {
    if (e.origin.kind === 'plugin') deskSent.push(e.text)
    else sent.push(e)
    return { text: e.text, context: e.context }
  })
  on('session.start', (_$, e) => ({ cwd: e.cwd }))
  return { sent, deskSent, store, runs, clock, opens }
}

const start = ($: Engine) => $.session.start({ cwd: ROOT, surface: 'desktop', isInteractive: true })
const send = ($: Engine, text: string) => $.prompt.submit({ text, wait: false, origin: { kind: 'composer' } })
const finish = ($: Engine, answer: string, turnId = 't1', tokens = 0, durationMs = 1000) =>
  $.turn.complete({
    answer,
    durationMs,
    isAborted: false,
    turnId,
    reason: 'answer',
    ...(tokens === 0 ? {} : { usage: { input_tokens: tokens / 2, output_tokens: tokens / 10, cache_read_input_tokens: (tokens * 4) / 10, cache_creation_input_tokens: 0, model: 'test' } }),
  } as never)

const propsOf = (element: unknown) => (element as { props?: Record<string, unknown> } | undefined)?.props ?? {}
const textIn = (node: unknown): string => {
  if (typeof node === 'string') return node
  if (node === null || typeof node !== 'object') return ''
  const one = node as { props?: Record<string, unknown>; children?: unknown[] }
  const label = typeof one.props?.label === 'string' ? one.props.label : ''
  return `${label}${(one.children ?? []).map(textIn).join('')}`
}
const shownIn = async (view: { drawn: () => Promise<unknown> }) => textIn(await view.drawn())
const shownAt = async (view: { find: (q: { key: string }) => Promise<unknown> }, key: string) => textIn(await view.find({ key }))
const contextOf = (sent: PromptSubmitInput[], i: number) => (sent[i]?.context ?? []).join('\n')
/** Opens a Build step if it is closed, then adds its checks. */
const add = async (pane: { press: (q: { key: string }) => Promise<unknown>; find: (q: { key: string }) => Promise<unknown> }, id: string) => {
  if ((await pane.find({ key: `step-body-${id}` })) === undefined) await pane.press({ key: `open-step-${id}` })
  await pane.press({ key: `queue-${id}` })
}
const openGroups = async (pane: { press: (q: { key: string }) => Promise<unknown> }) => {
  for (const id of ['flows', 'visual', 'quality']) await pane.press({ key: `open-group-${id}` })
}

// ---------------------------------------------------------------- the files

test('parsers: north stars, task stages, the next release and the launch shares', () => {
  expect(parseNorthStars(STARS_MD)).toEqual([
    { big: '< 2 min', goal: 'Time to first value', scope: 'p80 of new users' },
    { big: '90%', goal: 'Task success rate', scope: 'all active users' },
  ])
  expect(parseNorthStars('- a · b\n- c · d\n- e · f').length).toBe(2)
  // Task stages win over the feature's own stage.
  expect(stagesOf(featureFile('X', ['Done', 'QA']))).toEqual(['Done', 'QA'])
  expect(stagesOf('---\nname: Y\nstage: Research\n---\n')).toEqual(['Research'])
  // The first release on or after today; past ones are skipped.
  expect(nextRelease(REGISTRY, '2026-10-16')).toEqual({ name: 'Release Two', date: '2026-10-22' })
  expect(nextRelease(REGISTRY, '2026-12-01')).toEqual({ name: 'Release Two', date: '2026-10-22' })
  expect(nextRelease('projects: []', '2026-10-16')).toBeNull()
  // Descoped is left out of the count.
  const launch = launchOf(['Done', 'UX', 'Review', 'Build', 'Blocked', 'Open', 'Descoped'], { name: 'R', date: '2026-10-22' })
  expect(launch?.total).toBe(6)
  expect(launch?.date).toBe('22 Oct')
  expect(launch === null ? [] : [shareOf(launch, 'done'), shareOf(launch, 'wip'), shareOf(launch, 'review'), shareOf(launch, 'blocked')]).toEqual([17, 33, 17, 17])
})

test('cross-check: a tag reported done passes, a skipped one keeps its reason, a missing one says not reported', () => {
  const expected = [
    { tag: 'B2.1', text: 'Read the task list' },
    { tag: 'B2.4', text: 'Cite the source' },
    { tag: 'B2.5', text: 'Change no task until I confirm' },
  ]
  const answer = ['Done the scope.', '', 'B2.1 · done', '`B2.4 · skipped · the call notes were not found`'].join('\n')
  expect(crossCheck(expected, answer)).toEqual([
    { tag: 'B2.4', text: 'Cite the source', reason: 'the call notes were not found' },
    { tag: 'B2.5', text: 'Change no task until I confirm', reason: 'not reported' },
  ])
  // The table the desk asks for reads the same way; a capitalised or bold status counts.
  const table = ['| Tag | Step | Check | Status | Note |', '|---|---|---|---|---|', '| B2.1 | Scope | Read the task list | Done |  |', '| B2.4 | Scope | Cite the source | **skipped** | the call notes were not found |'].join('\n')
  expect(crossCheck(expected, table)).toEqual([
    { tag: 'B2.4', text: 'Cite the source', reason: 'the call notes were not found' },
    { tag: 'B2.5', text: 'Change no task until I confirm', reason: 'not reported' },
  ])
  expect(crossCheck([{ tag: 'F1', text: 'x' }], '| F10 | Fix | Copy | done |  |')).toEqual([{ tag: 'F1', text: 'x', reason: 'not reported' }])
  // F1 must not be matched by F10 or F11, nor B2.1 by B2.10.
  expect(crossCheck([{ tag: 'F1', text: 'x' }], 'F10 · done\nF11 · done')).toEqual([{ tag: 'F1', text: 'x', reason: 'not reported' }])
  expect(crossCheck([{ tag: 'B2.1', text: 'x' }], 'B2.10 · done')).toEqual([{ tag: 'B2.1', text: 'x', reason: 'not reported' }])
})

// ---------------------------------------------------------------- quiet

test('terminal: the goal number falls back to bold text', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'terminal' })
  expect(await shownAt(pane, 'star-0')).toBe('< 2 minTime to first value')
})

test('quiet: with nothing tapped there is no band, nothing rides, and nothing ever runs by itself', async ($, on) => {
  const { sent, runs } = world(on, PROJECT)
  await start($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await shownIn(band)).toBe('')
  // A correction gets no card and no block: there is no auto-detection.
  await send($, 'Fix the header spacing, it is still wrong')
  await finish($, 'Done.')
  await send($, 'The header spacing is wrong again')
  await finish($, 'Done.', 't2')
  expect(sent.map(one => one.context ?? [])).toEqual([[], []])
  expect(await shownIn(band)).toBe('')
  // The desk runs no command at all.
  expect(runs).toEqual([])
})

test('off: a desk stored off adds nothing and offers one Turn on; the on desk has no off switch', async ($, on) => {
  const { sent, store } = world(on, PROJECT, { 'v4.isOn': false })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownIn(pane)).toBe('The desk is off · nothing is added to your promptsTurn on')
  await send($, 'Hello')
  expect(contextOf(sent, 0)).toBe('')
  await pane.press({ key: 'desk-switch' })
  expect(store['v4.isOn']).toBe(true)
  expect(await shownIn(pane)).toContain('North stars')
  expect(await pane.find({ key: 'desk-switch' })).toBeUndefined()
})

// ---------------------------------------------------------------- L1 and L2

test('L1: two north star goals side by side, number big; placeholders when the file is missing; no readings', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(propsOf(await pane.find({ key: 'stars-row' })).flexDirection).toBe('row')
  expect(await shownAt(pane, 'star-0')).toBe('Time to first value')
  expect(await shownAt(pane, 'star-1')).toBe('Task success rate')
  // On a desktop the goal number is drawn large, as an SVG that names it.
  const big = (await pane.findAll({ type: 'Svg' })).map(propsOf).filter(one => /^(< 2 min|90%),/.test(String(one.alt)))
  expect(big.map(one => one.alt)).toEqual(['< 2 min, Time to first value, p80 of new users', '90%, Task success rate, all active users'])
  expect(String(big[0]?.source)).toContain('font-size:28px')
  const stars = await shownAt(pane, 'stars')
  for (const reading of [' now', 'Behind', 'On track', 'this week']) expect(stars).not.toContain(reading)
  await dump('desk-build', pane)
})

test('L1: a fresh project shows template placeholders; every step starts collapsed with step 1 marked next', async ($, on) => {
  world(on)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'star-0')).toBe('Not set yet')
  expect(await shownIn(pane)).toContain('Set them in Build, step 1')
  expect(await pane.find({ key: 'numbers' })).toBeUndefined()
  expect(await pane.find({ key: 'launch' })).toBeUndefined()
  expect(await pane.find({ key: 'check-B1.1' })).toBeUndefined()
  expect(await shownAt(pane, 'step-stars')).toContain('1. North stars')
  expect((await pane.findAll({ type: 'Svg' })).map(propsOf).filter(one => one.alt === 'Next').length).toBe(1)
  await dump('desk-fresh', pane)
})

test('L1: Check current numbers asks for both north stars from PostHog, in chat, with no tags', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'numbers' })
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('Run PostHog and report the current numbers for Time to first value (p80 of new users, goal < 2 min) and Task success rate (all active users, goal 90%)')
  expect(block).toContain('If PostHog is not connected, say so and change nothing.')
  expect(block).not.toContain('one row per check')
})

test('L2: the launch date and the four shares come from the work/ task stages', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const launch = await shownAt(pane, 'launch')
  expect(launch).toContain('Launch 22 Oct')
  expect(launch).toContain('Done17%')
  expect(launch).toContain('WIP33%')
  expect(launch).toContain('In review17%')
  expect(launch).toContain('Blocked17%')
})

// ---------------------------------------------------------------- Build

test('build: a step checklist ticks and unticks; Add queues only the ticked items, tagged, with one report rule', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  // Steps start collapsed: open Scope first.
  expect(await pane.find({ key: 'check-B2.4' })).toBeUndefined()
  await pane.press({ key: 'open-step-scope' })
  expect(await shownAt(pane, 'check-B2.4')).toBe('☑ Cite the source of each verdict: call and minute, doc section or task')
  await pane.press({ key: 'check-B2.2' })
  expect(await shownAt(pane, 'check-B2.2')).toContain('☐ Pull the latest call notes')
  await add(pane, 'scope')
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await shownIn(band)).toContain('Build · Scope (B2)')
  expect(await shownIn(band)).toContain('4 tags')
  await dump('band-queued', band)
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('Scope, by the PM on Opus')
  expect(block).toContain('- [B2.1] Read the task list in work/ and the API docs')
  expect(block).not.toContain('[B2.2]')
  expect(block).toContain('End your reply with this table, one row per check, 4 in all.')
  expect(block).toContain('| Tag | Step | Check | Status | Note |')
  expect(block).toContain('| B2.1 | Scope | Read the task list in work/ and the API docs |  |  |')
  // Sent once: the next prompt carries nothing.
  await send($, 'Thanks')
  expect(contextOf(sent, 1)).toBe('')
})

test('build: an item off by default stays out until ticked', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'open-step-plan' })
  expect(await shownAt(pane, 'check-B3.4')).toContain('☐ Plan fixed phases')
  await pane.press({ key: 'check-B3.4' })
  await add(pane, 'plan')
  await send($, 'Go')
  expect(contextOf(sent, 0)).toContain('- [B3.4] Plan fixed phases with dates')
})

// ---------------------------------------------------------------- the cross-check

test('skipped: after the turn the desk shows what the agent left out; Send back resends those tags; Dismiss clears', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await add(pane, 'scope')
  await send($, 'Go')
  await finish($, ['Scope synced.', 'B2.1 · done', 'B2.2 · done', 'B2.3 · done', 'B2.4 · skipped · no call notes yet'].join('\n'))
  const card = await shownAt(pane, 'skipped-card')
  expect(card).toContain('2 checks skipped')
  expect(card).toContain('Cite the source of each verdict')
  expect(card).toContain('no call notes yet')
  expect(card).toContain('Change no task until I confirm · not reported')
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await shownIn(band)).toContain('Skipped 2:B2.4, B2.5')
  await dump('desk-skipped', pane)
  await pane.press({ key: 'pane-sendback' })
  await send($, 'Go on')
  const block = contextOf(sent, 1)
  expect(block).toContain('Do these now; they were skipped in the last turn:')
  expect(block).toContain('- [B2.5] Change no task until I confirm')
  expect(block).toContain('2 in all')
  // Everything reported done this time: the card goes.
  await finish($, 'B2.4 · done\nB2.5 · done', 't2')
  expect(await pane.find({ key: 'skipped-card' })).toBeUndefined()
})

test('skipped: a turn with every tag done shows nothing; a prompt with no tags is never checked', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'open-step-measure' })
  await add(pane, 'measure')
  await send($, 'Go')
  await finish($, 'B6.1 · done\nB6.2 · done\nB6.3 · done')
  expect(await pane.find({ key: 'skipped-card' })).toBeUndefined()
  await send($, 'Hello')
  await finish($, 'Hi', 't2')
  expect(await pane.find({ key: 'skipped-card' })).toBeUndefined()
})

// ---------------------------------------------------------------- Fix and the police

test('fix: a shorter checklist on a chosen scope; each item names its owner; drift runs Buoy', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  expect(await shownAt(pane, 'fix-scope')).toContain('This build ●')
  expect(await shownAt(pane, 'fix-scope')).toContain('Feature A')
  expect(await shownAt(pane, 'queue-fix')).toBe('Tick what to check')
  await pane.press({ key: 'scope-Feature A' })
  await pane.press({ key: 'check-F4' })
  await pane.press({ key: 'check-F11' })
  expect(await shownAt(pane, 'queue-fix')).toBe('Add 2 checks')
  await pane.press({ key: 'queue-fix' })
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('Check Feature A for each item below.')
  expect(block).toContain('- [F4] Buttons: UI designer on Opus')
  expect(block).toContain('- [F11] Design system drift: UI designer on Opus; run `npx --yes ahoybuoy@0.8.11 drift check --json` on the changed files')
  expect(block).toContain('2 in all')
})

test('fix: carried over from production lists every filter, menu item and option, and colour tokens are checked', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  // Parity comes first in the list.
  expect(await shownAt(pane, 'fix-items')).toMatch(/^▾ Flows and words0 of 5☐ Carried over from production☐ Information architecture/)
  for (const tag of ['F1', 'F5', 'F8']) await pane.press({ key: `check-${tag}` })
  await dump('desk-fix', pane)
  await pane.press({ key: 'queue-fix' })
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('- [F1] Carried over from production: UX designer on Opus; list every filter, menu item, menu option, column, action and state on the previous build or production, from its code and its live screen, then confirm each one exists here and name every one that is missing')
  expect(block).toContain('- [F5] Colour tokens: UI designer on Opus; every colour comes from a token by role, never a raw hex value')
  expect(block).toContain('- [F8] States: UI designer on Opus; hover, focus, disabled, loading, empty and error are all drawn')
})

test('build: UX lists everything the live screen has, and UI carries every item over and keeps to the tokens', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'open-step-ux' })
  await add(pane, 'ux')
  await pane.press({ key: 'open-step-ui' })
  expect(await shownAt(pane, 'step-ui')).toContain('4. UI')
  await dump('desk-ui', pane)
  await add(pane, 'ui')
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('UX, by the UX designer on Opus')
  expect(block).toContain('- [B4.3] List everything the live or previous screen has: every filter, menu item, option, column, action and state')
  expect(block).toContain('UI, by the UI designer on Opus')
  expect(block).toContain('- [B5.2] Use colour tokens by role, never a raw hex value')
  expect(block).toContain('- [B5.6] Carry over every item from the B4.3 list, or name each one dropped and why')
  expect(block).toContain('- [B4.6] Cover first run and permission denied, such as microphone access')
  expect(block).toContain('- [B4.7] Check for dark patterns: hidden costs, forced renewals, shaming opt-outs, pre-ticked consent')
  expect(block).toContain('- [B5.8] Stress-test long strings and a second language: nothing clips')
  expect(block).toContain('- [B5.9] Keep personal data out of logs, URLs and shared views')
  expect(block).toContain('- [B5.10] Animate the key interactions with the stageshow skill')
  expect(block).toContain('17 in all')
})

test('build: the north stars carry a guardrail; the plan starts now, with no sprints, and its stop rule is off until ticked', async ($, on) => {
  const { sent } = world(on)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await add(pane, 'stars')
  await pane.press({ key: 'open-step-plan' })
  await add(pane, 'plan')
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('- [B1.6] Name one guardrail metric that must not get worse')
  expect(block).toContain('Write work/northstars.md as `Strategy: <one line>`, `Objective: <one line>`, then one line per north star')
  expect(block).toContain('- [B3.3] Order the stories, smallest useful one first, and start it now')
  expect(block).not.toContain('two-week')
  expect(block).not.toContain('[B3.6]')
  await pane.press({ key: 'check-B3.6' })
  await add(pane, 'plan')
  await send($, 'Go on')
  expect(contextOf(sent, 1)).toContain('- [B3.6] Set a stop rule to test later in PostHog: stop if X by date Y')
})

test('goals: the strategy and objective sit above the north stars; the launch hides when there is none', async ($, on) => {
  world(on, { 'work/northstars.md': ['# North stars', 'Strategy: Win the self-serve builder', '**Objective:** Make the first real call easy', STARS_MD].join('\n') })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'goal-strategy')).toBe('StrategyWin the self-serve builder')
  expect(await shownAt(pane, 'goal-objective')).toBe('ObjectiveMake the first real call easy')
  expect(await shownAt(pane, 'star-0')).toBe('Time to first value')
  expect(await pane.find({ key: 'launch' })).toBeUndefined()
  await dump('desk-goals', pane)
})

test('fix: target sizes, long strings, dark patterns and personal data are four more checks', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  for (const tag of ['F12', 'F13', 'F14', 'F15']) await pane.press({ key: `check-${tag}` })
  await pane.press({ key: 'queue-fix' })
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('- [F12] Target sizes: QA on Sonnet; measure the smallest target: 24 by 24 CSS px on web, 44 pt on iOS, 48 dp on Android')
  expect(block).toContain('- [F13] Long strings and a second language: UI designer on Opus; nothing clips or overflows')
  expect(block).toContain('- [F14] Dark patterns: UX designer on Opus; no hidden costs, forced renewals, shaming opt-outs or pre-ticked consent')
  expect(block).toContain('- [F15] Personal data: QA on Sonnet; none in logs, URLs or shared views')
  expect(block).toContain('4 in all')
})

test('crabs: drawn at 36 px on a desktop', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const crabs = (await pane.findAll({ type: 'Svg' })).map(propsOf).filter(one => /queued|waiting/.test(String(one.alt)))
  expect(crabs.length).toBeGreaterThan(0)
  for (const one of crabs) expect([one.width, one.height]).toEqual([36, 36])
})

test('crabs: every role has its own colour and its own look', () => {
  const roles = ['cpo', 'pm', 'research', 'ux', 'ui', 'copy', 'qa', 'head', 'police']
  const bodies = roles.map(id => ROLES[id]?.color)
  expect(new Set(bodies).size).toBe(roles.length)
  // The pixel maps differ too, so two roles never share a silhouette even in grey.
  const shapes = roles.map(id => crabSvg(id, 'off', 36).replace(/fill="#[0-9a-f]{6}"/g, ''))
  expect(new Set(shapes).size).toBe(roles.length)
  const out = (globalThis as unknown as { console: { log: (line: string) => void } }).console
  const lineup = { type: 'Box', props: { flexDirection: 'row', gap: 2 }, children: roles.map(id => ({ type: 'Box', props: { flexDirection: 'column', alignItems: 'center' }, children: [{ type: 'Svg', props: { source: crabSvg(id, 'idle', 72), alt: id, width: 72, height: 72 } }, { type: 'Text', props: { dimColor: true }, children: [ROLES[id]?.name ?? id] }] })) }
  out.log(`DUMP:band-crabs:${JSON.stringify(lineup)}`)
})

test('police: called by hand from the bottom row; it carries no tags and names what was skipped', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const order = JSON.stringify(await pane.drawn())
  expect(order.indexOf('"police"')).toBeGreaterThan(order.indexOf('"mode"'))
  await add(pane, 'scope')
  await send($, 'Go')
  await finish($, 'B2.1 · done')
  await pane.press({ key: 'police-flag' })
  await send($, 'Check it')
  const block = contextOf(sent, 1)
  expect(block).toContain('Police, by the Police on Opus')
  expect(block).toContain('AGENTS.md')
  expect(block).toContain('It left out: B2.2, B2.3, B2.4, B2.5.')
  expect(block).not.toContain('one row per check')
})

// ---------------------------------------------------------------- Ready for engineers

const RULES_MD = ['# Rules', '', '## Design phase', '- Push to the work branch', '- Deploy the review link', '', '## Hand-off', '- Merge the shared branch', '- `bunx tsc --noEmit`', '- Run the tests', '', '## Other', '- not a phase step'].join('\n')

test('switch: a simple card, the title and its switch only; the switch keeps the phase', async ($, on) => {
  const { store } = world(on, { ...PROJECT, 'CLAUDE.md': RULES_MD })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'handoff')).toBe('Ready for engineersOff')
  expect(await pane.find({ key: 'phase-more' })).toBeUndefined()
  await pane.press({ key: 'phase-switch' })
  expect(store['v4.handoff']).toBe(true)
  expect(await shownAt(pane, 'handoff')).toBe('Ready for engineersOn')
  await dump('desk-handoff', pane)
})

test('order: Police is pinned to the bottom, under Ready for engineers', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const order = JSON.stringify(await pane.drawn())
  expect(order.lastIndexOf('"police-card"')).toBeGreaterThan(order.lastIndexOf('"handoff"'))
  expect(order.indexOf('"auto-open"')).toBeLessThan(order.indexOf('"goals"'))
})

test('prompts: the design phase rides with Build or Fix work when off, the hand-off when on, each with the rules list', async ($, on) => {
  const { sent } = world(on, { ...PROJECT, 'CLAUDE.md': RULES_MD })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await add(pane, 'scope')
  await send($, 'Go')
  const design = contextOf(sent, 0)
  expect(design).toContain('Design phase: nothing goes to engineers yet.')
  expect(design).toContain('Skip merging the shared branch (that happens once a day), typecheck and tests, and say in one line which you skipped.')
  expect(design).toContain('Run exactly these, from CLAUDE.md; add no step it does not list:\n- Push to the work branch')
  expect(design).not.toContain('Hand-off:')
  await finish($, 'B2.1 · done')
  await pane.press({ key: 'phase-switch' })
  await add(pane, 'scope')
  await send($, 'Go')
  const handoff = contextOf(sent, 1)
  expect(handoff).toContain('Hand-off: the team approved this design; make it ready for engineers, and change nothing the team approved.')
  expect(handoff).toContain('where a test checks wording, rewrite it to check behaviour')
  expect(handoff).toContain('- bunx tsc --noEmit')
  expect(handoff).toContain('Record the demo video with agent-screenplay (https://github.com/gmpetrov/agent-screenplay)')
  // A plain prompt with no Build or Fix work carries no phase.
  await send($, 'What do you think?')
  expect(contextOf(sent, 2)).toBe('')
})

test('words: "hand-off" turns hand-off on with the desk closed; an unclear push gets the one question', async ($, on) => {
  const { sent, store } = world(on, PROJECT)
  await start($)
  await send($, 'Make this hand-off ready')
  expect(store['v4.handoff']).toBe(true)
  expect(contextOf(sent, 0)).toContain('Hand-off: the team approved this design')
  await send($, 'Push it')
  expect(contextOf(sent, 1)).toContain('Before you push, ask me one question and wait: "Design push or hand-off?"')
  await send($, 'Do a design push to the review link')
  expect(contextOf(sent, 2)).toBe('')
  // Pushing a repo, the brain or a mod is not a design round: no question.
  await send($, 'Create the repo as private and push the scrubbed copy')
  expect(contextOf(sent, 3)).toBe('')
  await send($, 'Save the brain and push it to GitHub')
  expect(contextOf(sent, 4)).toBe('')
})




// ---------------------------------------------------------------- followed: checklist and system scores

const COMPONENTS_JSON = JSON.stringify({
  $schema: 'https://ui.shadcn.com/schema.json',
  tailwind: { css: 'src/styles.css' },
  aliases: { components: '@/components', ui: '@/components/ui' },
})

test('followed: the library comes from the rules file first, else components.json; System is read off the report', () => {
  expect(libraryOf(COMPONENTS_JSON)).toBe('shadcn in components/ui, tokens in src/styles.css')
  expect(libraryOf(JSON.stringify({ aliases: { components: '~/lib' } }))).toBe('the component library in lib/ui')
  expect(libraryOf(COMPONENTS_JSON, '# Rules\n## Design system\n- Acme UI in packages/ui\n')).toBe('Acme UI in packages/ui')
  expect(libraryOf('', '')).toBe('')
  expect(libraryOf('not json')).toBe('')
  expect(systemOf('F11 · done\nSystem · 92%')).toBe(92)
  expect(systemOf('`System · 140 %`')).toBe(100)
  expect(systemOf('No system line')).toBeNull()
})

test('followed: each mode scores only its own tags; a mode left out keeps its last score; System goes where it was asked', () => {
  const build = [
    { tag: 'B5.1', text: 'a' },
    { tag: 'B5.2', text: 'b' },
    { tag: 'B5.4', text: 'c' },
    { tag: 'B5.7', text: 'd' },
  ]
  const after = followedOf(NO_FOLLOWED, [...build, { tag: 'S1', text: 'setup' }], [{ tag: 'B5.7', text: 'd', reason: 'not reported' }], 'System · 88%')
  expect(after).toEqual({ build: { checklist: 75, system: 88 }, fix: { checklist: null, system: null } })
  // A Fix round with no system tag: Fix gets its checklist, Build keeps its scores, and System stays unmeasured.
  const next = followedOf(after, [{ tag: 'F1', text: 'x' }, { tag: 'F10', text: 'y' }], [], 'System · 50%')
  expect(next).toEqual({ build: { checklist: 75, system: 88 }, fix: { checklist: 100, system: null } })
})

test('followed: the row shows the mode in use, empty until a report, then the share done and the System share', async ($, on) => {
  const { sent, store } = world(on, { ...PROJECT, 'components.json': COMPONENTS_JSON })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await pane.find({ key: 'followed' })).toBeUndefined()
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  await pane.press({ key: 'check-F4' })
  await pane.press({ key: 'check-F5' })
  await pane.press({ key: 'check-F11' })
  await pane.press({ key: 'queue-fix' })
  await send($, 'Go')
  const block = contextOf(sent, 0)
  expect(block).toContain('drift check --json` on the changed files, against shadcn in components/ui, tokens in src/styles.css')
  expect(block).toContain('Then one more line, `System · <n>%`: the share of components, colours, type and spacing on the changed screens that come from shadcn in components/ui, tokens in src/styles.css.')
  await finish($, ['Checked.', 'F4 · done', 'F5 · skipped · no tokens file found', 'F11 · done', 'System · 91%'].join('\n'))
  expect(await shownAt(pane, 'followed')).toBe('Checklist67%Design system91%')
  expect(store['v4.followed']).toEqual({ build: { checklist: null, system: null }, fix: { checklist: 67, system: 91 } })
  await dump('desk-scored-fix', pane)
  // Build has its own scores: still empty.
  await pane.press({ key: 'mode-build' })
  expect(await pane.find({ key: 'followed' })).toBeUndefined()
  // A Build prompt with no system tag asks for no System line.
  await add(pane, 'scope')
  await send($, 'Go on')
  expect(contextOf(sent, 1)).not.toContain('System ·')
  await finish($, 'B2.1 · done\nB2.2 · done\nB2.3 · done\nB2.4 · done', 't2')
  expect(await shownAt(pane, 'followed')).toBe('Checklist80%Design system--')
  await dump('desk-scored-build', pane)
})

test('followed: scores survive a new session; a damaged stored score is dropped', async ($, on) => {
  world(on, PROJECT, { 'v4.followed': { build: { checklist: 86, system: 'x' }, fix: { checklist: 400, system: 92 } } })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'followed')).toBe('Checklist86%Design system--')
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  expect(await shownAt(pane, 'followed')).toBe('Checklist--Design system92%')
})

// ---------------------------------------------------------------- the tag in the message box

/** A message box the desk can read and fill. */
const withBox = (on: Parameters<typeof world>[0], text = '') => {
  const box = { text }
  on('prompt.read', () => ({ value: { text: box.text, cursor: box.text.length } }) as never)
  on('prompt.fill', (_$, e) => {
    box.text = e.mode === 'append' ? box.text + e.text : e.text
    return { isFilled: true, text: box.text, cursor: box.text.length } as never
  })
  return box
}

test('box: added checks sit in the message as one tag; your own words go with them in one send', async ($, on) => {
  const { sent } = world(on, PROJECT)
  const box = withBox(on, 'Look at https://example.com/app and tell me what to fix first')
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await add(pane, 'scope')
  expect(box.text).toBe('[Desk: Scope] Look at https://example.com/app and tell me what to fix first')
  await pane.press({ key: 'mode-fix' })
  await openGroups(pane)
  await pane.press({ key: 'check-F4' })
  await pane.press({ key: 'queue-fix' })
  expect(box.text).toBe('[Desk: Scope, Fix · This build] Look at https://example.com/app and tell me what to fix first')
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await shownIn(band)).toContain('In your message · add your own words and press Enter')
  await dump('band-in-box', band)
  // One send: the words without the tag, and the checklist beside them.
  await send($, box.text)
  expect(sent[0]?.text).toBe('Look at https://example.com/app and tell me what to fix first')
  expect(contextOf(sent, 0)).toContain('- [B2.1] Read the task list in work/ and the API docs')
  expect(contextOf(sent, 0)).toContain('- [F4] Buttons')
})

test('box: removing the last block takes the tag out and keeps the words; a bare tag still sends the checks', async ($, on) => {
  const { sent } = world(on, PROJECT)
  const box = withBox(on, 'My own words')
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await add(pane, 'scope')
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await band.press({ key: 'remove-build|scope' })
  expect(box.text).toBe('My own words')
  box.text = ''
  await add(pane, 'scope')
  expect(box.text).toBe('[Desk: Scope] ')
  await send($, box.text)
  expect(sent[0]?.text).toBe('Run the desk checks below.')
  expect(contextOf(sent, 0)).toContain('[B2.1]')
})

// ---------------------------------------------------------------- steps done, like a waterfall

test('steps: a step is done once every tag it sent comes back done; a skip takes it back out', () => {
  const scope = ['B2.1', 'B2.2'].map(tag => ({ tag, text: tag }))
  expect(stepsDoneAfter([], scope, [])).toEqual(['scope'])
  expect(stepsDoneAfter(['stars', 'scope'], scope, [{ tag: 'B2.2', text: 'x', reason: 'not reported' }])).toEqual(['stars'])
  // A Fix round touches no Build step.
  expect(stepsDoneAfter(['scope'], [{ tag: 'F4', text: 'x' }], [])).toEqual(['scope'])
})

test('steps: after the agent reports a step done it shows Done with a tick and folds away; the next one is marked', async ($, on) => {
  const { store } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await pane.find({ key: 'step-body-scope' })).toBeUndefined()
  await add(pane, 'scope')
  await send($, 'Go')
  await finish($, ['B2.1', 'B2.2', 'B2.3', 'B2.4', 'B2.5'].map(tag => `${tag} · done`).join('\n'))
  expect(store['v4.stepsDone']).toEqual(['scope'])
  expect(await shownAt(pane, 'step-state-scope')).toBe('Done')
  expect((await pane.findAll({ type: 'Svg' })).map(propsOf).some(one => one.alt === 'Done')).toBe(true)
  expect(await pane.find({ key: 'step-body-scope' })).toBeUndefined()
  expect(await pane.find({ key: 'step-body-plan' })).toBeUndefined()
  expect(await shownAt(pane, 'step-state-plan')).toContain('4 checks')
  await dump('desk-steps', pane)
})

test('drawings: every SVG carries a description, since the app skips one without', async ($, on) => {
  world(on, { ...PROJECT, 'components.json': '{}' }, { 'v4.followed': { build: { checklist: 50, system: 80 }, fix: { checklist: null, system: null } } })
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const svgs = (await pane.findAll({ type: 'Svg' })).map(propsOf)
  expect(svgs.length).toBeGreaterThan(10)
  expect(svgs.filter(one => typeof one.alt !== 'string' || one.alt.trim() === '')).toEqual([])
  expect(svgs.some(one => one.alt === 'North stars icon')).toBe(true)
  expect(svgs.some(one => one.alt === 'Divider')).toBe(true)
})

// ---------------------------------------------------------------- heads up: a heavy round


test('goals: strategy and objective always show, as Not set yet until written', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'goal-strategy')).toBe('StrategyNot set yet')
  expect(await shownAt(pane, 'goal-objective')).toBe('ObjectiveNot set yet')
})

test('quiet: no history or token warnings, however many rounds run', async ($, on) => {
  world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  for (const [i, tokens] of [1_000_000, 1_000_000, 9_000_000].entries()) {
    await add(pane, 'scope')
    await send($, 'Go')
    await finish($, 'B2.1 · done', `r${i}`, tokens)
  }
  expect(await pane.find({ key: 'heads-up' })).toBeUndefined()
  expect(await shownIn(pane)).not.toContain('tokens')
})

test('north stars: set once per project, step 1 leaves the list; Edit north stars opens its checklist in the card', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await pane.find({ key: 'step-stars' })).toBeUndefined()
  expect(await shownAt(pane, 'step-scope')).toContain('1. Scope')
  expect(await pane.find({ key: 'check-B1.1' })).toBeUndefined()
  await pane.press({ key: 'edit-stars' })
  expect(await shownAt(pane, 'goals')).toContain('Name the moment the customer gets value, in one line')
  expect(await shownAt(pane, 'edit-stars')).toBe('Close')
  await dump('desk-edit-stars', pane)
  await pane.press({ key: 'queue-stars' })
  await send($, 'Sharpen the north stars')
  expect(contextOf(sent, 0)).toContain('- [B1.1] Name the moment the customer gets value, in one line')
  await pane.press({ key: 'edit-stars' })
  expect(await pane.find({ key: 'check-B1.1' })).toBeUndefined()
})

// ---------------------------------------------------------------- Build or Fix from the words, and opening by project

test('words pick the tab: fixing words weigh more, a tie or a short message leaves it', () => {
  expect(modeOfWords('fix the header spacing')).toBe('fix')
  expect(modeOfWords('fix the new settings page')).toBe('fix')
  expect(modeOfWords('build a new settings page')).toBe('build')
  expect(modeOfWords('audit the monitoring screens against shadcn')).toBe('fix')
  expect(modeOfWords('[Desk: Scope] explore a new onboarding idea')).toBe('build')
  expect(modeOfWords('ok')).toBeNull()
  expect(modeOfWords('look at this link')).toBeNull()
})

test('tabs: the message moves the tab and says so; a tapped tab holds until the message goes', async ($, on) => {
  const { store } = world(on, PROJECT)
  await start($)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'mode-hint')).toBe('Make something new')
  await send($, 'Fix the broken empty state on the calls page')
  expect(await shownAt(pane, 'mode-hint')).toBe("From your messageCheck what's there")
  expect(store['v4.mode']).toBe('fix')
  await dump('desk-tabs-picked', pane)
  // Tapped Build holds for its own message, even one that reads as a fix.
  await pane.press({ key: 'mode-build' })
  expect(await shownAt(pane, 'mode-hint')).toBe('Make something new')
  await send($, 'and fix the typo too')
  expect(store['v4.mode']).toBe('build')
  // The next message follows the words again.
  await send($, 'audit the header')
  expect(store['v4.mode']).toBe('fix')
})

test('open with every new chat: the switch keeps this project on the list, and the list opens the desk', async ($, on) => {
  const { store, opens } = world(on, PROJECT)
  await start($)
  expect(opens).toHaveLength(0)
  const pane = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shownAt(pane, 'auto-open')).toBe('Open with every new chat hereOff')
  await pane.press({ key: 'auto-open-switch' })
  expect(store['v4.autoOpen']).toEqual([ROOT])
  expect(await shownAt(pane, 'auto-open')).toBe('Open with every new chat hereOn')
  expect(withProject(['/a', ROOT], ROOT, false)).toEqual(['/a'])
})

test('open with every new chat: a listed project opens the desk at the start, without the keyboard', async ($, on) => {
  const { opens } = world(on, PROJECT, { 'v4.autoOpen': [ROOT] })
  await start($)
  expect(opens).toHaveLength(1)
  expect((opens[0] as { id: string; focus?: boolean }).id).toBe('design-desk')
  expect((opens[0] as { focus?: boolean }).focus).toBeUndefined()
})

test('QA template: a QA or audit ask carries the blank template; other asks do not', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  expect(isQaAsk('run the FE vs design QA for the agents page')).toBe(true)
  expect(isQaAsk('audit the header')).toBe(true)
  expect(isQaAsk('build a new settings page')).toBe(false)
  await send($, 'run the FE vs design QA for the agents page')
  expect(contextOf(sent, 0)).toContain('templates/qa-deliverable.html')
  expect(sent[0]?.text).toBe('run the FE vs design QA for the agents page')
  await send($, 'build a new settings page')
  expect(contextOf(sent, 1)).not.toContain('qa-deliverable')
})

test('feature video: a video ask carries the walkthrough format and the thumbnail skill; other asks do not', async ($, on) => {
  const { sent } = world(on, PROJECT)
  await start($)
  expect(isVideoAsk('re-record the demo video with item 23')).toBe(true)
  expect(isVideoAsk('make a thumbnail for the release')).toBe(true)
  expect(isVideoAsk('build a new settings page')).toBe(false)
  await send($, 'record the walkthrough video for items 24 to 31')
  expect(contextOf(sent, 0)).toContain('ss-design-video-thumbnail')
  expect(contextOf(sent, 0)).toContain("Here are the design updates for <release>, we're taking a look at <N> items.")
  expect(contextOf(sent, 0)).toContain('The first feature is <Feature name>.')
  expect(contextOf(sent, 0)).toContain('Please let us know your thoughts and comments.')
  expect(contextOf(sent, 0)).toContain('ss-design-feature-video')
  expect(sent[0]?.text).toBe('record the walkthrough video for items 24 to 31')
  await send($, 'build a new settings page')
  expect(contextOf(sent, 1)).not.toContain('ss-design-video-thumbnail')
})
