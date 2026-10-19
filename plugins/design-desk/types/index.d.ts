/** One north star, as work/northstars.md writes it: the goal number, the goal, its scope. */
export type NorthStar = { big: string; goal: string; scope: string }

/** The four groups the launch bar shows, plus work not started. Descoped work is left out. */
export type LaunchGroup = 'done' | 'wip' | 'review' | 'blocked' | 'todo'

/** The launch: the release it ships in and how its tasks stand, counted from the work/ files. */
export type Launch = { release: string; date: string; counts: Record<LaunchGroup, number>; total: number }

/** Build makes something new step by step; Fix checks and flags what is wrong or missing. */
export type Mode = 'build' | 'fix'

/** One tagged item the agent must report on: `B2.3`, `F4`. */
export type Tagged = { tag: string; text: string }

/** One block the desk adds to the next prompt: visible above the prompt box, removable with ×. */
export type Queued = { key: string; title: string; lines: string[]; tags: Tagged[] }

/** An item the agent did not report as done: never mentioned, or skipped with a reason. */
export type Skipped = { tag: string; text: string; reason: string }

/** One round: a prompt that carried a phase, and what it cost, read from the session's own usage. */
export type Round = { at: number; phase: 'design' | 'handoff'; tokens: number; ms: number; peak: number; hasLink: boolean }

/** The idea under way: its rounds so far, and how long it waited for the team between design and hand-off. */
export type Idea = { tokens: number; designTokens: number; rounds: number; lastDesignAt: number; waitedMs: number; isHandedOff: boolean }

declare module 'claude-code' {
  interface PluginState {
    'design-desk': {
      isOn: boolean
      mode: Mode
      queue: Queued[]
      stars: NorthStar[]
      /** The strategy and the objective the north stars serve, from work/northstars.md. */
      goals: { strategy: string; objective: string }
      launch: Launch | null
      features: string[]
      /** The Build step open in the pane. */
      step: string
      /** Checklist items switched against their default, by tag. */
      checked: Record<string, boolean>
      /** What Fix checks: This build, or a feature name. */
      fixScope: string
      /** Tags the last prompt carried, waiting for the agent's report. */
      expected: Tagged[]
      /** What the last report left out or skipped. */
      skipped: Skipped[]
      /** Ready for engineers: off is the design phase, on is the hand-off. */
      handoff: boolean
      /** The two lists the project's rules file gives each phase. */
      phaseRules: { design: string[]; handoff: string[]; source: string }
      /** The last round, and every round so far, for the tracking card and the savings line. */
      rounds: Round[]
      idea: Idea
      /** What the last hand-off said still needs an engineer. */
      needsEngineer: string[]
      /** Quiet session housekeeping flags. */
      flags: string[]
      /** Each mode's last scores: the share of its tags done, and the share from the project's library. */
      followed: Record<Mode, { checklist: number | null; system: number | null }>
      /** This project's own design system, in a few words, from its rules file or components.json. */
      library: string
      /** The Build steps the agent reported fully done, in step order. */
      stepsDone: string[]
      /** Which details are open in the pane, for this session only. */
      opened: Record<string, boolean>
    }
  }
}
