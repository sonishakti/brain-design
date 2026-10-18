# Keep cards on the page background

Date: 2026-10-07
Status: active
Rules: R143

## Quote

"I'm not feeling the card color, the gray card fill, compared to the other ones. This one looks a bit gray and faded. Even for the Test agent panel; we lost that nice contrast by adding the gray fill. Can you look into this and revert for now?"

## Why

Cards, table frames, KPI cells and the test panel had taken the host's surface fill (dark: #121212 on a #0a0a0a page) in the round that moved the prototype into the live design language. On the page's own plane the lighter fill reads as faded and the halftone stage loses its contrast. The surface fill stays on overlays (the settings sheet, popovers, dialogs) and badges.
