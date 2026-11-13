---
name: ss-design-video-thumbnail
description: Makes the cover image (thumbnail, poster) and sets the opening line for any demo, release, walkthrough or hand-off video in one standard template, for any product or brand. The release name large on the left, the item range in the accent colour, up to three lines on what changed, and a tilted stack of two or three real product screenshots running off the right edge. Use this skill every time Claude records, re-records or publishes a video, and whenever the user says thumbnail, cover, poster, video card or "make it look nice in Slack". Never design a one-off cover.
---

# Video thumbnail

One cover for every video, in every project. The reader sees the release and what is in it before pressing play. The template is brand-free: colours, fonts and words come in through the URL or a preset file, so each organisation keeps its brand in its own brain.

## Quick start

1. **Screenshots.** Copy `assets/shots.example.json` beside the video, point `base` at a preview link that opens on mock data with no sign-in, and list two or three shots, the front one first. Run `node <skill>/assets/capture.mjs shots.json`. It writes `shots/<name>.png` at 2x.
2. **Preset.** Use the organisation's preset (its brain says where), or copy `assets/preset.example.json` and set the brand's dark ground, text, secondary text, line and one accent.
3. **Render.**
   ```bash
   node <skill>/assets/render.mjs cover.jpg "release=v2&items=14–53&list=First change|Second change|Third change&date=12 Nov 2026&shots=shots/dialog.png,shots/menu.png,shots/overview.png" --preset brand.json
   ```
   `.jpg` for a video poster, `.png` for Slack or a deck. Output is 1920 by 1080.
4. **Use it.** Set it as the video's `poster`, attach it where the video is shared, and send the image.

## The opening line

The cover and the first spoken line say the same thing, because the teams watching have no context. Every video, its script and the note that shares it open with:

> Here are the design updates for <sprint, version or release name>, we're taking a look at <N> items. Here's the first one: <feature name>.

N counts the items in the video; the feature is the first item's name. Never open with "Here's what changed". Start the script from `assets/script.example.md`.

## The fields

| Key | Holds | Rule |
|---|---|---|
| `release` | The release or version: `V3`, `v2.4`, `Q4` | Short. Longer names shrink to fit the column |
| `items` | The item range: `14–53` becomes "Items 14–53" | En dash. Any text that starts with a letter is kept as written |
| `list` | What changed, separated by `\|` | Three lines at most, each under 32 characters, named as the user's job or the feature, never a round number |
| `eyebrow` | The product name, small, above the release | Optional |
| `date`, `where` | The foot: the date, and the branch or link it was recorded on | Optional |
| `shots` | Screenshot paths, comma separated, front first | Two or three. The front one shows the release's main change |
| `ground`, `ink`, `muted`, `line`, `accent` | The colours, hex | From the brand. `accent` marks the item range only |
| `font`, `mono` | Google Fonts families | Defaults Inter and JetBrains Mono; `fonts=local` skips loading them |

## Rules

- **One template.** Never restyle or fork the cover inside a project. A change it needs goes into this skill's `assets/`, then is used everywhere.
- **Real product, clean.** Shots come from the product itself, captured fresh: no video frames, no captions, no cursor, no sign-in page, no browser chrome. The front shot is the change the release is about.
- **Words in a glance.** The release, the range and three short lines. No sentence, no logo soup, no number leading a line.
- **No decoration.** No gradient, glow or pattern behind the stack; the screenshots carry the colour.
- **Dark ground by default**, so the stack lifts off it. A brand with no dark ground uses its darkest neutral.

## Done when

- The release and the range read at thumbnail size (320 px wide).
- No line wraps to a second line, and nothing in the left column runs under the stack.
- Each card shows the part of the screen that matters, not an empty corner.
- The cover is set as the poster wherever the video is shown.
- The video's first spoken line is the opening above, with the release, the count and the first feature filled in.

## Files

- `assets/thumbnail.html`: the template.
- `assets/render.mjs`: renders it to PNG or JPEG.
- `assets/capture.mjs` and `assets/shots.example.json`: product screenshots from a list of shots (pages, clicks, keys, the element or region to keep).
- `assets/preset.example.json`: a brand preset to copy.
- `assets/script.example.md`: the video script, opening line first.
- `assets/browser.mjs`: finds Playwright (the project's, or `npm i -D playwright-core && npx playwright install chromium`).
