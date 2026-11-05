---
version: alpha
name: <Product>
description: >-
  <One paragraph: what the product is, its brand in one line, the themes, the faces.
  Say which theme the values below are and where the other theme's values are.>
colors:
  primary: "#000000"
  primary-foreground: "#ffffff"
  background: "#ffffff"
  surface: "#ffffff"
  foreground: "#000000"
  text-secondary: "#555555"
  border: "#0000001a"
  ring: "#0000ff"
  success: "#008000"
  warning: "#aa5500"
  danger: "#dd0000"
typography:
  body:
    fontFamily: <Sans face>
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: <Sans face>
    fontSize: 16px
    fontWeight: 600
  code:
    fontFamily: <Mono face>
    fontSize: 12px
    fontWeight: 400
rounded:
  control: 6px
  panel: 12px
spacing:
  base: 4px
  inner: 8px
  section-gap: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
---

# <Product> design system

The one spec. It follows the DESIGN.md section order (Overview to Do's and Don'ts), then the expressive layer and the rules for agents. Each section has one owner topic; only that topic edits it, and the ops session keeps the frame.

**Precedence.** The owner's rulings, then this file, then the code. A mismatch between this file and the code is drift: the drift catcher finds it and the judge sorts it into a fix or a spec change.

## Overview

Owner: ops. What the product is, who uses it, and five principles in order of precedence.

### Sources of truth

| What | Where |
| --- | --- |
| Tokens | <file> |
| Primitives | <folder> |
| Product components | <folder> |
| Gates for the owner's rules | <test file> |
| Drift catcher | <folder> |

### Sections and owners

| Section | Owner | Phase |
| --- | --- | --- |
| Colors | <topic> | 3 |
| Typography | <topic> | 2 |
| Layout | <topic> | 1 |
| Elevation & Depth, Shapes | <topic> | with 1 |
| Components | <topic> | across |
| Do's and Don'ts | ops compiles | across |
| Expressive layer | <topics> | 4 |
| Rules for agents and drift | ops | across |

## Colors

Owner: <topic>. Phase 3. The layers (palette, semantic aliases), the theme switch, a table of each semantic token in light and dark with its use, the meaning rules (what green, red and blue may mean), and the contrast pairs with their measured ratios.

## Typography

Owner: <topic>. Phase 2. Faces and what each sets, weights and their jobs, case, and a table of roles with size, line height, weight and use.

## Layout

Owner: <topic>. Phase 1. The grid, the spacing steps and when each applies, page widths, the shell, the reading flow; and the steps in use today, counted.

## Elevation & Depth

Owner: <topic>. How surfaces separate (borders, rings, shadows or none), which surfaces float, focus as its own layer.

## Shapes

Owner: <topic>. The radius roles in a table; never a raw radius.

## Components

Owner: <topic>. A "Need, Use, Not" table, button and badge variants, the accessibility contract. Subsections for icons and other pattern families, each with its owner.

## Do's and Don'ts

Owner: ops compiles from the owner's rulings; owners add their own.

## Expressive layer

Phase 4. Owners: <topics>. Halftones and patterns, illustrations, motion, gradients: what each may do, and where it is a proposal rather than a shipped change.

## Rules for agents and drift

Owner: ops.

**Before UI work.** Read your section here and the owner's live rules; change only the allowed paths; new tokens go in <token layer>.

**Changing this spec.** A phase pick lands in one commit: the decision file, the section here, the token change, and the matching block of the drift config with a rewritten baseline.

### Token architecture

| Tier | Holds | Named like | Read by |
| --- | --- | --- | --- |
| Foundation | Raw scales: hue steps, spacing, type, radii, durations | `blue-700`, `space-4` | The semantic tier only |
| Semantic | Roles by property, with a size hint (`-small`, `-large`) or strength hint (`-subtle`, `-heavy`) only where values differ | `foreground-error-small` | Components |
| Component | States of one component | `button-primary-idle`, `button-primary-hover` | That component |

- One source per tier (DTCG JSON) generates the CSS variables and this file's front matter; generated files are never edited by hand.
- The data-viz and highlight palettes stand apart from the interface palette.
- One SVG-only asset set for icons and illustrations, with one generator and one owner.
- One version line and a dated changelog by type for the whole system; never one versioned package per component.
- Review every token and component on mock data; run visual regression over the same states; map design-file components to code.
- Not in UI code: auth, tenant or telemetry logic.

**The drift catcher.** Seven layers, cheapest first: static lint on every edit and push; a runtime scan per route; screenshot baselines; an LLM judge; an upstream check when engineering pushes; a design-file check when tokens lock; accessibility (contrast, focus rings, target sizes, reduced motion).

| Severity | Rules | On an edit | On a push |
| --- | --- | --- | --- |
| error | The owner's standing rules (raw colour, default palette, shadows, ad-hoc type, named faces) | Reported | Blocked when new |
| warn | Off the provisional scales | Reported | Allowed |
| info | Inventory | Silent | Allowed |

- Agents without hooks run `node <kit>/drift.mjs --changed --ratchet` before a push.
- A value kept on purpose carries `// drift-ok: <reason>` on its line.
- Accepting drift into the baseline needs the owner's word, quoted in the commit.
