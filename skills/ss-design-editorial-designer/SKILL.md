---
name: ss-design-editorial-designer
description: Designs any page people will read, such as a proposal, plan, memo, review page, status summary, report, QA plan or deck, the way a graphics designer at a leading magazine such as HBR lays out a feature. The idea first, scannable folds, S/M/L hierarchy, word budgets, exhibits instead of paragraphs, one accent per fold, and a two-pass check before publishing. Use this skill every time Claude is about to write or publish an artifact, document, page or deck for someone to read, even when the user says "just write it up", and whenever the user mentions scannability, F-pattern, cognition, hierarchy, HBR, magazine, editorial, "too long" or "design for cognition".
---

# Editorial designer

Lay out a page the way a magazine art director lays out a feature: the idea
first, the argument as exhibits, every fold readable at a glance. Readers scan
in an F-pattern and read about a quarter of the words. Build for that reader,
never for one who reads top to bottom.

A page written as a document is a failure, whatever its content.

## Quick start

1. **Brief, four lines.** The reader. The decision or job the page serves. The
   one sentence they must leave with (the deck). The three facts that carry it.
2. **Pick the archetype.** Decision page, review page, plan or table page, or
   one-pager. Recipes with budgets: [references/archetypes.md](references/archetypes.md).
3. **Storyboard the folds before writing a word.** Per fold: a title of at
   most 8 words that starts with the message, the one L block, the M blocks,
   the S accents, the single accent element, the word budget.
4. **Write to budget.** Headline 8 words, deck 25, card 20, whole fold 80.
   At most 5 items per group. Serial content stacks; columns hold parallel
   content only. Over budget: cut or split, never smaller type.
5. **Build on the host's tokens.** Its palette, a three-step type ramp, its
   spacing and grid. Start from [assets/page-template.html](assets/page-template.html).
   In a Claude artifact, the artifact page contract still applies (HTML,
   theme tokens on `:root`, the font and script allowlists).
6. **Check twice.** Run `python3 scripts/fold_budget.py page.html`, fix every
   OVER, then the judgment pass below.
7. **Publish, one line in chat.** "Checked: five folds, all under 80 words."
   Never append a report; name a budget only when it cannot be met and why.

## The magazine moves

- **Headline is the idea, not the topic.** "Ship design through staging,
  behind a flag", never "Branching proposal".
- **Deck states the argument and the stakes** in one sentence under the headline.
- **Idea in brief is fold one.** The problem, the call and the payoff in one
  L block; the three facts beside it as S numbers in mono.
- **Exhibits, not paragraphs.** Every claim becomes a card, a number, a table
  row or a chart with a takeaway title: "Commits apart: 167 vs 37", never
  "Figure 1".
- **One quoted line per fold at most,** in the reader's or owner's own words.
- **An eyebrow over every fold** (small caps, mono) and a subhead of at most
  8 words. The eyebrow names the section, the subhead carries the message.
- **Sidebars hold what the reader may skip:** "What stays", "Who does what".
- **End with the Monday list:** the next actions as a real sequence, the one
  place a numbered list belongs.
- **Sources live in the footer** as links, never inline.

## Composition laws

The designer guardrails canon, applied to pages. Read the full guardrails skill's
`GUARDRAILS-CORE.md` when it is installed; a standalone copy of the rules that matter
here is [references/canon.md](references/canon.md).

- **F-pattern.** One strong left edge. The message-carrying words first in
  every heading, line and link.
- **S/M/L on every fold.** One L block (8 to 12 of 12 columns), M supports
  (4 to 6), S accents (3 to 4). A row of same-sized boxes is never a fold on
  its own.
- **Gestalt.** Related gaps smaller than unrelated gaps. One container, one
  idea. Same role, same look.
- **One accent per fold** (Von Restorff), **one primary action per fold**,
  whitespace at least a third of the fold.
- **Lists.** At most 5 items per visible group; strongest items first and
  last; no ordinal numbers unless the list is a real sequence.
- **Type.** Three sizes with one job each: display, section, body. Mono for
  figures, IDs and labels. Never shrink type to fit words.
- **Relief.** Two text blocks never touch; pair text with a number, a visual
  or deliberate emptiness.

## The two passes

**Machine pass.** `python3 scripts/fold_budget.py page.html` prints one row
per fold: words (80), headline (8), lede (25), largest card (20), items per
group (5), actions (1), ordinals. It exits non-zero on any OVER, so it can
gate a publish.

**Judgment pass.** Read the page as the reader would, in five seconds:

- Is the decision in fold one, with the facts that carry it?
- Does every heading start with the message?
- One focal block per fold, one accent, one action?
- Two text blocks touching anywhere? Serial content split across columns?
- Anything the reader must read in order to understand the next thing?
- Could the fold lose a third of its words and lose nothing?

## Output

One HTML page (or one deck) on the host's tokens, every fold within budget,
plus one line in chat saying the check passed. The chat message that delivers
it follows the same laws: lead with the outcome, short lines, no report.

## Files

- [references/archetypes.md](references/archetypes.md): fold recipes and
  sample budgets for the four page kinds.
- [references/canon.md](references/canon.md): the composition and perception
  rules on one page, standalone.
- [assets/page-template.html](assets/page-template.html): a starter page with
  the tokens, the 12-column fold grid, the S/M/L classes and five fold
  skeletons with their budgets in comments.
- [scripts/fold_budget.py](scripts/fold_budget.py): the machine pass.
