# The canon, standalone

The composition and perception rules a page is checked against. They carry
no colors and no fonts: the host project's tokens supply those. This is the
page-design subset of the designer guardrails; read that canon in full
when it is installed (the guardrails skill's `GUARDRAILS-CORE.md`).

## How people read a page

Readers scan in an F-pattern: across the top, down the left edge, across
again lower down. They read about 20 to 28 percent of the words, and they
decide in the first fold whether the page deserves more. Layout laws follow
from that, not suggestions.

- **Down, never across.** Serial content stacks: title above body, step above
  the next step. Never title left and body right; never a thought that jumps
  a column gutter.
- **Columns hold parallel content only.** If the columns must be read in
  order, they should not be columns.
- **Front-load.** The message-carrying words of every heading, deck, line and
  link go first: "Ship design through staging", not "A proposal for how we
  might ship design".
- **The first fold carries the decision.** The problem, the call, the payoff,
  and the facts that make it true. Everything after it is support.

## Size and shape (S/M/L)

A fold must not be a row of same-sized boxes. Compose at least two of three
size classes on a 12-column grid:

- **L**, one dominant block, 8 to 12 columns: the call, the exhibit, the list.
- **M**, supporting blocks, 4 to 6 columns: options, a sidebar, a statement.
- **S**, accents, 3 to 4 columns: numbers, source cards, owners.

Uniform grids of three or four are allowed only as the S tier inside a fold
that also has an L or an M. One dominant shape, a few supporting shapes,
whitespace binding them, at least a third of the fold empty.

## Gestalt, operationalized

- **Proximity.** Related gaps are always smaller than unrelated gaps; a label
  sits closer to its value than to anything else.
- **Similarity.** Same role, same look. Never restyle one card in a row.
- **Common region.** One container, one idea. Never two ideas in a card,
  never one idea across two.
- **Continuity.** Blocks ride the grid lines; off-grid reads as a mistake.
- **Figure and ground.** One focal block per fold. Two competing figures mean
  neither is focal; demote one.
- **Prägnanz.** The simplest form that carries the message: clean grid
  divisions, one shape language per fold.

## Emphasis

- **One accent per fold** (Von Restorff). The recommended option, the call
  card, the after shot. A second accent cancels the first.
- **One primary action per fold,** at most one secondary, any number of
  text links. A page that asks for a decision states it once, in the first
  fold, and nowhere else.
- **Strongest items first and last** in any list (serial position).

## Words

- **Budgets** (visible copy; nav, footer, eyebrows and micro-labels
  excluded): headline 8 words, deck 25, card 20, whole fold 80. Over budget
  means cut or split the fold, never shrink type or spacing.
- **At most five items per visible group.** Longer lists get grouped or cut.
- **No ordinal numbers** on cards, kickers or rails. Numbered steps in a real
  sequence are content and allowed.
- **Exhibits over prose.** A claim becomes a number, a card, a row or a chart
  with a takeaway title. A paragraph is the last resort and is one idea long.
- **Quotes** at most one per fold, verbatim, attributed.

## Type and figures

- **Three sizes, one job each:** display for the headline and statements,
  section for fold titles and card titles, body for everything else. Mono
  for figures, IDs, labels and code, in the host's own mono.
- **Measure.** Running text at most 65 characters wide; a deck at most 36.
- **Numbers** in tabular figures, with a 3-word label beneath, never a
  sentence.

## Exhibits

- Every chart and table has a takeaway title that states what it shows
  ("Commits apart: 167 vs 37"), never a label ("Figure 1").
- A table has at most six columns, the name first, the status or priority
  last, cells of at most two lines.
- A screenshot carries its marks as red numbers; the list beside it uses the
  same numbers and nothing else on the page is numbered.
- Before and after sit side by side, the after as the accent.

## The two-pass check

**Machine pass.** For every fold: words, headline words, deck words, largest
card, items per group, actions, ordinals. Any OVER blocks the publish.

**Judgment pass.** Read the page as the reader would, in five seconds. Is the
decision in fold one? Does every heading start with the message? One focal
block, one accent, one action per fold? Two text blocks touching? Serial
content split across columns? Anything that must be read in order? Could the
fold lose a third of its words and lose nothing?

Findings cite the rule they break. A finding without a rule is a suggestion
and goes in a separate list. Fix the class of error (the template, the copy
source), not the instance.
