import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Idea, Launch, Mode, NorthStar, Queued, Round, Skipped, Tagged } from '../types'
import type { Followed, Score } from './desk'
import { crabSvg } from './crabs'
import type { Mood } from './crabs'
import {
  ASK_PHASE,
  FILES,
  HISTORY_LIMIT,
  IDLE_WORKTREE_MS,
  MEMORY_LIMIT,
  NO_RULES,
  RULES_FILES,
  SWITCH_LINE,
  FIX_ITEMS,
  NO_FOLLOWED,
  followedOf,
  libraryOf,
  markerOf,
  stepsDoneAfter,
  ownWords,
  withoutMarker,
  PLACEHOLDER_STARS,
  ROLES,
  STEPS,
  buildBlock,
  contextOf,
  designPrompt,
  handoffPrompt,
  isHandoffAsk,
  isUnclearPush,
  isWork,
  needsEngineer,
  parsePhaseRules,
  setupBlock,
  shortCount,
  shortTime,
  tokensOf,
  crossCheck,
  featureName,
  fixBlock,
  isTicked,
  launchOf,
  nextRelease,
  numbersBlock,
  parseGoals,
  parseNorthStars,
  policeBlock,
  promptOf,
  sendBackBlock,
  shareOf,
  shortLine,
  stagesOf,
  tagsOf,
} from './desk'

const PANE = 'design-desk'

/** Where the desk keeps its choices between sessions. Keys of their own, so an older desk's never ride. */
const STORE = {
  isOn: 'v4.isOn',
  mode: 'v4.mode',
  queue: 'v4.queue',
  checked: 'v4.checked',
  fixScope: 'v4.fixScope',
  expected: 'v4.expected',
  handoff: 'v4.handoff',
  rounds: 'v4.rounds',
  idea: 'v4.idea',
  followed: 'v4.followed',
  stepsDone: 'v4.stepsDone',
} as const

const BUILD_SCOPE = 'This build'

const isOn = atom({ plugin: 'design-desk', key: 'isOn' } as const, true)
const mode = atom({ plugin: 'design-desk', key: 'mode' } as const, 'build' as Mode)
const queue = atom({ plugin: 'design-desk', key: 'queue' } as const, [] as Queued[])
const stars = atom({ plugin: 'design-desk', key: 'stars' } as const, [] as NorthStar[])
const goals = atom({ plugin: 'design-desk', key: 'goals' } as const, { strategy: '', objective: '' })
const launch = atom({ plugin: 'design-desk', key: 'launch' } as const, null as Launch | null)
const features = atom({ plugin: 'design-desk', key: 'features' } as const, [] as string[])
const step = atom({ plugin: 'design-desk', key: 'step' } as const, '')
const checked = atom({ plugin: 'design-desk', key: 'checked' } as const, {} as Record<string, boolean>)
const fixScope = atom({ plugin: 'design-desk', key: 'fixScope' } as const, BUILD_SCOPE)
const expected = atom({ plugin: 'design-desk', key: 'expected' } as const, [] as Tagged[])
const skipped = atom({ plugin: 'design-desk', key: 'skipped' } as const, [] as Skipped[])
const NEW_IDEA: Idea = { tokens: 0, designTokens: 0, rounds: 0, lastDesignAt: 0, waitedMs: 0, isHandedOff: false }
const handoff = atom({ plugin: 'design-desk', key: 'handoff' } as const, false)
const phaseRules = atom({ plugin: 'design-desk', key: 'phaseRules' } as const, NO_RULES)
const rounds = atom({ plugin: 'design-desk', key: 'rounds' } as const, [] as Round[])
const idea = atom({ plugin: 'design-desk', key: 'idea' } as const, NEW_IDEA)
const engineer = atom({ plugin: 'design-desk', key: 'needsEngineer' } as const, [] as string[])
const flags = atom({ plugin: 'design-desk', key: 'flags' } as const, [] as string[])
const stepsDone = atom({ plugin: 'design-desk', key: 'stepsDone' } as const, [] as string[])
const followed = atom({ plugin: 'design-desk', key: 'followed' } as const, NO_FOLLOWED)
const library = atom({ plugin: 'design-desk', key: 'library' } as const, '')
/** Which details are open: the hand-off details, a Fix group, the round's details. Open for the session only. */
const opened = atom({ plugin: 'design-desk', key: 'opened' } as const, {} as Record<string, boolean>)

/** Prompts the designer sends; a peer's, a notification's or the desk's own carry nothing. */
const FROM_THE_DESIGNER = new Set(['composer', 'bridge', 'sdk', 'slack-ping'])

/** The crab's size on a desktop, in CSS px. */
const CRAB = 36

const CLAY = '#D97757'
const MUTED = '#8A8F98'
/** The cards' fill: the muted grey at low alpha, so it sits on light and dark alike. */
const CARD = 'rgba(138,143,152,0.10)'
/** The launch bar's four groups, in the order drawn, each with its hue. */
const GROUPS = [
  { id: 'done', name: 'Done', color: '#16A34A' },
  { id: 'wip', name: 'WIP', color: CLAY },
  { id: 'review', name: 'In review', color: '#8A93A6' },
  { id: 'blocked', name: 'Blocked', color: '#C2410C' },
] as const

/** The session this module serves: where the plugin, the design brain and the project are. */
const session = {
  plugin: '',
  brain: '',
  project: '.',
  /** The round under way: which phase rode on the prompt, when it was sent, and its largest request so far. */
  round: null as null | { phase: 'design' | 'handoff'; at: number; peak: number },
}

// ------------------------------------------------------------------ state helpers

const keep = async <T,>($: EngineInterface, key: string, value: T) => {
  await $.store.set(key, value as never)
}

const setOn = async ($: EngineInterface, value: boolean) => {
  await update($, isOn, () => value)
  await keep($, STORE.isOn, value)
}

const setMode = async ($: EngineInterface, value: Mode) => {
  await update($, mode, () => value)
  await keep($, STORE.mode, value)
}

const setHandoff = async ($: EngineInterface, value: boolean) => {
  // Turning it off after a hand-off starts the next idea.
  if (!value && (await read($, idea)).isHandedOff) {
    await update($, idea, () => NEW_IDEA)
    await keep($, STORE.idea, NEW_IDEA)
    await update($, engineer, () => [])
  }
  await update($, handoff, () => value)
  await keep($, STORE.handoff, value)
}

const storeQueue = async ($: EngineInterface, next: Queued[], isSending = false) => {
  await update($, queue, () => next)
  await keep($, STORE.queue, next)
  if (!isSending) await showInBox($, next)
}

/**
 * The waiting blocks sit in the message box as one short tag at its start, so the designer types their own
 * words after it and sends once. What they typed stays; the tag is only a marker, the band above stays the list.
 */
const showInBox = async ($: EngineInterface, list: Queued[]) => {
  try {
    const draft = withoutMarker((await $.prompt.read()).text)
    const marker = markerOf(list)
    if (marker === '' && draft === (await $.prompt.read()).text) return
    await $.prompt.fill({
      text: `${marker}${draft}`,
      mode: 'replace',
      ...(marker === '' ? {} : { decorations: [{ start: 0, end: marker.length - 1, color: CLAY, bold: true }] }),
    })
  } catch {
    // No message box here (a headless run): the band above still shows what rides.
  }
}

const storeExpected = async ($: EngineInterface, next: Tagged[]) => {
  await update($, expected, () => next)
  await keep($, STORE.expected, next)
}

/** A tap adds its block, or replaces the block of the same key; tapped again unchanged, it comes off. */
const addBlock = async ($: EngineInterface, block: Queued) => {
  if (!(await read($, isOn))) return
  const list = await read($, queue)
  const same = list.find(one => one.key === block.key)
  if (same !== undefined && JSON.stringify(same) === JSON.stringify(block)) return storeQueue($, list.filter(one => one.key !== block.key))
  return storeQueue($, same === undefined ? [...list, block] : list.map(one => (one.key === block.key ? block : one)))
}

const removeBlock = async ($: EngineInterface, key: string) => storeQueue($, (await read($, queue)).filter(one => one.key !== key))

const toggleItem = async ($: EngineInterface, tag: string, isOnNow: boolean) => {
  const next = { ...(await read($, checked)), [tag]: !isOnNow }
  await update($, checked, () => next)
  await keep($, STORE.checked, next)
}

const setFixScope = async ($: EngineInterface, scope: string) => {
  await update($, fixScope, () => scope)
  await keep($, STORE.fixScope, scope)
}

/** A path with its links and dots resolved, or as given when it cannot be. */
const realPath = async ($: EngineInterface, path: string) => {
  try {
    return (await $.fs.stat(path, { resolve: true })).realPath ?? path
  } catch {
    return path
  }
}

const readText = async ($: EngineInterface, path: string) => {
  try {
    return await $.fs.read(path)
  } catch {
    return ''
  }
}

const listOf = async ($: EngineInterface, path: string) => {
  try {
    return await $.fs.list(path)
  } catch {
    return []
  }
}

/** Every feature file under work/: project / epic / F<n>-<name>.md, one or two folders down. */
const featureFiles = async ($: EngineInterface) => {
  const root = `${session.project}/${FILES.work}`
  const found: { path: string; name: string }[] = []
  const walk = async (folder: string, depth: number) => {
    for (const entry of await listOf($, folder)) {
      const path = `${folder}/${entry.name}`
      if (entry.kind === 'dir' && depth < 3) await walk(path, depth + 1)
      else if (entry.kind === 'file' && /^F\d+.*\.md$/.test(entry.name)) found.push({ path, name: entry.name })
    }
  }
  await walk(root, 1)
  return found
}

/** The phase lists from the project's rules file: the first file that has them. */
const loadRules = async ($: EngineInterface) => {
  for (const file of RULES_FILES) {
    const rules = parsePhaseRules(await readText($, `${session.project}/${file}`), file)
    if (rules.source !== '') {
      await update($, phaseRules, () => rules)
      return
    }
  }
  await update($, phaseRules, () => NO_RULES)
}

/** Quiet housekeeping flags: a long history, a long memory index, worktrees nobody touched in two weeks. */
const loadFlags = async ($: EngineInterface) => {
  const found: string[] = []
  const last = (await read($, rounds)).at(-1)
  if (last !== undefined && last.peak > HISTORY_LIMIT) found.push(`History is ${shortCount(last.peak)} tokens · start a fresh session`)
  const home = await $.env.get('HOME')
  if (home !== undefined) {
    const slug = session.project.replace(/[^A-Za-z0-9]/g, '-')
    try {
      const memory = await $.fs.stat(`${home}/.claude/projects/${slug}/memory/MEMORY.md`)
      if (memory.size > MEMORY_LIMIT) found.push(`Memory index is ${(memory.size / 1024).toFixed(1)} KB`)
    } catch {
      // No memory index: nothing to flag.
    }
  }
  try {
    const run = await $.process.run(['git', 'worktree', 'list', '--porcelain'], { cwd: session.project, timeoutMs: 5000 })
    const paths = run.stdout
      .split('\n')
      .filter(line => line.startsWith('worktree '))
      .map(line => line.slice('worktree '.length))
      .slice(1)
    const now = await $.clock.now()
    let idle = 0
    for (const path of paths) {
      try {
        if (now - (await $.fs.stat(path)).mtimeMs > IDLE_WORKTREE_MS) idle += 1
      } catch {
        // A worktree folder that is gone is git's to prune.
      }
    }
    if (idle > 0) found.push(`${idle} ${idle === 1 ? 'worktree' : 'worktrees'} untouched for 2 weeks`)
  } catch {
    // Not a git folder: nothing to flag.
  }
  await update($, flags, () => found)
}

/** Reads the work/ files again: the north stars, the next release and every task stage. */
const loadProject = async ($: EngineInterface) => {
  const at = (file: string) => `${session.project}/${file}`
  const starsText = await readText($, at(FILES.stars))
  const readStars = parseNorthStars(starsText)
  await update($, stars, () => readStars)
  const readGoals = parseGoals(starsText)
  await update($, goals, () => readGoals)
  const today = new Date(await $.clock.now()).toISOString().slice(0, 10)
  const release = nextRelease(await readText($, at(FILES.registry)), today)
  const allStages: string[] = []
  const names: string[] = []
  for (const file of await featureFiles($)) {
    const text = await readText($, file.path)
    allStages.push(...stagesOf(text))
    names.push(featureName(text, file.name))
  }
  const theLaunch = launchOf(allStages, release)
  await update($, launch, () => theLaunch)
  await update($, features, () => names)
  const rulesText = (await Promise.all(RULES_FILES.map(file => readText($, at(file))))).join('\n')
  const theLibrary = libraryOf(await readText($, at('components.json')), rulesText)
  await update($, library, () => theLibrary)
}

const openDesk = ($: EngineInterface) => $.ui.open({ id: PANE, title: 'Design desk', focus: true, closeOnEscape: true })

/** The queue goes out: its tags wait for the agent's report, and the last report's gaps clear. */
const sendOut = async ($: EngineInterface, typed = '') => {
  const list = await read($, queue)
  // The words "hand-off" turn hand-off on, desk open or not; the phase rides with Build or Fix work.
  if (isHandoffAsk(typed) && !(await read($, handoff))) await setHandoff($, true)
  const isHandoff = await read($, handoff)
  const rules = await read($, phaseRules)
  const phase = isWork(list) || isHandoffAsk(typed) ? (isHandoff ? handoffPrompt(rules) : designPrompt(rules)) : isUnclearPush(typed) ? ASK_PHASE : ''
  const text = promptOf(list, phase, await read($, library))
  if (text === undefined) return undefined
  session.round = phase === '' || phase === ASK_PHASE ? null : { phase: isHandoff ? 'handoff' : 'design', at: await $.clock.now(), peak: 0 }
  await storeExpected($, tagsOf(list))
  await update($, skipped, () => [])
  await storeQueue($, [], true)
  return text
}

/** Send now: the queued blocks go as a prompt of their own. */
const sendNow = async ($: EngineInterface) => {
  const text = await sendOut($)
  if (text === undefined) return
  await showInBox($, [])
  await $.prompt.submit({ text, asUser: true })
}

/** A round ends: what it cost, read from the session's own usage, added to the idea under way. */
const recordRound = async ($: EngineInterface, answer: string, tokens: number, ms: number) => {
  const now = session.round
  session.round = null
  if (now === null) return
  const round: Round = { at: now.at, phase: now.phase, tokens, ms, peak: now.peak, hasLink: /https?:\/\/\S+/.test(answer) }
  const list = [...(await read($, rounds)), round].slice(-40)
  await update($, rounds, () => list)
  await keep($, STORE.rounds, list)
  const before = (await read($, idea)).isHandedOff && round.phase === 'design' ? NEW_IDEA : await read($, idea)
  const next: Idea =
    round.phase === 'design'
      ? { ...before, tokens: before.tokens + tokens, designTokens: before.designTokens + tokens, rounds: before.rounds + 1, lastDesignAt: round.at + ms }
      : {
          ...before,
          tokens: before.tokens + tokens,
          rounds: before.rounds + 1,
          waitedMs: before.waitedMs === 0 && before.lastDesignAt > 0 ? Math.max(0, round.at - before.lastDesignAt) : before.waitedMs,
          isHandedOff: true,
        }
  await update($, idea, () => next)
  await keep($, STORE.idea, next)
  if (round.phase === 'handoff') await update($, engineer, () => needsEngineer(answer))
  await loadFlags($)
}

/**
 * What skipping the engineering checks saved in a design round: the average hand-off round against the
 * average design round, once both have been measured. Null until then, so the line never guesses.
 */
const savedBy = (list: Round[]) => {
  const design = list.filter(one => one.phase === 'design')
  const handoffs = list.filter(one => one.phase === 'handoff')
  if (design.length === 0 || handoffs.length === 0) return null
  const mean = (values: number[]) => values.reduce((sum, one) => sum + one, 0) / values.length
  const tokens = mean(handoffs.map(one => one.tokens)) - mean(design.map(one => one.tokens))
  const ms = mean(handoffs.map(one => one.ms)) - mean(design.map(one => one.ms))
  return tokens > 0 ? { tokens, ms: Math.max(0, ms) } : null
}

/** A stored score, kept only where it is a number from 0 to 100. */
const scoresFrom = (stored: unknown): Followed => {
  const pct = (value: unknown) => (typeof value === 'number' && value >= 0 && value <= 100 ? value : null)
  const one = (value: unknown): Score => {
    const raw = (value ?? {}) as Partial<Record<keyof Score, unknown>>
    return { checklist: pct(raw.checklist), system: pct(raw.system) }
  }
  const raw = (stored ?? {}) as Partial<Record<Mode, unknown>>
  return { build: one(raw.build), fix: one(raw.fix) }
}

// ------------------------------------------------------------------ the hooks

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'desk', description: 'Open the design desk: north stars, launch, and the Build and Fix checklists' })
    session.plugin = $.plugin.root
    session.brain = await realPath($, `${$.plugin.root}/../..`)
    session.project = e.cwd
    const storedOn = await $.store.get(STORE.isOn)
    await update($, isOn, () => storedOn !== false)
    const storedMode = await $.store.get(STORE.mode)
    await update($, mode, (): Mode => (storedMode === 'fix' ? 'fix' : 'build'))
    const storedQueue = await $.store.get(STORE.queue)
    await update($, queue, () =>
      Array.isArray(storedQueue)
        ? storedQueue.filter((one): one is Queued => one !== null && typeof one === 'object' && typeof (one as Queued).key === 'string' && Array.isArray((one as Queued).lines) && Array.isArray((one as Queued).tags))
        : [],
    )
    const storedChecked = await $.store.get(STORE.checked)
    await update($, checked, () =>
      storedChecked !== null && typeof storedChecked === 'object' && !Array.isArray(storedChecked)
        ? Object.fromEntries(Object.entries(storedChecked as Record<string, unknown>).filter((pair): pair is [string, boolean] => typeof pair[1] === 'boolean'))
        : {},
    )
    const storedScope = await $.store.get(STORE.fixScope)
    await update($, fixScope, () => (typeof storedScope === 'string' && storedScope !== '' ? storedScope : BUILD_SCOPE))
    const storedFlag = (await $.store.get(STORE.handoff)) === true
    const storedExpected = await $.store.get(STORE.expected)
    await update($, expected, () =>
      Array.isArray(storedExpected) ? storedExpected.filter((one): one is Tagged => one !== null && typeof one === 'object' && typeof (one as Tagged).tag === 'string') : [],
    )
    await update($, skipped, () => [])
    await update($, step, () => '')
    await update($, handoff, () => storedFlag)
    const storedRounds = await $.store.get(STORE.rounds)
    await update($, rounds, () => (Array.isArray(storedRounds) ? (storedRounds as Round[]).filter(one => one !== null && typeof one === 'object' && typeof one.tokens === 'number').slice(-40) : []))
    const storedIdea = await $.store.get(STORE.idea)
    await update($, idea, () => (storedIdea !== null && typeof storedIdea === 'object' && typeof (storedIdea as Idea).tokens === 'number' ? (storedIdea as Idea) : NEW_IDEA))
    const storedDone = await $.store.get(STORE.stepsDone)
    await update($, stepsDone, () => (Array.isArray(storedDone) ? STEPS.map(one => one.id).filter(id => storedDone.includes(id)) : []))
    const storedFollowed = await $.store.get(STORE.followed)
    await update($, followed, () => scoresFrom(storedFollowed))
    await update($, engineer, () => [])
    session.round = null
    await loadProject($)
    await loadRules($)
    await loadFlags($)
    return next(e)
  })

  on('command.run', { command: 'desk' }, async $ => {
    await loadProject($)
    await loadRules($)
    await loadFlags($)
    await openDesk($)
    return { text: 'Design desk open.' }
  })

  // The only thing the desk adds to a prompt: the blocks the designer tapped, each visible above the box first.
  on('prompt.submit', async ($, e, next) => {
    if (!FROM_THE_DESIGNER.has(e.origin.kind) || !(await read($, isOn))) return next(e)
    const text = await sendOut($, e.text)
    if (text === undefined) return next(e)
    return next({ ...e, text: ownWords(e.text), context: [...(e.context ?? []), text] })
  }).catch(($, e, next) => next(e))

  // The largest request of the round: how much history it carried.
  on('turn.step', async function* ($, e, next) {
    const result = yield* next(e)
    const usage = (result as { usage?: Parameters<typeof contextOf>[0] } | undefined)?.usage
    if (session.round !== null && (e as { agentId?: string }).agentId === undefined) session.round.peak = Math.max(session.round.peak, contextOf(usage))
    return result
  })

  // The cross-check: every tag the prompt carried must come back as done; what does not is shown, never acted on.
  on('turn.complete', async ($, e, next) => {
    const answered = await next(e)
    if (e.agentId !== undefined) return answered
    await loadProject($)
    await recordRound($, e.answer, tokensOf(e.usage), e.durationMs)
    const waiting = await read($, expected)
    if (waiting.length === 0) return answered
    const missed = crossCheck(waiting, e.answer)
    await update($, skipped, () => missed)
    const scores = followedOf(await read($, followed), waiting, missed, e.answer)
    await update($, followed, () => scores)
    await keep($, STORE.followed, scores)
    const done = stepsDoneAfter(await read($, stepsDone), waiting, missed)
    await update($, stepsDone, () => done)
    await keep($, STORE.stepsDone, done)
    await storeExpected($, [])
    return answered
  })

  // ---------------------------------------------------------------- the band above the prompt

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || !(await read($, isOn))) return next(e)
    const list = await read($, queue)
    const missed = await read($, skipped)
    if (list.length === 0 && missed.length === 0) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const tagCount = tagsOf(list).length
    return (
      <Box key="band" flexDirection="column" gap={0}>
        {missed.length > 0 && (
          <Box key="skipped" flexDirection="row" gap={1} alignItems="center" flexWrap="wrap">
            <Text color={CLAY} bold>
              Skipped {missed.length}:
            </Text>
            <Text wrap="truncate-end">{shortLine(missed.map(one => one.tag).join(', '), 40)}</Text>
            <Button key="band-sendback" label="Send back" variant="primary" onPress={() => void addBlock($, sendBackBlock(missed))} />
            <Button key="band-police" label="Police" dimColor onPress={() => void addBlock($, policeBlock(session.plugin, session.brain, missed))} />
            <Button key="band-dismiss" label="Dismiss" dimColor onPress={() => void update($, skipped, () => [])} />
          </Box>
        )}
        {list.map(one => (
          <Box key={`line-${one.key}`} flexDirection="row" gap={1} alignItems="center">
            <Text color={CLAY}>{one.title}</Text>
            <Text dimColor>{one.tags.length > 0 ? `${one.tags.length} ${one.tags.length === 1 ? 'tag' : 'tags'}` : ''}</Text>
            <Button key={`remove-${one.key}`} label="×" plain dimColor onPress={() => void removeBlock($, one.key)} />
          </Box>
        ))}
        {list.length > 0 && (
          <Box key="band-actions" flexDirection="row" gap={1}>
            <Text dimColor>{tagCount > 0 ? `In your message · add your own words and press Enter · ${tagCount} checks` : 'In your message · add your own words and press Enter'}</Text>
            <Button key="send-now" label="Send as is" dimColor onPress={() => void sendNow($)} />
            <Button key="clear" label="Clear" dimColor onPress={() => void storeQueue($, [])} />
          </Box>
        )}
      </Box>
    )
  })

  // ---------------------------------------------------------------- the pane

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const elements = $.ui.resolve(e)
    const { Box, Button, Text } = elements
    const Svg = e.surface !== 'terminal' && 'Svg' in elements ? elements.Svg : undefined
    const isDeskOn = await read($, isOn)
    const list = await read($, queue)
    const theStars = await read($, stars)
    const theLaunch = await read($, launch)
    const theFeatures = await read($, features)
    const theMode = await read($, mode)
    const chosenStep = await read($, step)
    const ticks = await read($, checked)
    const scope = await read($, fixScope)
    const missed = await read($, skipped)
    const isHandoff = await read($, handoff)
    const rules = await read($, phaseRules)
    const allRounds = await read($, rounds)
    const theIdea = await read($, idea)
    const forEngineer = await read($, engineer)
    const quiet = await read($, flags)
    const isQueued = (key: string) => list.some(one => one.key === key)

    const crab = (key: string, role: string, mood: Mood) =>
      Svg === undefined ? (
        <Text key={key} color={mood === 'off' ? MUTED : (ROLES[role]?.color ?? CLAY)}>
          ●
        </Text>
      ) : (
        <Box key={key}>
          <Svg source={crabSvg(role, mood, CRAB)} alt={`${ROLES[role]?.name ?? 'Desk'}, ${mood === 'work' ? 'queued' : 'waiting'}`} width={CRAB} height={CRAB} />
        </Box>
      )
    const label = (key: string, text: string) => (
      <Text key={key} dimColor>
        {text}
      </Text>
    )
    const lib = await read($, library)
    const scores = await read($, followed)
    const theGoals = await read($, goals)
    const onSwitch = <Button key="desk-switch" label="Turn on" onPress={() => void setOn($, true)} />
    /** A hairline between sections: an SVG rule on a graphical surface, a dim line of box-drawing on the terminal. */
    const sep = (key: string) =>
      Svg === undefined ? (
        <Text key={key} dimColor>
          {'─'.repeat(Math.max(8, Math.min(e.props.bodyColumns - 2, 60)))}
        </Text>
      ) : (
        <Box key={key} flexDirection="column">
          <Svg source={RULE_SVG} alt="Divider" height={1} />
        </Box>
      )

    if (!isDeskOn) {
      return (
        <Box key="desk" flexDirection="column" gap={1}>
          <Box key="off-row" flexDirection="row" justifyContent="space-between" alignItems="center">
            <Text dimColor>The desk is off · nothing is added to your prompts</Text>
            {onSwitch}
          </Box>
        </Box>
      )
    }

    const isOpen = await read($, opened)
    const flip = (key: string) => update($, opened, now => ({ ...now, [key]: !now[key] }))
    const more = (key: string, open: boolean) => <Button key={key} label={open ? 'Hide' : 'Details'} plain dimColor onPress={() => void flip(key)} />

    /** One card: a soft fill that reads in both themes, rounded by a border in the fill's own colour, an eyebrow header, then its body. */
    const section = (key: string, title: string, body: unknown, right?: unknown) => (
      <Box key={key} flexDirection="column" gap={1} backgroundColor={CARD} borderStyle="round" borderColor={CARD} paddingX={1} paddingY={1}>
        <Box key={`${key}-head`} flexDirection="row" justifyContent="space-between" alignItems="center">
          <Box key={`${key}-name`} flexDirection="row" gap={1} alignItems="center">
            {Svg !== undefined && ICONS[key] !== undefined && <Svg source={iconSvg(ICONS[key] ?? '')} alt={`${title.charAt(0)}${title.slice(1).toLowerCase()} icon`} width={16} height={16} />}
            {label(`${key}-title`, title)}
          </Box>
          {right ?? null}
        </Box>
        {body as never}
      </Box>
    )
    const goalLine = (key: string, name: string, text: string, isStrong: boolean) =>
      text === '' ? null : (
        <Box key={key} flexDirection="row" gap={1}>
          <Text dimColor>{name}</Text>
          <Text bold={isStrong} dimColor={!isStrong}>
            {text}
          </Text>
        </Box>
      )

    // ---- North stars: two goals side by side, number big. Empty until step 1 sets them.
    const hasStars = theStars.length > 0
    const shown = hasStars ? theStars : PLACEHOLDER_STARS
    const northStars = (
      <Box key="stars" flexDirection="column" gap={1}>
        {goalLine('goal-strategy', 'Strategy', theGoals.strategy, false)}
        {goalLine('goal-objective', 'Objective', theGoals.objective, true)}
        <Box key="stars-row" flexDirection="row" gap={1}>
          {shown.map((one, i) => (
            <Box key={`star-${i}`} flexDirection="column" width="50%" flexShrink={1} backgroundColor={CARD} borderStyle="round" borderColor={CARD} paddingX={1} paddingY={1}>
              {Svg === undefined ? <Text bold>{one.big}</Text> : <Svg source={bigSvg(one.big)} alt={hasStars ? `${one.big}, ${one.goal}, ${one.scope}` : 'Not set yet'} width={bigWidth(one.big)} height={36} />}
              <Text dimColor={!hasStars} wrap="truncate-end">
                {one.goal}
              </Text>
            </Box>
          ))}
        </Box>
        {hasStars ? (
          <Box key="stars-foot" flexDirection="row" justifyContent="flex-end" alignItems="center">
            <Button key="numbers" label={isQueued('numbers') ? 'Check current numbers ✓' : 'Check current numbers'} plain dimColor={!isQueued('numbers')} onPress={() => void addBlock($, numbersBlock(theStars))} />
          </Box>
        ) : (
          <Text key="stars-hint" dimColor>
            Set them in Build, step 1
          </Text>
        )}
      </Box>
    )

    // ---- Launch: the next release and how its tasks stand. One quiet line until the work files exist.
    const launchBar =
      theLaunch === null ? null : (
        <Box key="launch" flexDirection="column" gap={0}>
          <Text bold>{`Launch ${theLaunch.date === '' ? '--' : theLaunch.date}`}</Text>
          {Svg !== undefined && (
            <Svg
              source={launchSvg(theLaunch)}
              alt={GROUPS.map(group => `${group.name} ${shareOf(theLaunch, group.id)}%`).join(', ')}
              height={10}
            />
          )}
          <Box key="launch-legend" flexDirection="row" columnGap={1} rowGap={0} flexWrap="wrap">
            {GROUPS.map(group => (
              <Box key={`legend-${group.id}`} flexDirection="row" gap={1}>
                <Text color={group.color}>●</Text>
                <Text>{group.name}</Text>
                <Text dimColor>{`${shareOf(theLaunch, group.id)}%`}</Text>
              </Box>
            ))}
          </Box>
        </Box>
      )

    // ---- Build or Fix.
    const isBuild = theMode === 'build'
    const modeRow = (
      <Box key="mode" flexDirection="column" gap={0}>
        <Box key="mode-tabs" flexDirection="row" gap={1} alignItems="center">
          <Button key="mode-build" label="Build" {...(isBuild ? {} : { plain: true as const, dimColor: true })} onPress={() => void setMode($, 'build')} />
          <Button key="mode-fix" label="Fix" {...(isBuild ? { plain: true as const, dimColor: true } : {})} onPress={() => void setMode($, 'fix')} />
          <Text dimColor>{isBuild ? 'Make something new' : "Check what's there"}</Text>
        </Box>
      </Box>
    )

    // ---- Scores for the mode in use, shown once the agent has reported.
    const score = scores[theMode]
    const pairs: [string, number | null][] = [
      ['Checklist', score.checklist],
      ['Design system', score.system],
    ]
    const followedRow =
      score.checklist === null && score.system === null ? null : (
        <Box key="followed" flexDirection="row" gap={2} alignItems="center">
          {pairs.map(([name, pct]) => (
            <Box key={`followed-${name}`} flexDirection="row" gap={1} alignItems="center" flexGrow={1}>
              <Box key={`followed-name-${name}`} flexShrink={0}>
                <Text wrap="truncate-end">{name}</Text>
              </Box>
              {Svg !== undefined && (
                <Box key={`followed-bar-${name}`} flexGrow={1} flexDirection="column">
                  <Svg source={pctSvg(pct)} alt={pct === null ? `${name}: not measured yet` : `${name} ${pct}%`} height={4} />
                </Box>
              )}
              <Text color={toneOf(pct)} dimColor={pct === null}>
                {pct === null ? '--' : `${pct}%`}
              </Text>
            </Box>
          ))}
        </Box>
      )

    // ---- Ready for engineers: one row; what each phase runs sits behind Details.
    const phaseSteps = isHandoff ? rules.handoff : rules.design
    const phaseOpen = isOpen['phase-more'] === true
    const switchRow = (
      <Box key="phase" flexDirection="column" gap={0}>
        <Text dimColor>{isHandoff ? SWITCH_LINE.on : SWITCH_LINE.off}</Text>
        <Box key="phase-steps-head" flexDirection="row">
          <Button key="phase-more" label={phaseOpen ? 'Hide steps' : 'Show steps'} plain dimColor onPress={() => void flip('phase-more')} />
        </Box>
        {phaseOpen &&
          (rules.source === '' ? (
            <Text dimColor>{'Add "Design phase" and "Hand-off" lists to the rules file'}</Text>
          ) : (
            phaseSteps.map((line, i) => (
              <Text key={`phase-step-${i}`} dimColor wrap="truncate-end">{`· ${line}`}</Text>
            ))
          ))}
      </Box>
    )

    // ---- The last round, in one line; the idea's cost and the saving behind Details.
    const last = allRounds.at(-1)
    const saved = savedBy(allRounds)
    const roundOpen = isOpen['round-more'] === true
    const tracking =
      last === undefined ? null : (
        <Box key="tracking" flexDirection="column" gap={0}>
          <Box key="tracking-row" flexDirection="row" justifyContent="space-between" alignItems="center">
            <Text dimColor wrap="truncate-end">
              {[
                'Last round',
                `${last.tokens === 0 ? '--' : shortCount(last.tokens)} tokens`,
                `${shortTime(last.ms)} ${last.hasLink ? (last.phase === 'handoff' ? 'to pull request' : 'to live link') : 'to answer'}`,
                `${last.peak === 0 ? '--' : shortCount(last.peak)} peak context`,
              ].join(' · ')}
            </Text>
            {more('round-more', roundOpen)}
          </Box>
          {roundOpen && (
            <Text dimColor>
              {theIdea.isHandedOff
                ? `Cost to approval: ${shortCount(theIdea.designTokens)} design + ${shortCount(theIdea.tokens - theIdea.designTokens)} hand-off = ${shortCount(theIdea.tokens)}${theIdea.waitedMs > 0 ? ` · waited ${shortTime(theIdea.waitedMs)}` : ''}`
                : `This idea so far: ${shortCount(theIdea.tokens)} tokens over ${theIdea.rounds} ${theIdea.rounds === 1 ? 'round' : 'rounds'}`}
            </Text>
          )}
          {roundOpen && last.phase === 'design' && (
            <Box key="saved">
              <Text dimColor>
                {saved === null ? 'Skipped merge, typecheck and tests' : `Skipped merge, typecheck and tests · saved about ${shortCount(saved.tokens)} tokens and ${shortTime(saved.ms)}`}
              </Text>
            </Box>
          )}
        </Box>
      )
    const engineerLines = forEngineer.slice(0, 4).map((line, i) => (
      <Box key={`engineer-${i}`}>
        <Text dimColor wrap="truncate-end">{`Needs an engineer: ${line}`}</Text>
      </Box>
    ))
    const flagLines = quiet.map((line, i) => (
      <Box key={`flag-${i}`} flexDirection="row" gap={1}>
        <Text color="#B45309">●</Text>
        <Text dimColor>{line}</Text>
      </Box>
    ))

    const checkRow = (key: string, tag: string, text: string, isTickedNow: boolean) => (
      <Button key={key} label={`${isTickedNow ? '☑' : '☐'} ${text}`} plain dimColor={!isTickedNow} onPress={() => void toggleItem($, tag, isTickedNow)} />
    )
    const checks = (n: number) => `${n} ${n === 1 ? 'check' : 'checks'}`

    // ---- Build: six steps in order, one open at a time; the open one shows its checks and one filled action.
    const reported = await read($, stepsDone)
    // Step 1 is done once the north stars exist, whoever wrote them.
    const finished = theStars.length > 0 ? [...reported, 'stars'] : reported
    const nextStep = STEPS.find(one => !finished.includes(one.id))?.id ?? ''
    const openStep = chosenStep === '' ? nextStep : chosenStep
    const buildRows = STEPS.map(one => {
      const isOpenStep = openStep === one.id
      const block = buildBlock(one, ticks, session.plugin)
      const queued = isQueued(block.key)
      const role = ROLES[one.role]
      return (
        <Box key={`step-${one.id}`} flexDirection="column" paddingX={1} {...(isOpenStep ? { borderStyle: 'round', borderColor: 'text' } : {})}>
          <Box key={`step-head-${one.id}`} flexDirection="row" gap={1} alignItems="center" justifyContent="space-between">
            <Box key={`step-who-${one.id}`} flexDirection="row" gap={1} alignItems="center">
              {crab(`crab-${one.id}`, one.role === 'cpo' ? 'cpo' : one.role, queued ? 'work' : 'idle')}
              <Button key={`open-step-${one.id}`} label={`${one.tag.slice(1)}. ${one.name}`} plain onPress={() => void update($, step, () => (isOpenStep ? 'none' : one.id))} />
              <Text dimColor>{role?.name ?? ''}</Text>
            </Box>
            <Box key={`step-state-${one.id}`} flexDirection="row" gap={1} alignItems="center">
              {queued ? <Text color={CLAY}>Added</Text> : <Text dimColor>{finished.includes(one.id) ? 'Done' : checks(block.tags.length)}</Text>}
              {Svg !== undefined && (
                <Svg
                  source={stateSvg(finished.includes(one.id) ? 'done' : one.id === nextStep ? 'next' : 'todo')}
                  alt={finished.includes(one.id) ? 'Done' : one.id === nextStep ? 'Next' : 'Not started'}
                  width={16}
                  height={16}
                />
              )}
            </Box>
          </Box>
          {isOpenStep && (
            <Box key={`step-body-${one.id}`} flexDirection="column" gap={0} paddingLeft={4}>
              {one.items.map(entry => checkRow(`check-${entry.tag}`, entry.tag, entry.text, isTicked(entry, ticks)))}
              <Box key={`step-go-${one.id}`} flexDirection="row" justifyContent="flex-end">
                <Button
                  key={`queue-${one.id}`}
                  label={queued ? 'Added ✓' : block.tags.length === 0 ? 'Tick what to add' : `Add ${checks(block.tags.length)}`}
                  {...(queued || block.tags.length === 0 ? { dimColor: true } : { variant: 'primary' as const })}
                  onPress={() => void (block.tags.length === 0 ? undefined : addBlock($, block))}
                />
              </Box>
            </Box>
          )}
        </Box>
      )
    })

    // ---- Fix: what to check, then three groups that open on tap, then one filled action.
    const scopes = [BUILD_SCOPE, ...theFeatures]
    const fix = fixBlock(scope, ticks, session.plugin, lib)
    const fixQueued = isQueued(fix.key)
    const fixGroups = FIX_GROUPS.map(group => {
      const items = FIX_ITEMS.filter(one => group.roles.includes(one.role))
      const ticked = items.filter(one => isTicked(one, ticks)).length
      const groupOpen = isOpen[`group-${group.id}`] === true
      return (
        <Box key={`group-${group.id}`} flexDirection="column" gap={0}>
          <Box key={`group-head-${group.id}`} flexDirection="row" justifyContent="space-between" alignItems="center">
            <Button key={`open-group-${group.id}`} label={`${groupOpen ? '▾' : '▸'} ${group.name}`} plain onPress={() => void flip(`group-${group.id}`)} />
            <Text dimColor={ticked === 0} color={ticked === 0 ? undefined : CLAY}>{`${ticked} of ${items.length}`}</Text>
          </Box>
          {groupOpen && (
            <Box key={`group-body-${group.id}`} flexDirection="column" gap={0} paddingLeft={2}>
              {items.map(entry => checkRow(`check-${entry.tag}`, entry.tag, entry.text, isTicked(entry, ticks)))}
            </Box>
          )}
        </Box>
      )
    })
    const fixArea = (
      <Box key="fix" flexDirection="column" gap={1}>
        <Box key="fix-scope" flexDirection="row" gap={1} flexWrap="wrap" alignItems="center">
          <Text dimColor>Check</Text>
          {scopes.map(name => (
            <Button key={`scope-${name}`} label={scope === name ? `${name} ●` : name} dimColor={scope !== name} onPress={() => void setFixScope($, name)} />
          ))}
        </Box>
        <Box key="fix-items" flexDirection="column" gap={0}>
          {fixGroups}
        </Box>
        <Box key="fix-go" flexDirection="row" justifyContent="flex-end">
          <Button
            key="queue-fix"
            label={fixQueued ? 'Added ✓' : fix.tags.length === 0 ? 'Tick what to check' : `Add ${checks(fix.tags.length)}`}
            {...(fixQueued || fix.tags.length === 0 ? { dimColor: true } : { variant: 'primary' as const })}
            onPress={() => void (fix.tags.length === 0 ? undefined : addBlock($, fix))}
          />
        </Box>
      </Box>
    )

    // ---- What the agent left out of its last report.
    const skippedCard =
      missed.length === 0 ? null : (
        <Box key="skipped-card" flexDirection="column" borderStyle="round" borderColor={CLAY} paddingX={1}>
          <Text bold color={CLAY}>{`${checks(missed.length)} skipped`}</Text>
          {missed.slice(0, 6).map(one => (
            <Text key={`skipped-${one.tag}`}>{`${one.text} · ${one.reason}`}</Text>
          ))}
          <Box key="skipped-actions" flexDirection="row" gap={1}>
            <Button key="pane-sendback" label="Send back" variant="primary" onPress={() => void addBlock($, sendBackBlock(missed))} />
            <Button key="pane-dismiss" label="Dismiss" dimColor onPress={() => void update($, skipped, () => [])} />
          </Box>
        </Box>
      )
    const setupRow = (
      <Box key="setup" flexDirection="row" justifyContent="space-between" alignItems="center">
        <Text dimColor>New version · its branches and links</Text>
        <Button key="setup-queue" label={isQueued('setup') ? 'Set up ✓' : 'Set up'} dimColor={!isQueued('setup')} onPress={() => void addBlock($, setupBlock())} />
      </Box>
    )
    const policeRow = (
      <Box key="police" flexDirection="row" justifyContent="space-between" alignItems="center">
        <Box key="police-who" flexDirection="row" gap={1} alignItems="center">
          {crab('crab-police', 'police', isQueued('police') ? 'work' : 'idle')}
          <Text dimColor>Agent broke a rule?</Text>
        </Box>
        <Button key="police-flag" label={isQueued('police') ? 'Flagged ✓' : 'Flag it'} dimColor={!isQueued('police')} onPress={() => void addBlock($, policeBlock(session.plugin, session.brain, missed))} />
      </Box>
    )

    const status = [tracking, ...engineerLines, ...flagLines].filter(one => one !== null)
    return (
      <Box key="desk" flexDirection="column" gap={1}>
        {section('goals', 'NORTH STARS', [northStars, launchBar === null ? null : sep('sep-launch'), launchBar])}
        {section('work', 'BUILD OR FIX', [
          modeRow,
          sep('sep-tabs'),
          followedRow,
          <Text key="pick" bold>
            Select from checklist
          </Text>,
          isBuild ? (
            <Box key="build" flexDirection="column" gap={0}>
              {buildRows}
            </Box>
          ) : (
            fixArea
          ),
          skippedCard,
        ])}
        {section('police-card', 'POLICE', [policeRow])}
        {section('handoff', 'READY FOR ENGINEERS', [switchRow, ...(status.length > 0 ? [sep('sep-status'), ...status] : []), sep('sep-setup'), setupRow], <Button key="phase-switch" label={isHandoff ? 'On' : 'Off'} dimColor={!isHandoff} onPress={() => void setHandoff($, !isHandoff)} />)}
      </Box>
    )
  })
}

/** The Fix checks in three groups, by who owns them. */
const FIX_GROUPS = [
  { id: 'flows', name: 'Flows and words', roles: ['ux', 'copy'] },
  { id: 'visual', name: 'Visual', roles: ['ui'] },
  { id: 'quality', name: 'Quality', roles: ['qa'] },
] as const

/** Green from 90, plain from 70, amber below; muted until measured. */
const toneOf = (pct: number | null) => (pct === null ? undefined : pct >= 90 ? '#15803D' : pct >= 70 ? undefined : '#B45309')

/** A score's bar: one rounded track, filled to the share in the score's tone. */
const pctSvg = (pct: number | null) => {
  const fill = pct === null ? '' : `<rect width="${pct}" height="4" rx="2" fill="${toneOf(pct) ?? '#1F1E1D'}"/>`
  const dark = pct === null || toneOf(pct) !== undefined ? '' : '<style>@media (prefers-color-scheme:dark){rect+rect{fill:#ECEAE4}}</style>'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="4" viewBox="0 0 100 4" preserveAspectRatio="none">${dark}<rect width="100" height="4" rx="2" fill="${MUTED}" fill-opacity="0.25"/>${fill}</svg>`
}

/** The hairline between sections. */
const RULE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1" viewBox="0 0 100 1" preserveAspectRatio="none"><rect width="100" height="1" fill="${MUTED}" fill-opacity="0.55"/></svg>`

/** A step's mark: a green tick when the agent reported it done, an ink ring for the next one, a faint ring otherwise. */
const stateSvg = (state: 'done' | 'next' | 'todo') => {
  const body =
    state === 'done'
      ? '<circle cx="8" cy="8" r="7" fill="#15803D"/><path d="M4.8 8.2l2.2 2.2 4.2-4.6" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
      : state === 'next'
        ? '<circle class="ink" cx="8" cy="8" r="6.2" fill="none" stroke-width="1.8"/>'
        : `<circle cx="8" cy="8" r="6.2" fill="none" stroke="${MUTED}" stroke-opacity="0.5" stroke-width="1.4"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><style>.ink{stroke:#1F1E1D}@media (prefers-color-scheme:dark){.ink{stroke:#ECEAE4}}</style>${body}</svg>`
}

/** The cards' header icons, as lucide draws them: a 24-unit stroke at 2. */
const ICONS: Record<string, string> = {
  goals: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  work: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  'police-card': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  handoff: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" x2="6" y1="9" y2="21"/>',
}

/** One header icon: ink in the light theme, light ink in the dark one. */
const iconSvg = (paths: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><style>g{stroke:#5F5C55}@media (prefers-color-scheme:dark){g{stroke:#B5B1A8}}</style><g>${paths}</g></svg>`

/** A goal number drawn large: the desktop draws text at one size, so the number is an SVG that follows the theme. */
const bigWidth = (text: string) => Math.max(24, Math.ceil(text.length * 17.5) + 4)
const bigSvg = (text: string) => {
  const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${bigWidth(text)}" height="36" viewBox="0 0 ${bigWidth(text)} 36"><style>text{fill:#1F1E1D;font-family:'Geist Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:28px;font-weight:500;letter-spacing:-0.5px}@media (prefers-color-scheme:dark){text{fill:#ECEAE4}}</style><text x="0" y="29">${safe}</text></svg>`
}

/** The launch bar: one rounded track, the four groups side by side, to do left empty. */
const launchSvg = (theLaunch: Launch) => {
  let x = 0
  const parts = GROUPS.map(group => {
    const width = shareOf(theLaunch, group.id)
    const part = width === 0 ? '' : `<rect x="${x}" width="${width}" height="10" fill="${group.color}"/>`
    x += width
    return part
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="10" viewBox="0 0 100 10" preserveAspectRatio="none"><clipPath id="r"><rect width="100" height="10" rx="5"/></clipPath><g clip-path="url(#r)"><rect width="100" height="10" fill="${MUTED}" fill-opacity="0.25"/>${parts}</g></svg>`
}
