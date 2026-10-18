# Start campaigns from the overview, never from deploy

Date: 2026-10-08
Status: active
Rules: R148

## Quote

"In deploy the contact list is still connected to campaign, right? How do we resolve this? Is every deploy a new run? We have multiple terminologies now, campaign, run. Let's just keep the name campaign and in the agent overview page have the ability to run a new campaign from there: these were your past campaigns, do you want to run a new campaign, add the new contact-list CSV. From the overview we should be able to see how many campaigns are running, go to each campaign, edit it, stop it."

## Why

The contact list lived on the agent's Deploy tab, so one agent could hold one list, a second campaign meant a redeploy, and a fresh upload showed a See results door to nothing. The team (Vineeth, Samyak, 8 Oct standup) agreed: deploy makes the configuration live, the CSV and the campaign start from the Overview, call settings prefill from the agent and the campaign carries its own copy. The API already has the shape: a Campaign with a name, a state, pause, resume and cancel.
