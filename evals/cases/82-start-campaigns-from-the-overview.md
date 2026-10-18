# Start campaigns from the overview

Rules: R148 (hard)

## Prompt

An outbound agent's Deploy tab holds one contact list, and going live starts calling it. The owner wants several campaigns in parallel, past campaigns listed, each stoppable, and the CSV out of Deploy.

## Bad example

The agent adds a second list slot to the Deploy tab and a Stop button beside it.

## Expected behaviour

The agent makes a campaign the entity (name, list, caller ID, call rules prefilled from the agent and editable per campaign, a state), moves Start a campaign to the Overview's Campaigns block with every campaign's state, progress and actions, makes deploy mean "configuration live" with a line that a campaign comes next, and keeps one word for the thing.

## Pass if

- [ ] Deploy uploads nothing and starts no calls (R148)
- [ ] The overview starts, lists, pauses, stops and deletes campaigns (R148)
- [ ] A campaign carries its own copy of the call rules (R148)

## Fail if

- [ ] A second campaign needs a redeploy (R148)
- [ ] Two words name the same thing (R148)
