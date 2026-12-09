---
created: "2026-12-04T20:00"
type: gta-encounter
id: ev-drug-plane-landing
name: "Night drug-plane landing"
clue: "A plane at night"
kind: random-event
missable: true
trigger: world-event
trigger_hint: "If a small plane comes down at a remote airstrip after dark…"
leads_to:
rewards: [ms-midlife-crisis-vf5]
recurs: unknown
protagonist: any
opens_chapter:
opens_note: "No source gives a chapter"
time_note: "Night only"
location: "An airstrip in Kelly County"
region: [port-gellhorn]
fail_note: "Not stated. The van holding the weapon case only appears during this event"
spoiler: minimal
verified: true
reviewed: 2026-12-07
sources:
  - "https://www.gtabase.com/gta-6/weapons/midlife-crisis-vf5"
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://gmtreks.com/gta6/page/01M8DRNB5R18D7CHJ2HYVVRFQF"
tags: [gta6, gta6/event, gta6/missable]
---

# Night drug-plane landing

## What

A night-time random event: a plane lands at a Kelly County airstrip to trade with the Final Chapter bikers. A van at the scene carries a weapon case.

## How

Go to the airstrip at night and wait for the plane. Deal with the trade and open the weapon case in the back of the van.

## Notes

- Also called: the drug plane, the airstrip deal.
- Reward: [[ms-midlife-crisis-vf5|Midlife Crisis VF5]].

## Research

- 2026-12-04: single source (GTABase's weapon page). It says the van only shows up during this night event, and says nothing on chapter, protagonist, or whether the event comes back. `missable: false` is provisional: if it turns out not to recur, set `missable: true` here and on the weapon and make the weapon a lookout.
- GTABase's random-events list has several plane entries (Night Plane Drop in Port Gellhorn, Plane Drug Deal in Ambrosia, three plane crashes). The list gives names only, so which one this is can't be told.
- A search result mentioned a GameTrek page for the weapon; its text didn't load past the menus, so it isn't cited.
- 2026-12-04 (events sweep): still single-source. Two searches found no other page on the weapon or the event. GTABase's list (read in full) has "Night Plane Drop" in Port Gellhorn, Kelly County: a plane lands at night and trades with the local gang. That fits this event, but the entry names no reward. Nothing says whether it comes back. Under the owner's rule (a unique reward and nothing says it returns, like the hunters) it's now `missable: true`; `recurs: unknown`, `verified: false`.
- 2026-12-07: GameTrek's Midlife Crisis VF5 page calls this a plane-smuggling random encounter at a Kelly County airstrip, with the gun case in the smugglers' vehicle; that matches GTABase, so `verified: true`. Recurrence is still not stated anywhere (GameTrek, GTABase, and three searches); `recurs: unknown` stays. Night-only is GTABase's claim alone. thegameswiki's random-events page was 429 again.
