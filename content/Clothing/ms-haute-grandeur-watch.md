---
created: "2026-12-04T23:00"
type: gta-missable
id: ms-haute-grandeur-watch
name: "Novak Laurent Haute Grandeur watch"
clue: "A thank-you from a man in trouble"
missable: true
kind: clothing
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter:
opens_note: "No source read gives a chapter. One guide, citing Game Rant, says Chapter 3 or 4, in the evening"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Lost if you tell Gene's wife the truth. Two guides say a random event you finish never comes back"
hint: "If someone asks you to back up their story, back it up."
trigger: encounter
trigger_hint: "If a naked man on the Vice Beach seafront flags you down for a lift…"
response: "Drive him home, lose the chase, and cover for him in front of his wife. The truth gets you nothing."
time_limit:
completion: none
location: "Ocean Beach, Vice Beach"
region: [vice-city]
requires: []
from_event: ev-naked-gene
reward: "Novak Laurent Haute Grandeur, a luxury watch (one of the 34 watch Styles)"
garage:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/romance-and-nudity/naked-gene/"
  - "https://gamertagmythras.com/blog/gta-6/gta-6-random-events-guide"
  - "https://www.powerpyx.com/?p=382295"
  - "https://game8.jp/gta6/845208"
  - "https://timesaver.gg/blog/gta-6-random-events"
tags: [gta6, gta6/item, gta6/clothing, gta6/missable]
---

# Novak Laurent Haute Grandeur watch

## What

A luxury watch Gene gives you for covering for him with his wife, at the end of the Naked Gene random event.

## How

When Gene flags you down, give him a lift, shake off the women chasing you, and at his house back his story. See [[ev-naked-gene]].

## Notes

- Also called: Gene's watch, the Haute Grandeur, the naked-man watch. Spelled "Novak Lauret" or "Noval Laurent" on some sites.
- `completion: none`: watches count as Styles, and 100% needs any 70 of the 79 (PowerPyx), so one missing watch doesn't block it.

## Research

- GTABase's random-events list names the watch as the reward and calls it "otherwise missable". Dexerto agrees that only covering for Gene earns it. gamertagmythras (citing Game Rant) says the truth gives no watch.
- PowerPyx lists it among the 34 luxury watches with no location text, so no other way to get it is known.
- Logged like `ms-hunters-laird-350`: a random event with a unique reward and no source saying it comes back. `verified: false` because nobody confirms the loss is permanent.
- 2026-12-05: the cover-or-tell choice now has its own decision note, `d-naked-gene-cover-story` (.a unlocks this watch, .b locks it).
- 2026-12-07: The missing piece was whether the event comes back after you tell the truth. Two independent guides say finished random events don't recur: Game8 Japan (https://game8.jp/gta6/845208) says an event you see through to the end never happens again, and Timesaver (https://timesaver.gg/blog/gta-6-random-events) calls finished interactive encounters "one-and-done" and advises saving before a cover-or-snitch choice. Neither names Gene, but with GTABase (calls the watch otherwise missable) and Dexerto (only covering earns it) agreeing on the item, the reward and the losing choice, this now meets the two-source rule. `verified: true`. Both also say driving past or walking away only puts the event on a cooldown, so ignoring Gene doesn't lose it.
