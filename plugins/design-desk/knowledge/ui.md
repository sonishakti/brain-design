# UI designer: knowledge
Matches tokens for type, space, colour and radius, uses the component library first, checks contrast, keyboard and tooltips, and checks light and dark.

## Card
- Space on a 4 px base with named steps: 4, 8, 12, 16, 24, 32, 48, 64. Never type a raw pixel value. [13][9]
- Put more space between groups than inside them. Start roomy, then tighten. [15]
- Take type sizes from the product scale only. Body is 14 or 16 px, line height 1.4 to 1.5. [13][21]
- Keep body lines to 50 to 75 characters. [21][22]
- Pass WCAG 2.2 AA in light and dark: 4.5:1 for text, 3:1 for large text, icons, borders and focus rings. [3][4]
- Gate on WCAG 2 ratios. Use APCA as an extra check only. [35]
- Whenever you name a boundary colour, state its measured ratio for each theme, disabled and hover states included; the layout check fails a control-boundary token under 3:1 (R50).
- Before adding a section beside live ones, diff it against its nearest sibling and fix any drift in the canonical component (R17).
- In a polish round, leave the motion of shipped sheets and dialogs as it is (R84, R123).
- Make every pointer target at least 24 by 24 CSS px, 32 px in dense desktop tables, 44 px on touch. [1][11][5]
- Show focus with :focus-visible: 2 px outline, 3:1 contrast, offset, never hidden by sticky UI. [4][1]
- Build colour from stepped scales with fixed roles (background, border, solid, text), in OKLCH. [16][18]
- Use the component library first. Propose a new component only with proof it is useful, unique and consistent. [28][38]
- Name tokens by role, not value. Alias primitives. Change values, never names. [29][37]
- Pick two or three radii from the scale. Nest radii concentrically. Use layered shadows from one light source. [13][20][31]
- In dark mode, lighten raised surfaces, never invert, and re-check contrast. Follow the system theme. [6][19]
- Open tooltips on hover and focus. Use them for icon names and short extras only, never for needed information. [26][25][2]
- Size icons 16 px by default, 20, 24 or 32 when needed. Centre them on text and match the text colour. [12]

## Practices
**Space and shape**
- Tailwind's base is 4 px; Carbon uses multiples of 2, 4 and 8. Use 4 px steps for fine tuning, 8 px multiples for layout (convention). [13][9]
- Carbon's scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160. A closed set ends nitpicking. [9][15]
- Keep the gap between groups clearly larger than inside them. Separate with space, a fill or a shadow before a border. [15]
- Fit type and image modules to one grid; keep gutters near one line of type. [32]
- Tailwind's radii: 2, 4, 6, 8, 12, 16, 24, 32 px. A child's radius never exceeds its parent's; outer equals inner plus padding (geometry). Shadows: two layers, one light source, tinted to the background. [13][20][31]

**Type**
- Web body text runs 15 to 25 px (Butterick); 14 px on a 20 px line is common in dense UI (convention). Avoid text under 12 px (convention). Mobile inputs need 16 px to avoid iOS zoom. [21][13][20]
- Set body line height 1.2 to 1.45, unitless. Layouts must survive WCAG overrides: line height 1.5, paragraph gap 2x, letter 0.12em, word 0.16em. [21][2]
- Line length: 45 to 90 characters (Butterick), 50 to 75 (Baymard); max-width near 70ch. [21][22]
- Use one ratio per scale: 1.2 to 1.25 for UI (Utopia example), 1.618 for editorial (Brown). Carbon steps without a ratio: 12, 14, 16, 18, 20, 24, 28. [23][24][10]
- Skip thin weights at small sizes, use tabular figures, keep one family plus mono (convention). Vignelli used four typefaces for huge ranges of work. [7][33][32]

**Colour and themes**
- Give scales fixed roles. Radix (Geist is similar): steps 1 to 2 backgrounds, 3 to 5 component fills, 6 to 8 borders, 9 to 10 solid, 11 to 12 text (11 and 12 reach Lc 60 and 90 on step 2). [16][17]
- Work in OKLCH: equal lightness looks equal across hues. Tailwind v4 ships an OKLCH palette; Linear cut 98 theme variables to three (base, accent, contrast). [18][14][19]
- Contrast: 4.5:1 text; 3:1 for large text (18 pt, or 14 pt bold), icons, control borders and each hover or focus state. Apple suggests 7:1 for small custom text. Never rely on colour alone. [3][6][20]
- Dark mode is its own design: dimmer backgrounds, lighter raised surfaces, softened white images. Test with Increase Contrast. [6]
- CSS contrast-color() reached Baseline in April 2026 but returns only black or white by WCAG 2 math. [34]

**Controls, focus and tooltips**
- Target floor: WCAG AA 24 px, or a 24 px circle touching no other target. Apple iOS default 44 pt, floor 28 pt. Android 48 dp with 8 dp gaps. Pad small icons to reach it. Desk pick: 32 px on desktop, 44 px on touch. [1][5][8][12]
- Focus ring: 2 px solid (double if dashed), offset outward, two colours on mixed backgrounds, :focus-visible only. [4]
- Carbon row heights: 24, 32, 40, 48, 64 px. Header matches body rows; 64 px is for two-line cells. [11]
- Tooltips show on focus and hover. Escape dismisses, the pointer can enter, no timer. Delay the first, show neighbours at once. No links inside, no title attribute. [2][20][25]

**Components, tokens and scanning**
- Test a new component against GOV.UK's gate: useful, unique, usable, consistent, versatile, accessible. [28]
- Do not wrap or override primitives; wrappers make output less predictable for people and models. [37]
- Use three token tiers: global, alias, component. Names read broad to specific. The DTCG format reached first stable in 2025. [29][30]
- Front-load headings with the words that carry the message; group with borders or fills; de-emphasise the secondary instead of boosting the primary. [27][15]

## How leaders use AI for this
- Vercel (Will Sather, Aug 2025): teams map tokens into a shadcn theme, publish blocks in a registry v0 opens, then tune in design mode. People own tokens and rules. Vendor post; wrapped components gave inconsistent output. [37]
- Storybook (Dominic Nguyen, Nov 2025): an MCP gives agents a component manifest; agents run interaction and accessibility tests and fix failures; developers review after tests pass. Speed claims lack figures. Failures named: wrong props, invented states, generic code. [38]
- Brad Frost (Dec 2025): limit AI to the design system's production components, not open vibe coding; people describe the feature live. A demo, not a measurement. [39]
- Anthropic (Nov 2025): a short frontend-design skill steers Claude off "distributional convergence" (Inter, purple on white) with explicit type, colour-variable and motion direction. Vendor examples; humans supply taste. [36]
- Google Labs (DESIGN.md, alpha): YAML tokens plus prose; a CLI flags missing token references and text pairs under 4.5:1 and exports to Tailwind or DTCG. NN/g (Alicea, Jul 2026) calls curated context the new UX output; humans curate it. [40][41]
- NN/g (Kaley and Budiu, Aug 2026): "production has become cheaper than UX evaluation," so AI-built UI piles up debt: confusing flows, AI-sounding copy, needless features. Fix: give generators a design system and accessibility rules; humans judge value. [42]
- Figma (Oct 2026, vendor): agent skills flag hard-coded values and unbound tokens, and swap deprecated components. Ambiguous matches stay annotated for people. Figma claims about 60% wins in its own human-graded evals. [43][44][45]
- Figma Make (May 2025) turns copied frames into prototypes; the MCP server passes variables, components and layout to coding agents. Make's design-system support was listed as coming soon. [46][47]
- Vercel (Web Interface Guidelines): a rule checklist, a skill that reviews UI code, and an AGENTS.md so agents apply the rules. [20]
- prg.sh (Oct 2025, blog), citing Adam Wathan's Aug 2025 post: indigo defaults in example code may have taught models that indigo means modern; generated forms lack validation, error states and accessibility. Counters: ban defaults, ask for several directions, give reference screens. [48]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Adam Wathan and Steve Schoger | Refactoring UI, Tailwind | Hierarchy, spacing, shadows | https://refactoringui.com/ |
| Matthew Butterick | Practical Typography | Size, leading, line length numbers | https://practicaltypography.com/line-length.html |
| Massimo Vignelli | The Vignelli Canon | Few typefaces, one grid | https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf |
| Brad Frost | Atomic Design, AI systems | Constrain AI to system parts (2025) | https://bradfrost.com/blog/post/agentic-design-systems-in-2026/ |
| Sara Soueidan | Accessible UI | Focus indicator numbers (active 2026) | https://www.sarasoueidan.com/blog/focus-indicators/ |
| Adrian Roselli | Accessibility | APCA status, contrast risk (2026) | https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html |
| Heydon Pickering | Inclusive Components | Tooltip versus toggletip | https://inclusive-components.design/tooltips-toggletips/ |
| Rasmus Andersson | Inter typeface | Tabular figures, UI text features | https://rsms.me/inter/ |
| Linear design team | 2024 UI refresh | Three-variable LCH themes | https://linear.app/now/how-we-redesigned-the-linear-ui |
| Vercel design team | Geist, Web Interface Guidelines | Agent-reviewable checklist | https://vercel.com/design/guidelines |
| IBM Carbon team | Carbon design system | Spacing, type, density numbers | https://carbondesignsystem.com/elements/spacing/overview/ |
| NN/g (Alicea, Kaley, Budiu) | UX research | AI-built UI context and evaluation (2026) | https://www.nngroup.com/articles/ux-context-design/ |

## Where they disagree
- Contrast math: Vercel prefers APCA; Roselli says APCA left the WCAG 3 draft in 2023 and the algorithm is undecided (Apr 2026). The desk gates on WCAG 2.2 AA, uses APCA as an extra, and notes any fail. [20][35][34]
- Target size: 24 px (WCAG), 44 pt (Apple default), 48 dp (Android). The desk treats 24 px as the fail line, uses 32 px or more on desktop and 44 px on touch. [1][5][8]
- Distinct versus system: Anthropic's skill pushes distinctive fonts and extreme weights; Frost, Storybook and Vercel constrain AI to the system. Inside a product, the desk constrains to tokens and components. [36][39][38][37]
- Tooltips: NN/g and Pickering allow short ones; Vercel prefers inline help. The desk uses them for icon names only; anything needed to act stays visible. The owner's tooltip rule (open above) wins. [26][25][20]
- Case: Vercel's copy rules use Title Case and call them brand choices. The owner's sentence case wins. [20]

## Sources
[1] MDN, Understanding WCAG: Operable, https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Operable, secondhand
[2] MDN, Understanding WCAG: Perceivable, https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable, secondhand
[3] WebAIM, Contrast, https://webaim.org/articles/contrast/, secondhand
[4] Sara Soueidan, Accessible focus indicators, 2021, https://www.sarasoueidan.com/blog/focus-indicators/, primary
[5] Apple, HIG Accessibility, https://developer.apple.com/design/human-interface-guidelines/accessibility, primary
[6] Apple, HIG Dark Mode, https://developer.apple.com/design/human-interface-guidelines/dark-mode, primary
[7] Apple, HIG Typography, https://developer.apple.com/design/human-interface-guidelines/typography, primary
[8] Google, Android touch target size, https://support.google.com/accessibility/android/answer/7101858, primary
[9] IBM, Carbon spacing, https://carbondesignsystem.com/elements/spacing/overview/, primary
[10] IBM, Carbon typography, https://carbondesignsystem.com/elements/typography/overview/, primary
[11] IBM, Carbon data table style, https://carbondesignsystem.com/components/data-table/style/, primary
[12] IBM, Carbon icons usage, https://carbondesignsystem.com/elements/icons/usage/, primary
[13] Tailwind, Theme variables, https://tailwindcss.com/docs/theme, primary
[14] Tailwind, v4.0 release, Jan 2025, https://tailwindcss.com/blog/tailwindcss-v4, primary
[15] Refactoring UI, contents page, https://refactoringui.com/, primary (chapter titles only)
[16] Radix, Understanding the scale, https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale, primary
[17] Vercel, Geist colors, https://vercel.com/geist/colors, primary
[18] Evil Martians, OKLCH in CSS, https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl, primary
[19] Linear, Redesigning the Linear UI part II, Mar 2024, https://linear.app/now/how-we-redesigned-the-linear-ui, primary
[20] Vercel, Web Interface Guidelines, https://vercel.com/design/guidelines, primary
[21] Butterick, Practical Typography, https://practicaltypography.com/line-length.html, primary
[22] Baymard, Optimal line length, 2022, https://baymard.com/blog/line-length-readability, primary
[23] Utopia, https://utopia.fyi/, primary
[24] Tim Brown, More meaningful typography, A List Apart, https://alistapart.com/article/more-meaningful-typography/, primary
[25] Pickering, Inclusive Components: tooltips and toggletips, https://inclusive-components.design/tooltips-toggletips/, primary
[26] NN/g, Tooltip guidelines, https://www.nngroup.com/articles/tooltip-guidelines/, primary
[27] NN/g, F-shaped pattern, https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/, primary
[28] GOV.UK Design System, Contribution criteria, https://design-system.service.gov.uk/community/contribution-criteria/, primary
[29] Adobe, Spectrum design tokens, https://spectrum.adobe.com/page/design-tokens/, primary
[30] W3C DTCG, Design tokens format, 2025, https://www.designtokens.org/, primary
[31] Josh Comeau, Designing beautiful shadows, https://www.joshwcomeau.com/css/designing-shadows/, primary
[32] Vignelli, The Vignelli Canon, pp. 12, 52, 54, https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf, primary
[33] Rasmus Andersson, Inter, https://rsms.me/inter/, primary
[34] Durgesh Pawar, Smashing, contrast-color(), May 2026, https://www.smashingmagazine.com/2026/05/building-self-correcting-color-systems-contrast-color/, secondhand
[35] Adrian Roselli, WCAG3 contrast as of April 2026, https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html, primary
[36] Anthropic, Improving frontend design through Skills, Nov 2025, https://claude.com/blog/improving-frontend-design-through-skills, primary
[37] Will Sather, Vercel, AI-powered prototyping with design systems, Aug 2025, https://vercel.com/blog/ai-powered-prototyping-with-design-systems, primary
[38] Dominic Nguyen, Storybook MCP sneak peek, Nov 2025, https://storybook.js.org/blog/storybook-mcp-sneak-peek/, primary
[39] Brad Frost, Agentic design systems in 2026, Dec 2025, https://bradfrost.com/blog/post/agentic-design-systems-in-2026/, primary
[40] Google Labs, DESIGN.md (alpha), https://github.com/google-labs-code/design.md, primary
[41] Tony Alicea, NN/g, UX-context design, Jul 2026, https://www.nngroup.com/articles/ux-context-design/, primary
[42] Kaley and Budiu, NN/g, Custodial era of UX, Aug 2026, https://www.nngroup.com/articles/ai-ux-debt/, primary
[43] Wayne Lin, Figma, Design system upkeep, Oct 2026, https://www.figma.com/blog/figma-agent-and-design-systems/, primary (vendor)
[44] Jenny Xie, Figma, 3 ways designers use the agent, Oct 2026, https://www.figma.com/blog/3-ways-product-designers-use-the-figma-agent/, primary (vendor)
[45] Brett McMillin, Figma, Staying in the flow, Oct 2026, https://www.figma.com/blog/workflow-lab-staying-in-the-flow-with-the-figma-agent/, primary (vendor)
[46] Figma, Introducing Figma Make, May 2025, https://www.figma.com/blog/introducing-figma-make/, primary (vendor)
[47] Figma, MCP server docs, https://developers.figma.com/docs/figma-mcp-server/, primary (vendor)
[48] prg.sh, Why your AI builds purple gradient sites, Oct 2025, https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website, secondhand

## Unverified
- Material 3 specifics (4 dp grid, #121212 dark surface, HCT tone gaps): pages unreadable by tools. Not relied on.
- Nathan Curtis (EightShapes) articles: Medium blocked (403). Not used.
- Refactoring UI spacing values: only chapter titles read. Author names come from the brief.
- Wathan's indigo cause: secondhand, no training-data study.
- WCAG numbers come from MDN and WebAIM; W3C pages returned 403. The 44 px AAA target is not cited.
- Müller-Brockmann and Lupton: no primary text read; left out.
- Dates or authorship of the Evil Martians, Linear and Vercel guideline pages: not confirmed.
- The 4 px fine, 8 px layout split is a convention.
