---
name: ss-design-video-thumbnail
description: Makes the cover image (thumbnail, poster) for any demo, release, walkthrough or hand-off video in one standard template, for any product or brand. The release name large on the left, the item range in the accent colour, up to three lines on what changed, and a tilted stack of two or three real product screenshots running off the right edge. Use this skill every time Claude records, re-records or publishes a video, and whenever the user says thumbnail, cover, poster, video card or "make it look nice in Slack". Never design a one-off cover.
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
4. **Use it.** Make it the video's first frame and its poster, attach it where the video is shared, and send the image. Slack, QuickTime and a browser with no `poster` show the first frame, not the embedded cover, so hold the cover silent for 1.5 s at the start:
   ```bash
   ffmpeg -loop 1 -t 1.5 -framerate 30 -i cover.jpg -f lavfi -t 1.5 -i anullsrc=r=48000:cl=stereo -i video.mp4 -i cover.jpg \
     -filter_complex "[0:v]scale=1920:1080,format=yuv420p,setsar=1[c];[2:v:0]scale=1920:1080,format=yuv420p,setsar=1[v];[c][1:a][v][2:a:0]concat=n=2:v=1:a=1[outv][outa]" \
     -map "[outv]" -map "[outa]" -map 3:v -c:v:0 libx264 -crf 18 -r 30 -c:a aac -c:v:1 mjpeg -disposition:v:1 attached_pic -movflags +faststart out.mp4
   ```
   (15 Nov 2026) Why: a shared video showed a blank first frame although the cover was embedded.

## The narration

The video itself, its opening line, item cards and narration, follows the `ss-design-feature-video` skill. The cover and the opening say the same thing: the release and the item count.

## The fields

| Key | Holds | Rule |
|---|---|---|
| `release` | The release or version: `V3`, `v2.4`, `Q4` | Short. Longer names shrink to fit the column |
| `items` | The item range: `14–53` becomes "Items 14–53" | En dash. Any text that starts with a letter is kept as written |
| `list` | What changed, separated by `\|` | Three lines at most, each under 32 characters, named as the user's job or the feature, never a round number. When `items` is a run of item numbers (`1–4`), name every item, one line each, in the video's order: the lines are numbered to match (five at most), and each line is the tracker's name word for word: a long one slides the stack right, then the lines shrink together, so nothing runs under the stack |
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

## Files

- `assets/thumbnail.html`: the template.
- `assets/render.mjs`: renders it to PNG or JPEG.
- `assets/capture.mjs` and `assets/shots.example.json`: product screenshots from a list of shots (pages, clicks, keys, the element or region to keep).
- `assets/preset.example.json`: a brand preset to copy.
- `assets/browser.mjs`: finds Playwright (the project's, or `npm i -D playwright-core && npx playwright install chromium`).
