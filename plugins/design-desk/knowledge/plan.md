# CPO: knowledge
Turns the owner's ask into a plan: one outcome per ask, the 3 questions that matter, the success measure, the first artifact, and an owner and ETA per task.

## Card
- Restate each ask as one outcome: a measurable change in what people do that drives a business result. Never name a feature. [9]
- Frame the ask as a problem plus a definition of success, and let the team choose the solution. [18]
- Ask only questions that change the plan: goal in plain words, how it works today, who gains, risks, cost, time, checkpoints. [13]
- Aim the 3 questions at the biggest unknown among value, usability, feasibility and viability. [20]
- Set the measure before the tasks: one product outcome that leads the business result. [6]
- Pair the outcome with controllable input metrics. Skip single-feature adoption counts. [11][6]
- Set the appetite first: how much time is this worth? Shape the work to fit that number. [1]
- Hold time fixed and flex scope. Cut scope, never quality. [2]
- Mark nice-to-haves with ~ and build them only if time is left. [2]
- Judge every cut against what users do today, not against an ideal design. [2]
- Run a premortem: assume the plan failed, list why, add the top risks to the plan. [14]
- Pick the first artifact by the risk it tests, with just enough visual, behavior and data fidelity. [20]
- Prototype to learn. Never call a prototype nearly done. [21]
- Name one owner per task. Give a firm ETA only to discovered work; give untested work a time box. [17][19]

## Practices
### Restate the ask as an outcome
- Define an outcome as a measurable change in human behavior that drives business results. Ask what people will do differently. This keeps the plan off feature lists. [9]
- Treat output as what you build and outcome as its impact. The task is done when the impact lands, not when it ships. [6]
- Turn a stakeholder request into a problem plus a definition of success. The team may test several solutions. [18]
- Give a team one outcome at a time. Split a shared outcome by customer segment or journey step, so ownership does not blur. [6][7]
- Narrow a broad ask by finding the exact moment the workflow breaks. One permission-rules request became a one-day warning, not a six-week project. [1]

### Questions before work starts
- Use the Heilmeier questions as the checklist: goal, today's approach, what is new, who benefits, risks, cost, time, checkpoints. They expose gaps early. [13]
- Write the pitch parts: problem as one specific story, appetite, solution, rabbit holes, no-gos. A problem without a solution is not ready to bet on. [5]
- Test four risks before building: value, usability, feasibility, viability. Name who answers each: users, engineers, stakeholders. [20][23]
- Run a premortem at kickoff. Imagining failure lets people voice doubts they would otherwise hold back. [14]
- For a big bet, draft the customer press release first and check it beats today's alternative. If not, go back. [10]

### Success measures
- Choose product outcomes (behavior inside the product) that lead the business outcome, such as engagement leading retention. [6]
- Reject single-feature traction counts. More searches usually means people cannot find things. [6]
- Break an output metric into controllable inputs until it cannot split. Start wide, prune later. Never leave a key output without an input. [11]
- Keep one stable driver tree and attach each quarter's bets to its nodes. Convention: a 12 to 18 month focus. [12]
- For a new outcome, set a learning goal before a performance goal, and hold the outcome at least 2 to 3 quarters. [6]

### Appetite, scope and fidelity
- Size by appetite. Small batch is 1 to 2 weeks for one designer and one or two engineers; big batch is 6 weeks (convention). [1]
- Linear's smaller convention: projects of 1 to 3 weeks with 1 to 3 people. Split into stages if scope will not shrink. [16]
- Hammer each addition: must-have, can ship without it, how likely, which customers, what impact. [2]
- Slice so each step is usable alone: skateboard before car. Real use gives the feedback. [15]
- Compare at least three solutions for the target opportunity. Test the riskiest assumption first. [7]
- Set three fidelity dials per prototype: visual, behavioral, data. Use the least that answers the risk. [20]
- Match fidelity to the stage: low sketches, medium AI prototypes, high mocks. A first medium prototype stays with product, design and engineering. [26]
- Keep early sketches rough (fat marker, breadboard). Wireframes bias designers. [3][4]

### Owners and ETAs
- Name one owner per project and per issue, so responsibility sits with one person. [17]
- Cancel by default when the time box ends. Extend only if what remains is must-have and has no unsolved problem. [2]
- Date only discovered work. A firm date needs discovery by the delivering team, so use it sparingly. For untested ideas, state a time box and a learning goal. [18][19]

## How leaders use AI for this
- Marty Cagan, Apr 2026: PMs build prototypes with AI to learn, try several approaches in parallel, then test with users, engineers and stakeholders. He keeps product sense and the choice of solution human. [22][23]
- Cagan, Sep and Nov 2025: Lovable, Bolt and Figma Make suit discovery prototypes; Claude Code and Cursor suit production. Vendors overstate what prototypes can ship, and a convincing one hides business rules and runtime needs. [20][21]
- Cagan, Jul 2026: teams use AI to make more artifacts faster (business cases, roadmaps, requirements) with no better outcomes. He cites McKinsey and Atlassian reports; I did not check them. [24]
- SVPG, Feb 2026: use a foundation model as a coach, set up with project instructions and company context. Ask for critique, name the operating model you want, expect answers to vary. [25]
- Colin Matthews, Jun 2025: build a shared component library and a baseline of the current product, then fork it per idea. Failures: duplicated controls, spacing errors, screenshots copied instead of components. [26]
- Brian Lovin at Notion with Claire Vo, Feb 2026: designers prototype in Claude Code and review the plan before any code. He estimates 80% done from one prompt. Humans keep plan approval, design judgment and polish. Failures: invented icon names, broken layouts. [27]
- Cat Wu, Anthropic, Sep 2025: the team prefers a working prototype to a multi-page spec; "The source of truth is the code base." Many features began as an engineer's prototype. [28]
- Builder.io (a vendor), Feb 2026: a PM writes the PRD in markdown, runs Claude Code, gets a prototype in about 20 minutes. Humans define the problem and review. Failure: MCP links disconnect. [29]
- Teresa Torres, Apr 2026: building is cheap, deciding what to build is not. Synthesize yourself first, then compare with the AI. Chain small prompts and add evals as guardrails. [8]
- Lenny Rachitsky, Apr 2024: AI drafts a PRD about 80% complete, a roadmap, and KPI suggestions. People keep stakeholder alignment, customer conversations and edits. [30]
- Anthropic docs (vendor guide): explore, plan, then code. For a big feature, let Claude interview you, then write a spec with out-of-scope items and an end-to-end check. Failure: plausible output with unhandled edge cases. [31]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Ryan Singer | Shape Up, Basecamp | Appetite, pitch, scope hammering, circuit breaker | https://basecamp.com/shapeup |
| Marty Cagan | SVPG, Inspired | Outcomes, build to learn, honest dates; active 2025 to 2026 | https://www.svpg.com/build-to-learn-vs-build-to-earn/ |
| Teresa Torres | Product Talk, opportunity solution tree | One outcome per team; AI rules; active 2026 | https://www.producttalk.org/shifting-from-outputs-to-outcomes/ |
| Josh Seiden | Outcomes Over Output | Restating an ask as behavior change | https://aycl.uie.com/virtual_seminars/outcomes |
| Colin Bryar and Bill Carr | Working Backwards, Amazon | PR/FAQ and controllable input metrics | https://workingbackwards.com/concepts/input-metrics/ |
| John Cutler | The Beautiful Mess | Stable driver model, bets tied to inputs | https://cutlefish.substack.com/p/tbm-652-inputs-first-bets-next |
| Melissa Perri | Escaping the Build Trap | Names the failure of judging by shipped output | https://melissaperri.com/book |
| George Heilmeier | DARPA catechism | Eight questions that test any proposal | https://www.darpa.mil/about/heilmeier-catechism |
| Gary Klein | Premortem | Finds risks before work starts | https://hbr.org/2007/09/performing-a-project-premortem |
| Henrik Kniberg | Crisp, MVP essay | Slices that stay usable | https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp |
| Colin Matthews | AI prototyping guides; active 2025 | Fidelity by stage, baseline forks | https://www.lennysnewsletter.com/p/how-to-get-your-entire-team-prototyping |
| Claire Vo | ChatPRD, How I AI; active 2026 | Plan review gate before code | https://www.chatprd.ai/how-i-ai/how-notion-designs-with-ai-brian-lovins-prototype-playground-and-claude-code-workflows |
| Cat Wu | Anthropic, Claude Code; active 2025 to 2026 | Prototype instead of spec in an AI-native team | https://creatoreconomy.so/p/inside-claude-code-how-an-ai-native-actually-works-cat-wu |
| Lenny Rachitsky | Lenny's Newsletter; active 2024 to 2026 | Maps which planning tasks AI drafts | https://www.lennysnewsletter.com/p/how-ai-will-impact-product-management |

## Where they disagree
- Spec or prototype first. Wu's team prefers prototypes to specs; Cagan says a PRD can add use cases and non-functional needs. The desk takes both: prototype to learn, then a one-page brief for rules, edge states and out-of-scope items. [23][28]
- Dates. Amazon's press release carries a planned launch date; Cagan says untested ideas get no firm date. The desk takes time boxes, and dates only for discovered work. [10][19]
- Detail level. Shape Up keeps sketches rough; Cagan allows high visual fidelity for executives. The desk sets fidelity by risk and audience. [3][20]
- Metrics. Seiden wants a measurable change; Torres allows a directional outcome. The desk takes a measure with a baseline, and labels any guess as estimated. [6][9]

## Sources
[1] Shape Up ch. 3, Set boundaries, Ryan Singer, 2019, https://basecamp.com/shapeup/1.2-chapter-03, primary
[2] Shape Up ch. 14, Decide when to stop, Singer, 2019, https://basecamp.com/shapeup/3.5-chapter-14, primary
[3] Shape Up ch. 2, Principles of shaping, Singer, 2019, https://basecamp.com/shapeup/1.1-chapter-02, primary
[4] Shape Up ch. 4, Find the elements, Singer, 2019, https://basecamp.com/shapeup/1.3-chapter-04, primary
[5] Shape Up ch. 6, Write the pitch, Singer, 2019, https://basecamp.com/shapeup/1.5-chapter-06, primary
[6] Shifting from outputs to outcomes, Teresa Torres, Product Talk, https://www.producttalk.org/shifting-from-outputs-to-outcomes/, primary
[7] Opportunity solution trees, Torres, Product Talk, https://www.producttalk.org/opportunity-solution-trees/, primary
[8] Torres on AI product management, airfocus recap, Apr 2026, https://airfocus.com/blog/teresa-torres-ai-product-management/, secondhand
[9] Managing Outcomes in Three Easy Steps, Josh Seiden, UIE, https://aycl.uie.com/virtual_seminars/outcomes, primary
[10] Working Backwards PR/FAQ process, Bryar and Carr, https://workingbackwards.com/concepts/working-backwards-pr-faq-process/, primary
[11] Controllable input metrics, Bryar and Carr, https://workingbackwards.com/concepts/input-metrics/, primary
[12] TBM 6/52: Inputs first, bets next, John Cutler, 2022, https://cutlefish.substack.com/p/tbm-652-inputs-first-bets-next, primary
[13] Heilmeier Catechism, DARPA, https://www.darpa.mil/about/heilmeier-catechism, primary
[14] Performing a project premortem, Gary Klein, HBR, 2007, https://hbr.org/2007/09/performing-a-project-premortem, primary (summary page only)
[15] Making sense of MVP, Henrik Kniberg, 2016, https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp, primary
[16] Scope projects down, Linear Method, https://linear.app/method/scope-projects, primary
[17] Introduction, Linear Method, https://linear.app/method/introduction, primary
[18] Stakeholders and the Product Model, Chris Jones and Marty Cagan, SVPG, Dec 2025, https://www.svpg.com/stakeholders-and-the-product-model/, primary
[19] Predictability vs Outcomes, Cagan, SVPG, Oct 2026, https://www.svpg.com/predictability-vs-outcomes/, primary
[20] The Purpose of Prototypes, Cagan, SVPG, Sep 2025, https://www.svpg.com/the-purpose-of-prototypes/, primary
[21] Prototypes vs Products, Cagan, SVPG, Nov 2025, https://www.svpg.com/prototypes-vs-products/, primary
[22] Build to Learn vs Build to Earn, Cagan, SVPG, Apr 2026, https://www.svpg.com/build-to-learn-vs-build-to-earn/, primary
[23] Build To Learn FAQ, Cagan, SVPG, Apr 2026, https://www.svpg.com/build-to-learn-faq/, primary
[24] The AI Productivity Paradox, Cagan, SVPG, Jul 2026, https://www.svpg.com/the-ai-productivity-paradox/, primary
[25] Product Coaching and AI, SVPG, Feb 2026, https://www.svpg.com/product-coaching-and-ai/, primary
[26] How to get your entire team prototyping with AI, Colin Matthews, Lenny's Newsletter, Jun 2025, https://www.lennysnewsletter.com/p/how-to-get-your-entire-team-prototyping, primary (preview only)
[27] How Notion designs with AI, Claire Vo, ChatPRD, Feb 2026, https://www.chatprd.ai/how-i-ai/how-notion-designs-with-ai-brian-lovins-prototype-playground-and-claude-code-workflows, primary
[28] Inside Claude Code, Peter Yang with Cat Wu, Sep 2025, https://creatoreconomy.so/p/inside-claude-code-how-an-ai-native-actually-works-cat-wu, secondhand (preview only)
[29] Claude Code for product managers, Vishwas Gopinath, Builder.io, Feb 2026, https://www.builder.io/blog/claude-code-for-product-managers, secondhand (vendor blog)
[30] How AI will impact product management, Lenny Rachitsky, Apr 2024, https://www.lennysnewsletter.com/p/how-ai-will-impact-product-management, primary
[31] Best practices for Claude Code, Anthropic, https://code.claude.com/docs/en/best-practices, primary (vendor guide)
[32] Escaping the Build Trap, Melissa Perri, https://melissaperri.com/book, primary

## Unverified
- Shreyas Doshi's LNO and premortem steps: only an episode description was seen, so left out.
- Lenny's note that Anthropic timelines fell from six months to one month: post paywalled, not read.
- Brian Chesky's product reviews, Ken Norton, Ravi Mehta, Gibson Biddle: no primary source found, so left out.
- Cagan recap figures (about 20% of shipped work reaches its outcome; 15 to 30 prototype iterations): third-party recaps only.
- Premortem steps and length: the HBR page did not say. The web search budget ran out mid-research.
