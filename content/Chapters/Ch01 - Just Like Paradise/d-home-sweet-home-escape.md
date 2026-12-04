---
created: "2026-12-02T19:00"
type: gta-decision
id: d-home-sweet-home-escape
name: "Getting away"
clue: "The escape"
mission: m-home-sweet-home
chapter: ch01
protagonist: lucia
moment: "When the escape objective appears"
hint: "A friend's car beats a stolen one."
trigger:
trigger_hint:
time_limit:
kind: approach
timed: false
impact: minor
affects: [missables]
consequence_at:
reversible: reload
recommended: d-home-sweet-home-escape.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-home-sweet-home-mission-walkthrough/"
  - "https://www.videogameschronicle.com/guide/gta-6-home-sweet-home-mission-walkthrough/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://beebom.com/gta-6-chapter-1-missable-items-activities/"
tags: [gta6, gta6/decision]
---

# Getting away

## Situation

Lucia has to slip out of Key Lento with police closing in. She can call Andy for a ride, steal a car, or leave by water.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-home-sweet-home-escape.a | Call Andy | Sneak to Andy's car, hide through the roadblock, and ride to the hospital. | Andy's jacket, if you reach her car unseen |  | ms-andys-jacket |  |
| d-home-sweet-home-escape.b | Steal a car | Drive out over a bridge. Police spot thefts more easily. Slightly different arrival scene. |  | Andy's jacket |  |  |
| d-home-sweet-home-escape.c | Leave by water | Take a boat or jet ski from the docks. Slightly different arrival scene. |  | Andy's jacket |  |  |

## Recommendation

Call Andy and stay hidden all the way to her car. It's the only route that gives the jacket.

## Notes

## Research

- games.gg and VGC agree on the call-Andy and steal-a-car routes. VGC adds the water route. games.gg doesn't mention it.
- KS Gaming Media, Beebom, and games.gg tie the jacket to the call-Andy route plus not being spotted. So `.a` unlocks ms-andys-jacket, and the stealth condition is on the missable.
- Impact is `minor` (one clothing item and a different cutscene). The spec's "locks a permanent missable means at least major" rule is about `locks`. This decision uses `unlocks`, but the effect is similar, so it could be raised to `major` if that rule is read broadly.
