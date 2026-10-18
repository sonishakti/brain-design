# Copy agent: knowledge
Runs the copy lint, rewrites every string so it says what the user gets, writes empty states, keeps sentence case and verbs first, and cuts filler.

## Card
- Lead every heading, label and link with the words that carry the message. [15]
- Use under half the words print needs. Keep sentences 15 to 20 words; split any over 25. [12][14][6]
- Use sentence case for headings, buttons and labels. [2][6]
- Start buttons with a verb that names the outcome, 2 to 4 words: `Delete project`, never `OK`. [16][23]
- Write errors as: what happened, why if known, what to do now. Place beside the cause; keep user input. [9][20]
- Put fault on the system, not the user. No `invalid`, `please`, `sorry` or jokes in errors. [7][9]
- Write an empty state as a short title, at most one caption that adds a new fact, and the one control that ends it. Share no noun with the header and never explain what will happen next (R38, R124); the copy lint flags narration. [11][21][24]
- Hold a confirm body and a tooltip to one line of 60 characters (R66, R127); the copy lint counts them.
- Never show `no results` while content still loads. [11]
- Confirm success with the outcome and a next step or undo. Drop `Success!`. [22]
- Write at grade 6 to 8, grade 8 or lower in errors. Use the audience's own terms. [14][10]
- Use one word per concept everywhere: the product's word, never a rule's generic one beside it (R63). [3]
- Name the destination in link text. Never `Learn more` or `Click here` alone. [17][6]
- Cut idioms, slang, jokes and `simply`, `just`, `easy`. Leave room for longer translations. [3][27][28]
- Never pressure a choice with scare, scarcity or loaded wording. [19]
- Before AI-drafted copy ships, strip AI tells (`serves as`, `not X but Y`, groups of three, em dashes, Title Case). A human checks facts. [44][36]

## Practices
**Scan and structure**
- Write for scanning first: 79% of tested users always scanned new pages; 16% read word by word (1997). [12]
- Concise, scannable and objective rewrites raised measured usability 58%, 47% and 27%; all three, 124% (1997, one study). [13]
- Put the conclusion first and key words first on each line; the left edge gets most fixations. [12][15]
- Keep one idea per paragraph, 3 to 7 lines (Microsoft convention). Use bullets for parallel items in one sentence shape. [1][14]
- Write for visitors who arrive with a task and skim; treat the text as a conversation. [31]

**Labels, buttons and links**
- Keep labels to 2 to 4 words, drop articles, use verbs for actions. Add the noun when the verb is ambiguous (`Delete folder`). [16]
- Use one label per command everywhere. Short copy carries the most weight; be specific. [16][18]
- Name the action in confirmations (`Discard`, `Remove`), never `OK` or `Done`. [16][23]
- Tell users what happens to data: `Continue` when nothing saves, `Save and continue` when it does (GOV.UK). State destructive results in words, not colour alone. [8]
- Front-load link text and make it specific. Repeated `Learn more` links give screen reader users no context. [17][6]

**Messages**
- Write errors in 1 to 2 sentences: problem, cause if known, fix. If the cause is unknown, say so and give a next step. [20]
- Missing input: give an instruction (`Enter your first name`). Too long: state the limit. Wrong format: name the format. Reuse the field's label words. [7]
- Show errors beside the cause, not before the user has typed. Keep their input and offer likely fixes to pick. [9]
- Score error drafts on NN/g's 12 criteria, 1 to 4 each; an average of 3.3 or more earns an A. [10]
- Warnings and confirmations: say why, what could be lost, what to do, what happens if nothing, whether undo exists. Always offer cancel. [23]
- Empty states come in three kinds: nothing yet, result of an action, blocked by an error. Give one primary action and an optional docs link; say how the space fills. [24][11]
- Size empty states: title in few words, body 1 to 2 sentences that do not repeat it, button 1 to 2 words matching the title. [21]
- Size success messages: title 3 to 4 words, body 1 to 2 sentences; frequent ones shorter and less playful. [22]
- Prevent the error first. Wording also shapes choices, so avoid scare, scarcity and loaded framing. [9][19]

**Language**
- Use plain words (`use`, not `utilise`; `to`, not `in order to`), active voice, and `you`. Review sentences over 25 words; avoid semicolons. [6]
- Aim for grade 6 to 8 for general readers; grades 10 to 12 only for scholars (NN/g guideline). Name things as the audience does. [14]
- Avoid `simple`, `easy`, `quickly`, `proper`, which judge the reader. Use `you` or plural over generic he/she, `primary/subordinate`, `stop responding`. [5][27]
- Spell out months, use four-digit years, avoid all-numeric dates and seasons (Google convention). [26]
- Write for translation: short sentences, articles and `that`, full verbs in short labels (`Access is denied`), no modifier stacks. Replace pronouns with nouns; translators see strings alone. [3][28]

**Voice and tone**
- Keep voice constant and let tone follow the user's state: calm in failures, brief in routine moments. [4][29][20]
- Define voice in at most 5 attributes, shown not announced; map tone per scenario by interface goal, user emotion and journey stage. [30]
- Omit `please` in instructions; omit `sorry` in minor errors because it inflates them. [6][7][20][25]

## How leaders use AI for this
- Nielsen and Moran, Oct 2023: describe where the copy appears and what it must say; use AI to condense and simplify. Humans keep option choice, tone and accuracy checks: "AI cannot substitute for user research with real users." Failures: confident errors, generic output. [32]
- NN/g team (Liu, Zhang, Budiu), Oct 2023: AI as content editor for microcopy, character limits, reading-level rewrites. Users consistently edit and add edge cases. [33]
- Moran (NN/g), May 2024: CARE prompts (context, ask, rules, examples), with writing guidelines and character limits as rules. A skilled writer may be faster by hand. [34]
- NN/g study guide, Sep 2026: tone adjectives fall flat; paste existing copy and ask for several alternatives. Heavy reliance erodes a distinctive voice. [35]
- Budiu (NN/g), Sep 2026: editors use AI to tighten drafts and flag weak logic. Humans verify claims and answer for the result. Shortening can blur nuance. [36]
- Causley and Hofstetter (Shopify), Mar 2024: saved prompts for drafts; list specific traits, not `casual`, or output turns generic. Motto: "define what good looks like." [37]
- Podmajersky, 2025: second edition adds LLM content design. Models pad because they pick likely words; humans decide what to leave out. [38][39]
- GOV.UK Chat team, 2026: content designers shaped guardrails; style guidance governs answers; LLM judge plus expert review. Accuracy rose from 76% to 90%. [40][41]
- Broadley (editor), Nov 2024: one custom GPT checking a style guide repeated banned terms and worsened with iteration. Three narrow checkers on plain text worked better. [43]
- Moger, May 2026 (single-author claim): voice spec, validator for length, banned words and reading level, CI; humans keep voice and high-stakes strings. Reports violations from 38% to 4%; names over-explaining and slogan-like empty states. [42]
- Wikipedia editors (community list; clues, not proof): `serves as` for `is`, `not just X but Y`, groups of three, stock words like crucial, Title Case headings, heavy bold, em dashes, chatbot asides. [44]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Jakob Nielsen | NN/g; 1997 web-reading studies | Source of the scanning and 124% figures | https://www.nngroup.com/articles/how-users-read-on-the-web/ |
| Kate Moran | NN/g; CARE prompts, 2024 | Briefs a model with context, ask, rules, examples | https://www.nngroup.com/articles/careful-prompts/ |
| Raluca Budiu | NN/g; AI editorial process, 2026 | Draws the line between AI help and human accountability | https://www.nngroup.com/articles/ai-editorial-process/ |
| Anna Kaley | NN/g; UI copy, UX writing study guide | Source of the 2 to 4 word label rule | https://www.nngroup.com/articles/ui-copy/ |
| Hoa Loranger | NN/g; plain language for experts | Sentence length and reading-grade targets | https://www.nngroup.com/articles/plain-language-experts/ |
| Torrey Podmajersky | Strategic Writing for UX, 2nd ed. 2025 | Ties copy to product goals; covers LLM content | https://www.torreypodmajersky.com/content-design-book |
| Ginny Redish | Letting Go of the Words | Web text as conversation for skimming visitors | https://www.redish.net/books/letting-go-of-the-words/ |
| Michael Metts, Andy Welfle | Writing Is Designing, 2020 | Voice stays constant, tone flexes; test words like layout | https://speakerdeck.com/mjmetts/voice-and-tone-for-interfaces |
| Trisha Causley, Maria Hofstetter | Shopify content designers | Treat prompts as saved, specific instructions | https://www.braintraffic.com/podcast/episode-67-trisha-causley-and-maria-hofstetter-content-design-and-ai |
| Claire Broadley | Freelance editor | Documented what failed in a GPT style checker | https://www.clairebroadley.com/style-guide-checker-custom-gpts/ |

## Where they disagree
- Contractions: GOV.UK writes negatives in full; Microsoft and Mailchimp use contractions. The desk follows existing strings; if none, negatives in full in errors and warnings, contractions elsewhere. [6][4][29]
- Humor: Mailchimp and Atlassian allow a light touch; NN/g, Carbon and GOV.UK ban jokes in errors. The desk bans humor in errors, warnings and destructive steps; the owner's quiet-chrome rulings govern elsewhere. [29][21][9][24][7]
- Button shape: Kaley adds a noun when the verb is ambiguous; GOV.UK and Atlassian prefer one or two words. The desk uses a bare verb only when the title names the object, else verb plus noun. [16][8][23]
- Blame: NN/g puts responsibility on the system; GOV.UK writes input errors as instructions. The desk gives an instruction for fixable input and a system subject for failures, never `You did`. [10][7]
- AI drafting: Moger regenerates copy in CI; Podmajersky stresses human judgment on what to leave out; NN/g reports many attempts. The desk drafts high-stakes strings from patterns, uses AI for variants and lint, and has a human read every string. [42][39][34]
- Dates and empty values: Google and GOV.UK differ from each other and the owner. The owner's rule book wins. [26][6]

## Sources
[1] Scannable content, Microsoft, 2023, https://learn.microsoft.com/en-us/style-guide/scannable-content/, primary
[2] Capitalization, Microsoft, 2024, https://learn.microsoft.com/en-us/style-guide/capitalization, primary
[3] Writing tips for global content, Microsoft, 2023, https://learn.microsoft.com/en-us/style-guide/global-communications/writing-tips, primary
[4] Brand voice, Microsoft, 2018, https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human, primary
[5] Bias-free communication, Microsoft, 2024, https://learn.microsoft.com/en-us/style-guide/bias-free-communication, primary
[6] A to Z style guide, GOV.UK, 2026, https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/, primary
[7] Error message, GOV.UK Design System, https://design-system.service.gov.uk/components/error-message/, primary
[8] Button, GOV.UK Design System, https://design-system.service.gov.uk/components/button/, primary
[9] Error-Message Guidelines, NN/g, 2023, https://www.nngroup.com/articles/error-message-guidelines/, primary
[10] Error Messages Scoring Rubric, NN/g, 2023, https://www.nngroup.com/articles/error-messages-scoring-rubric/, primary
[11] Designing Empty States, NN/g, 2021, https://www.nngroup.com/articles/empty-state-interface-design/, primary
[12] How Users Read on the Web, NN/g, 1997, https://www.nngroup.com/articles/how-users-read-on-the-web/, primary
[13] Concise, Scannable, and Objective, NN/g, 1997, https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/, primary
[14] Plain Language Is for Everyone, NN/g, 2017, https://www.nngroup.com/articles/plain-language-experts/, primary
[15] F-Shaped Pattern, NN/g, 2017, https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/, primary
[16] UI Copy: Command Names, NN/g, 2019, https://www.nngroup.com/articles/ui-copy/, primary
[17] Learn More Links, NN/g, 2015, https://www.nngroup.com/articles/learn-more-links/, primary
[18] UX Writing Study Guide, NN/g, 2024, https://www.nngroup.com/articles/ux-writing-study-guide/, primary
[19] Interface Copy Impacts Decision Making, NN/g, 2019, https://www.nngroup.com/articles/interface-copy-decision-making/, primary
[20] Error messages, Atlassian Design, https://atlassian.design/foundations/content/designing-messages/error-messages, primary
[21] Empty state, Atlassian Design, https://atlassian.design/foundations/content/designing-messages/empty-state, primary
[22] Success messages, Atlassian Design, https://atlassian.design/foundations/content/designing-messages/success-messages, primary
[23] Warning messages, Atlassian Design, https://atlassian.design/foundations/content/designing-messages/warning-messages, primary
[24] Empty states pattern, Carbon Design System, https://carbondesignsystem.com/patterns/empty-states-pattern/, primary
[25] Tone, Google style guide, https://developers.google.com/style/tone, primary
[26] Dates and times, Google style guide, https://developers.google.com/style/dates-times, primary
[27] Inclusive documentation, Google style guide, https://developers.google.com/style/inclusive-documentation, primary
[28] Global audience, Google style guide, https://developers.google.com/style/translation, primary
[29] Voice and tone, Mailchimp, https://styleguide.mailchimp.com/voice-and-tone/, primary
[30] Voice and Tone for Interfaces, Metts, 2019, https://speakerdeck.com/mjmetts/voice-and-tone-for-interfaces, primary
[31] Letting Go of the Words, Redish, 2012, https://www.redish.net/books/letting-go-of-the-words/, primary
[32] Getting Started with AI for UX, Nielsen and Moran, 2023, https://jakobnielsenphd.substack.com/p/get-started-ai-for-ux, primary
[33] AI as a UX Assistant, NN/g, 2023, https://www.nngroup.com/articles/ai-roles-ux/, primary
[34] CARE prompts, Moran, NN/g, 2024, https://www.nngroup.com/articles/careful-prompts/, primary
[35] Using AI for UX Work: Study Guide, NN/g, 2026, https://www.nngroup.com/articles/ai-work-study-guide/, primary
[36] AI Can Help Write an Article, Budiu, NN/g, 2026, https://www.nngroup.com/articles/ai-editorial-process/, primary
[37] Content Strategy Podcast ep. 67, Brain Traffic, 2024, https://www.braintraffic.com/podcast/episode-67-trisha-causley-and-maria-hofstetter-content-design-and-ai, secondhand
[38] Strategic Writing for UX, Podmajersky, 2025, https://www.torreypodmajersky.com/content-design-book, primary
[39] Knowledge Graph Insights ep. 39, 2025, https://knowledgegraphinsights.com/torrey/, secondhand
[40] 5 things we learned testing GOV.UK Chat, 2026, https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government/, primary
[41] Developing GOV.UK Chat, 2026, https://insidegovuk.blog.gov.uk/2026/05/15/developing-gov-uk-chat-our-data-science-and-ai-engineering-journey/, primary
[42] AI for UX Copywriting, Moger, 2026, https://www.mogerio.com/article/how-to-use-ai-for-ux-copywriting, primary (self-reported)
[43] Style Guide Checker in Custom GPTs, Broadley, 2024, https://www.clairebroadley.com/style-guide-checker-custom-gpts/, primary
[44] Signs of AI writing, Wikipedia, https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing, primary (community list)

## Unverified
- Translation text expansion: a small repo cites 20 to 40 percent; W3C and IBM tables did not load. Use no number; leave room.
- WCAG 3.1.5 reading level and 3.3.3 error suggestion: W3C pages returned 403. Moger's 41% failure rate on 3.3.3 is self-reported.
- The NN/g tone-adjective claim comes from the study guide listing [35]; the article itself was not opened.
- Not used, because unconfirmed: Krug's scanning rules, Apple HIG and Material 3 writing pages, Polaris verb-plus-noun.
- Richards, Halvorson and Yifrah were dropped: their pages gave no checkable practice.
- Atlassian's error and warning pages seem to disagree on `we` versus `you`; neither is relied on.
- The shared search cap ran out mid-run, so 2025 to 2026 AI practice rests on NN/g, GOV.UK and single-author blogs. Only the first 100,000 of 253,977 characters of the Wikipedia list were read.
