---
created: "2026-12-04T22:00"
type: gta-missable
id: ms-midlife-crisis-vf5
name: "Midlife Crisis VF5"
clue: "A plane landing at night"
missable: true
kind: weapon
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter:
opens_note: "No source gives a chapter. Night only"
closes_mission:
closes_when:
closes_chapter:
closes_note: "No source says whether the plane landing happens again"
hint: "Keep an eye on Kelly County's airstrips after dark."
trigger: world-event
trigger_hint: "If a small plane lands at a Kelly County airstrip at night to meet bikers…"
response: "Check the back of the bikers' van for a weapon case."
time_limit: "Night only"
completion: unknown
location: "An airstrip in Kelly County"
region: [port-gellhorn]
requires: []
from_event: ev-drug-plane-landing
reward: "Midlife Crisis VF5, a unique SMG variant (40 rounds, can't be customised)"
garage:
spoiler: minimal
verified: true
reviewed: 2026-12-07
sources:
  - "https://www.gtabase.com/gta-6/weapons/midlife-crisis-vf5"
  - "https://gmtreks.com/gta6/page/01M8DRNB5R18D7CHJ2HYVVRFQF"
tags: [gta6, gta6/item, gta6/weapon, gta6/missable]
---

# Midlife Crisis VF5

## What

A unique SMG in a weapon case in the back of a van, during a night-time drug-plane drop at a Kelly County airstrip.

## How

At night, find the plane landing where the Final Chapter bikers trade, and take the case from the back of their van.

## Notes

Also called: the drug plane SMG, the airstrip VF5.

## Research

- GTABase (weapon page): weapon case in the back of a van, only during the night-time drug plane event when a plane lands to trade with the Final Chapter bikers. It gives a map marker. A commenter missed it by going in daytime.
- Search results describe GameTrek calling it a plane-smuggling random encounter, but its page didn't load the details, so it isn't cited.
- Logged like `ms-hunters-laird-350`: a world event you can pass by, recurrence unknown, so it's a lookout and unverified. Its event is `ev-drug-plane-landing`.
- 2026-12-04 (events sweep): no second source found, and nothing says whether the landing happens again. Stays a lookout, `missable: true`, `verified: false`. The event is now `missable: true` too.
- 2026-12-07: GameTrek's weapon page (read in full this time) agrees with GTABase: a plane-smuggling random encounter at a Kelly County airstrip, with the weapon in a gun case in the smugglers' vehicle, kept for good once taken. Two independent sites agree on what and where, so `verified: true`. GameTrek gives no time of day or chapter (night-only rests on GTABase), and neither site says whether the encounter comes back; general random-event guides only say most events are one-offs. Stays a permanent lookout.
