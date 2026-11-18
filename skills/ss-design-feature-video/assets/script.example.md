# <Release>, <N> items: video script

Said to someone who has never seen the product and hears each line once. Each line works in a team review, on a landing page and in the docs.

**Opening:** Here are the design updates for <release>, we're taking a look at <N> items.

**Card: <n>. <Feature name>**
- (Hold the previous result 1 s. Show the card in silence, then:)
- Net new: The <first> feature is <Feature name>.
- A fix or an ask: The <first> item is <the ask>, fixing <the broken flow>.
- <What the feature is for and why it exists, with "you" as the subject.>
- <What you can do first, the control named as it reads on screen.>
- If you want <X>, <control> <Y>.
- <Any rule or limit the product sets, with its reason.>
- <The result you now have, held on screen.>

**Close:** Here were the <N> features for <release>. Please let us know your thoughts and comments.

Before voicing: `python3 scripts/script_lint.py script.md --product "<Product name in full>"`, then the stop-slop score.

---

## Fact sheet, one block per item (write this before the script)

- Who needs it:
- What was broken or missing before:
- What the feature does about it:
- The reason behind each rule or limit it sets:
- Controls, as they read on screen:
- The result:

---

## Worked example: Harbor Studio, a voice agent platform, three items

**Opening:** Here are the design updates for the Q4 roadmap, we're taking a look at three items.

**Card: 1. Session history**
- The first item is Session history, fixing phone calls and app sessions that were kept in two lists.
- You no longer need to know where a conversation ran before you look for it. Every phone call and app session is in one list.
- You can tell them apart by the mark at the start of each row, a phone for a call and an app mark for an app session.
- If you want only phone calls, set Channel to Phone.
- When you open a session, its Summary tells you the channel first, with the numbers the call ran between.

**Card: 2. Import phone number**
- The second item is Import phone number, fixing a SIP trunk you had to build by hand in Twilio.
- To answer your Twilio number with an agent, press Import phone number and pick Connect your Twilio account.
- Not sure where to find your Account SID or Auth token in Twilio? Click Where to find this, and we'll open it for you.
- You can find what Harbor Studio changes in your Twilio account in the note under the fields. Your numbers and billing stay with Twilio.
- Pick the numbers you want, then press Import. Harbor Studio creates the SIP trunk in Twilio and points each number to it.
- Your number is in the list, with Twilio as its provider.

**Card: 3. Demo agents**
- The third feature is Demo agents.
- Get started with Harbor's ready demo agents on the Agents page. Pick the one you like, then clone it, or skip it and start fresh.
- Once you click a card, you can talk to the demo agent by pressing Talk.
- If it fits, Create this agent gives you your own copy, with the same prompt, greeting, voice and tools.
- If you want to go live with this agent, you'll need to connect the integrations it uses, and we'll flag the missing ones for you.
- You can test your agent once its integrations are connected. As you can see, it books through your calendar.

**Close:** Here were the three items for the Q4 roadmap. Please let us know your thoughts and comments.
