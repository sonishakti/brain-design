# Illustrator: knowledge
Draws art for empty, first-run and error states and one hero per flow in the product's style, checks light and dark, writes alt text.

## Card
- Decide first whether art is needed. Skip it when an icon, copy or a pattern does the job. [1]
- Draw one idea per piece. Art supports the copy and never replaces it. [1][8]
- Keep empty and first-run art warm. Keep error art calm and plain, with no jokes. [6][11]
- Pick the frame by role: hero 288 px, empty or error 144 px, banner 72 px, small part 36 px (convention). [2]
- Use large art only when the empty state is the whole page. Use small art when several empties share a page. [5]
- Write the style sheet before drawing: one stroke weight, even corner radii (2, 4, 6 or 8 px) from the UI scale, one projection. [3][4]
- Use at most 4 colours, all from tokens: one neutral base, one accent. Status colours keep their meaning. [4][9]
- Put no text inside the art. Put words in HTML so they translate and read aloud. [4]
- Avoid people. If a figure is needed, keep the face simple and the figure in the background, with no stretched limbs. [5][3][25]
- Build with currentColor or tokens so one SVG serves light and dark. Check both surfaces. [4][16]
- Match the art theme to its surface. Never put light-theme art on a dark surface. [7]
- Give decorative art alt="". Give informative art a short phrase of meaning, without "image of". [12][13][14]
- If the text beside the art already says it, the art is decorative. [12]
- Keep each SVG small: no embedded raster, text outlined or removed, paths simplified, metadata stripped. [17]
- Use AI only for references and drafts. A person finishes the vector, logs tool and prompt, checks the licence, labels realistic output. [28][35][37][38]

## Practices
**Meaning before drawing**
- Test the need: art must serve the user's goal, because extra art adds cognitive load. [1]
- Draw one idea per piece so the point lands in a glance, with no words needed. Jullien's drawings work without text. [1][8][20]
- Let the idea choose the style, as a designer picks a typeface. Niemann keeps widening his range. [19]
- Strip lines and palette until nothing more can go, then add colour last. Favre: "I use colours as the last brick when constructing a piece." [21]
- Symbolize and summarize: draw the core of the situation, not the scene. Bass did this for film posters. [22]
- Blur or shrink the art to check it still reads. Rand tested identities this way. [23]

**Style sheet**
- Write the sheet first: stroke, radius, palette, projection, detail, people. Tokens let several artists match. [3][4]
- Hold one stroke weight (ServiceTitan 2 pt; Verdigris 2 px, with 1 px detail lines) and even radii of 2, 4, 6 or 8 px. Both are conventions; reuse the UI radius scale. [3][4]
- Cap colour at 4 per piece (Verdigris), or one primary plus one accent (ServiceTitan). Polaris used 2 to 3 plus neutrals. [4][3][8]
- Stay flat. Build depth with overlap, 50 percent layers and light shadow. Never mix isometric and flat in one piece. [3][4]
- Keep one illustration style across the product. [9]
- Reuse a library piece before drawing a new one. Build from small parts. [2][5]
- Treat faces as a dial: low detail eases identification, while stretched flat people read as generic. [24][25]

**States and heroes**
- Empty states need a message; art is optional. Say what goes here and how to fill it. Keep lines under 66 characters. [5][10]
- Skip the art when the empty state sits inside another component, or when many empties share a page. [5]
- First run: playful art is fine because it welcomes the user. [6]
- Error: the graphic reinforces that something went wrong. Offer only paths that resolve it. [6]
- Avoid humour in routine errors, because it goes stale. Allow whimsy only in a total outage, with an apology. [11]
- Hero: draw custom art for big launches or complex new features only. Otherwise reuse brand assets. Change copy and art together. [1][5]

**Size, theme, SVG**
- Frame ladder (GitLab): 288, 144, 72, 36 px. Carbon pictograms start at 48 px. [2][7]
- Carbon puts dark-theme expressive art on backgrounds in the 80 to 100 range and light-theme art on 20 and below. Never mismatch. [7]
- In an SVG loaded with img, a prefers-color-scheme rule inside the file recolours it. MDN says embed the file; inline SVG does not get this. [16]
- On a coloured surface, never use white as the art's background fill. Keep foreground fills solid. [5]
- Use vector for simple shapes and raster for complex scenes, because SVG grows large. Outline or drop text, prefer shape elements, simplify paths, remove embedded raster (one file fell from over 1 MB to under 100 KB), keep one decimal, fit the artboard, set a viewBox. [18][17]

**Access and rights**
- Decoration gets an empty alt, never a missing one, or some readers announce the file name. [12][14]
- Informative art gets a short phrase or sentence with the meaning. Do not repeat adjacent text. Replace text in an image with real text. [13][14]
- Graphic parts needed to understand the content need 3:1 contrast against their neighbours. Pure decoration is out of scope. [15]
- Read each library licence. unDraw bars AI training and redistribution; Humaaans is CC0. [26][27]

## How leaders use AI for this
- Observed, Oct 2025 to Jan 2026: a CHI EA '26 study of 378 professional visual artists found 85 percent never use generative AI. Users run Firefly or generative fill. Most keep core creation human; some record their process to prove authorship. [28]
- Failure modes in the same study: built-in generative features must be switched off, clients push adoption, and artists face false accusations of using AI. [28]
- Claim, Oct 2025: Adobe says 86 percent of 16,000 mostly semi-professional creators use generative AI, and 69 percent fear unpermitted training. [29]
- Observed, 2024: Christy Tucker sets one Midjourney reference image, adds --sref to each prompt and repeats the style words. She still fixes stray shapes, shadows, saturation and people counts. Consistency was uneven. [34]
- Observed, 2023, updated 2026: Endertech found Illustrator's text-to-vector paths messy, like image trace, and unfit for production without hand work. [35]
- Claim, Mar 2026: Superside says brand teams train a custom model on 10 to 15 approved images, with humans setting style, reviewing every batch and auditing. Its savings figures are unverified. [36]
- Observed, early 2024: a Society of Authors survey found 26 percent of illustrators lost work to AI and 12 percent use it. About 95 percent of creators want consent and pay for training use. [30]
- Observed, Aug 2024: Procreate pledged no generative AI in its drawing app, citing lost human craft and unpermitted use of others' work. [31]
- Observed, 2023 and 2024: ITSme illustration agencies added an anti-AI clause to client contracts. James Hughes reports clients banning AI tools in contracts. [33][32]
- Law, 29 Jan 2025: the US Copyright Office says prompts alone give too little control for authorship. Human-made parts, selection and edits can be protected. Desk takeaway: a person finishes every AI draft. [37]
- Law, from 2 Aug 2026: EU rules ask for a plain "AI-generated" label on images that could pass as real; clearly non-realistic art is generally outside. [38]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Christoph Niemann | Illustrator, NYT Abstract City | Picks style per idea; one image that reads at once | https://eyemagazine.com/feature/article/storytelling-giant |
| Saul Bass | Film posters, title sequences | Symbolize and summarize the core | https://en.wikipedia.org/wiki/Saul_Bass |
| Paul Rand | Logos, Thoughts on Design | Simplicity as discipline; blur test | https://en.wikipedia.org/wiki/Paul_Rand |
| Scott McCloud | Understanding Comics | Simple faces invite identification | https://www.scottmccloud.com/2-print/1-uc/index.html |
| Malika Favre | Bold minimal illustration | Cut lines and palette; colour last | https://ccmagazine.es/en/interview-with-the-illustrator-malika-favre/ |
| Jean Jullien | Wordless one-line drawings | Idea works with no text | https://eyeondesign.aiga.org/how-illustrator-jean-jullien-fights-creative-fatigue-makes-the-most-of-his-limited-skills/ |
| Pablo Stanley | Humaaans, Blush | Modular parts keep sets consistent | https://www.humaaans.com/ |
| Katerina Limpitsouni | unDraw | Clear licence, AI training ban (2026) | https://undraw.co/license |
| Kate Kaplan | NN/g empty states, 2021 | Status, learning cues, direct actions | https://www.nngroup.com/articles/empty-state-interface-design/ |
| Tim Neusesser, Evan Sunwall | NN/g error messages, 2023 | Tone and humour limits for errors | https://www.nngroup.com/articles/error-message-guidelines/ |
| James Hughes | Illustration agent, Folio Art (2024) | What clients accept or reject on AI | https://www.creativeboom.com/features/will-ai-replace-illustrators/ |
| James Cuda | Procreate CEO, no-AI pledge (2024) | Why working illustrators distrust AI tools | https://80.lv/articles/procreate-s-ceo-promises-it-won-t-introduce-generative-ai |
| GitLab Pajamas team | Size ladder, reuse | Sizes by role | https://design.gitlab.com/product-foundations/illustration |
| Atlassian Design team | Illustration purposes | Skip art unless it helps | https://atlassian.design/foundations/illustrations |

## Where they disagree
- Quiet versus playful. Atlassian warns art adds load; Primer wants playful first-run art. The desk keeps art quiet, warm only for first run and empty. The owner's rule against unasked additions wins: add no art where none was asked for. [1][6]
- Humour in errors. Primer and NN/g say stay calm; the Fail Whale shows whimsy can be loved in an outage. The desk allows it only for a total outage. [6][11]
- People. Lightning and ServiceTitan keep figures minimal or out; McCloud says simple figures aid identification. The desk uses no people by default. [5][3][24]
- Isometric versus flat. Verdigris makes isometric the hero default; ServiceTitan bans skew. The desk follows the product's existing projection and never mixes. [4][3]
- Custom versus library. Atlassian reuses brand assets and draws custom only for big launches. The desk takes that side. [1]
- AI. Procreate and most surveyed artists refuse; Adobe and Superside promote it. The desk allows references and drafts only, with a person finishing, and the owner decides. [28][31][36]

## Sources
[1] Illustrations, Atlassian Design, n.d., https://atlassian.design/foundations/illustrations, primary
[2] Illustration, GitLab Pajamas, n.d., https://design.gitlab.com/product-foundations/illustration, primary
[3] Illustration foundations, ServiceTitan Anvil, n.d., https://anvil.servicetitan.com/docs/kits/illustrations/foundations, primary
[4] Illustration guidelines, Verdigris design system, n.d., https://design.verdigris.co/categories/illustration/guidelines, primary
[5] Empty state guidelines, Salesforce Lightning v1, n.d., http://v1.lightningdesignsystem.com/guidelines/empty-state/, primary
[6] Empty states, GitHub Primer, n.d., https://primer.style/design/ui-patterns/empty-states, primary
[7] Pictograms usage, IBM Carbon, n.d., https://carbondesignsystem.com/elements/pictograms/usage/, primary
[8] Illustrations, Shopify Polaris, n.d., https://polaris.shopify.com/design/illustrations, secondhand
[9] Visual design, Shopify, n.d., https://shopify.dev/docs/apps/design/visual-design, primary
[10] Kaplan, Designing empty states, NN/g, 2021, https://www.nngroup.com/articles/empty-state-interface-design/, primary
[11] Neusesser and Sunwall, Error-message guidelines, NN/g, 2023, https://www.nngroup.com/articles/error-message-guidelines/, primary
[12] Decorative images, W3C WAI Images tutorial, n.d., https://w3c.github.io/wai-tutorial-images/tutorials/images/decorative/, primary
[13] Informative images, W3C WAI Images tutorial, n.d., https://w3c.github.io/wai-tutorial-images/tutorials/images/informative/, primary
[14] Alternative text, WebAIM, n.d., https://webaim.org/techniques/alttext/, primary
[15] WCAG 2.2, W3C, 2023, https://w3c.github.io/wcag/guidelines/22/, primary
[16] prefers-color-scheme, MDN, n.d., https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme, primary
[17] Soueidan, SVG tips for designers, n.d., https://www.sarasoueidan.com/blog/svg-tips-for-designers/, primary
[18] Choose the right image format, web.dev, n.d., https://web.dev/articles/choose-the-right-image-format, primary
[19] Heller, Niemann feature, Eye 72, 2009, https://eyemagazine.com/feature/article/storytelling-giant, secondhand
[20] Drumm, Jean Jullien, Eye on Design, 2016, https://eyeondesign.aiga.org/how-illustrator-jean-jullien-fights-creative-fatigue-makes-the-most-of-his-limited-skills/, secondhand
[21] Interview with Malika Favre, CC Magazine, 2020, https://ccmagazine.es/en/interview-with-the-illustrator-malika-favre/, secondhand
[22] Saul Bass, Wikipedia, n.d., https://en.wikipedia.org/wiki/Saul_Bass, secondhand
[23] Paul Rand, Wikipedia, n.d., https://en.wikipedia.org/wiki/Paul_Rand, secondhand
[24] Understanding Comics, Wikipedia, n.d., https://en.wikipedia.org/wiki/Understanding_Comics, secondhand
[25] Corporate Memphis, Wikipedia, n.d., https://en.wikipedia.org/wiki/Corporate_Memphis, secondhand
[26] License, unDraw, 2026, https://undraw.co/license, primary
[27] Humaaans, Pablo Stanley, n.d., https://www.humaaans.com/, primary
[28] Visual artists and generative AI, CHI EA '26, 2026, https://arxiv.org/html/2603.04537v1, primary
[29] Creators' Toolkit Report, Adobe, 2025, https://news.adobe.com/news/2025/10/adobe-max-2025-creators-survey, primary (vendor claim)
[30] Society of Authors survey, 80.lv, 2024, https://80.lv/articles/a-third-of-translators-a-quarter-of-illustrators-have-lost-their-jobs-to-ai, secondhand
[31] Procreate pledge, 80.lv, 2024, https://80.lv/articles/procreate-s-ceo-promises-it-won-t-introduce-generative-ai, secondhand
[32] Hughes, Will AI replace illustrators, Creative Boom, 2024, https://www.creativeboom.com/features/will-ai-replace-illustrators/, primary
[33] ITSme agencies add AI clause, The Bookseller, 2023, https://thebookseller.com/news/itsme-society-illustration-agencies-introduce-protection-against-ai-clause-in-contracts, secondhand
[34] Tucker, Midjourney consistent style, 2024, https://christytuckerlearning.com/ai-images-with-consistent-style-in-midjourney/, primary
[35] Text to vector in Illustrator, Endertech, 2023, https://endertech.com/blog/text-to-vector-graphic-in-adobe-illustrator-first-impressions, primary
[36] On-brand AI needs custom models, Superside, 2026, https://www.superside.com/blog/on-brand-ai-design, primary (vendor claim)
[37] Copyright and AI, Part 2, US Copyright Office, 2025, https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf, primary
[38] New EU guidelines for AI labelling, Smashing Magazine, 2026, https://www.smashingmagazine.com/2026/08/eu-guidelines-ai-labelling/, secondhand

## Unverified
- Polaris colour and shape rules come from a search summary of a page that now redirects. Shopify staff called it outdated.
- SAP Fiori spot sizes and Atlassian spot-art detail: pages did not load. Not used.
- Mailchimp illustration rules, Material Design's empty-state page, Dropbox illustration rules, Design Week's AI report and Niemann's own talk: not found or unread. Dropped.
- Meg Robichaud: role and sources unconfirmed. Dropped. The shared search budget ran out.
- Pablo Stanley's AI platform Lummi: podcast listing only. His AI stance is unconfirmed.
- Bass, Rand and McCloud rest on Wikipedia summaries. No primary text was retrieved.
- Recraft native SVG, and Adobe Firefly licensed training and indemnity: reviews and press only. Untested.
- No source gives an SVG byte budget. The 4-colour cap and stroke values are single-system conventions.
- EU labelling comes from a magazine write-up. Check the legal text.
