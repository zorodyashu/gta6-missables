---
created: "2026-12-03T00:30"
type: gta-missable
id: ms-island-poacher-ff-50
name: "Island Poacher FF-50"
clue: "An island hunt"
missable: true
kind: weapon
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "From Chapter 2 on"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Lost if you leave the island without taking it from the hunter"
hint: "If you end up somewhere you didn't plan to be, search everyone before you go home."
trigger: other
trigger_hint: "If you end up stranded somewhere you didn't plan to be, hunted…"
response: "Take the rifle from the man hunting you before you leave. It doesn't come back."
time_limit:
completion: unknown
location: "Hyde Island, north Lummox County"
region: [vice-city, mount-kalaga]
requires: []
from_event: ev-manhunt-hyde-island
reward: "Island Poacher FF-50 (unique sniper rifle), plus a duffel bag of cash in the boathouse (about $15,000)"
spoiler: standard
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/manhunt-hyde-island"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://game-checklists.com/gta6/guides/missables/"
tags: [gta6, gta6/item, gta6/weapon, gta6/missable]
---

# Island Poacher FF-50

## What

A unique sniper rifle carried by the hunter in the secret Hyde Island manhunt. It drops when you beat him, and it's gone if you leave the island without it.

## How

Get taken to Hyde Island: either take a boat from the docks on the Moreau River south of the island, or help a woman load a couch into a pickup in Vice City. Survive the hunt, take down the hunter, and pick up his rifle. Grab the duffel bag in the boathouse before you leave.

## Notes

- Also called: the Hyde Island hunt, Manhunt, the most dangerous game mission, the hunter's rifle.
- After the speech you have about ten seconds to reach the tent with the pistol.
- The collar explodes if you try to leave the island early. If the hunter kills you, you lose some cash, wake at a safehouse, and can go back to try again.

## Research

- GTABase (Manhunt page): Chapter 2, either protagonist. Says to pick the FF-50 up before you leave the island, "or you lose it". Cash in the boathouse is about $15,000, with other reports from $10,000 to $25,000.
- Only GTABase covers it so far (the index and the detail page are one site), so `verified: false`. `hard` rather than `permanent` because no source says whether the hunt can be done again.
- Ledger C2 row "Manhunt (Hyde Island)" and C4 row "Island Poacher FF-50" asked exactly this question. Found in the 2026-12-02 fail-state check. See [[GTA 6 Coverage Ledger]].
- 2026-12-03 game-checklists sweep: game-checklists.com says players report the FF-50 doesn't come back: take it from the hunter's body before escaping through the boathouse. It also says Manhunt isn't tied to Chapter 2 (players did it in Chapter 3). That's a second independent site agreeing with GTABase on the loss, so `verified: true`.
- 2026-12-04 (events sweep): linked to its new event, `ev-manhunt-hyde-island`, and made a `lookout` (the loss happens inside an encounter you can stumble into). `hard` changed to `permanent`: both sources say the rifle itself doesn't come back, whatever happens to the hunt.
