---
name: ss-design-explorations-viewer
description: Presents design explorations (variants, directions, options, concepts, redesign rounds, before and after) in one standard viewer instead of a custom gallery page. One design fitted to the window, up and down for concepts, left and right for screens, Compare old against new, all concepts at once, stars, notes and Copy picks. Use this skill every time Claude is about to show two or more design variations of anything, in any project, as an artifact, a local HTML page or a prototype route, and whenever the user says explorations, directions, variants, options, concepts, alternatives, "show me N versions", gallery, side by side, old vs new or compare. Never write a new gallery, carousel, grid page or set of viewing rules for explorations.
---

# Explorations viewer

One viewer for every round of design explorations, in every project. The
designer learns it once. An agent copies two files and writes one data file.
Free to use and change, MIT licence, no dependencies.

## Quick start

1. Copy `assets/viewer.css`, `assets/viewer.js` and `assets/index.html` into the
   folder that holds the explorations. Do not edit the two viewer files there.
2. Write `data.js`. It sets `window.EXPLORE` (contract below).
   `assets/data.example.js` is a working sample: copy it and replace everything.
3. Open `index.html` and run the checks under "Done when".
4. Share it: publish `index.html` as an artifact with the other files beside it,
   or serve the folder. Reply with the link and nothing else to learn.

## The contract

```js
window.EXPLORE = {
  title: 'Checkout explorations',   // tab title, first line of Copy picks
  key: 'checkout-r2',               // storage prefix for stars and notes; new key each round
  size: [1440, 900],                // one artboard size for every design
  groups: [{id: 'kept', name: 'Earlier picks'}, {id: 'new', name: 'New'}],  // list order, optional
  concepts: [{id: 'ledger', name: 'Ledger', group: 'new',
              lede: 'One plane ruled by hairlines. No cards.',
              meta: [['After', 'Linear'], ['Nav', 'Sidebar']]}],
  screens: [{id: 'home', name: 'Home page', short: 'Home'}],
  render(concept, screen, dark) { return '<div class="ab">…</div>' },  // HTML at `size`, or {img, alt}
  baseline: {name: 'Current build, 11 Nov',                           // the Old side of Compare, optional
             render(screen, dark) { return {img: `cur/${screen.id}-${dark ? 'dark' : 'light'}.jpg`} }},
  older: [['Round 1', 'https://…']],  // links to earlier rounds, optional
  afterRender(root) {}                // for example, start an icon library; optional
};
```

`render` returns either an HTML string (a live design) or `{img, alt}` (a Figma
export or screenshot). The viewer scales it; never scale it yourself.

## Rules for the data

- **Names:** one or two words. **Lede:** one sentence, 70 characters at most.
  **Meta:** the same two or three rows for every concept, each value under 30 characters.
- **Screens:** one-word short names, nine screens at most.
- **Like with like:** every concept shows the same content in the same state, so
  only the design differs.
- **Boards:** one root element at exactly `size`, with its own font, and all of
  its CSS scoped under that root. No class may start with `x-`. Honour `dark`.
- **Baseline:** the current build at `size`, at 2x, same screen and state, light
  and dark. Put the capture date in `baseline.name`.
- **Earlier picks first:** concepts carried from earlier rounds go in the first
  group. Whole earlier rounds go in `older`.

## What the designer gets

| Control | Key | Does |
|---|---|---|
| Up, down | `↑` `↓` | Previous or next concept (the list runs top to bottom) |
| Left, right, tabs | `←` `→` `1`-`9` | Previous or next screen |
| Concept menu | | Jump to any concept |
| Compare | `C` | Old and new side by side; the Old menu sits on the old board |
| All | `G` | Every concept for this screen at once; click one to open it |
| Zoom | `Z` | Fit or 100% |
| Theme | `T` | Light or dark, for the design and the surround |
| Star | `S` | Mark a pick; "Starred only" filters the list |
| Note | `N` | One note per concept, kept in the browser |
| Copy picks | | Stars and notes as text, to paste back to the agent |
| Details | `I` | Show or hide the right panel |

Links: `#<concept>`, `?screen=`, `?theme=dark`, `?cmp=1`, `?old=<concept|base>`,
`?all=1`, `?panel=0`, `?only=1`, and `?grid=1` (every screen of one concept, for checking).

## Fixed, in every project

- One design at a time, fitted to the window. The page never scrolls.
- Controls never move: the bar is built once and a click only changes a state.
- The stage holds visuals only. Every word sits in the right panel.
- The chrome is neutral: ghost controls, no fills, no brand colour, system
  font. Colour on screen comes from the designs.

A change the viewer needs is made here, in `assets/`, then copied out again.
Never restyle or fork it inside a project.

## When picks come back

Text that starts with "<title>, my picks" is the designer's answer. Starred
concepts go forward; notes are change requests. In the next round the starred
ones move to the first group and the `key` changes.

## Done when

- No console errors, at 1440 by 900 and at 375 by 812.
- `document.documentElement.scrollHeight === innerHeight` at both sizes.
- Every concept renders every screen in light and dark (`?grid=1`, `?all=1`).
- Compare shows the baseline for every screen.
- The reply gives the link, and the arrows in one line. No tour.
