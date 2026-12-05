---
created: "2026-12-02T19:00"
type: gta-decision
id: d-hidden-charges-split-charges
name: "Plant the charges solo or as a pair"
clue: "The charges"
mission: m-hidden-charges
chapter: ch03
protagonist: any
moment: "At the van, before you set off with the charges"
hint: "Teamwork is quicker, and it's good for the relationship."
trigger:
trigger_hint:
time_limit:
kind: approach
timed: false
impact: minor
affects: [relationship, gameplay]
consequence_at:
reversible: no
recommended: d-hidden-charges-split-charges.b
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/hidden-charges"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
tags: [gta6, gta6/decision]
---

# Plant the charges solo or as a pair

## Situation

You have up to three charges to plant on cell towers around the city. One character can do every tower, or you can switch and split them between Jason and Lucia.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-hidden-charges-split-charges.a | One character does it all | You run back to the van between towers. |  | Time, and the relationship boost |  |  |
| d-hidden-charges-split-charges.b | Split between Jason and Lucia | Switching characters puts you back at the van each time. | Faster, and a relationship boost |  |  |  |

## Recommendation

Split them. It's quicker and helps the relationship.

## Notes

The order of the towers doesn't matter. The east tower is right above the van, and the west tower has a parachute on the roof for the escape. Plant all three if you have them (ms-hidden-charges-all-three-towers).

## Research

- GTABase: using both characters is quicker and raises their relationship. It describes tower order and the parachute too, but with no differing effects.
- FinalBoss: the route is the player's choice, and the west route has an optional rooftop parachute.
- The relationship effect is single-source (GTABase), so `verified: false`.
- 2026-12-04 second-source pass: games.gg's choices guide: asking for help clears all three towers, improves the relationship and gives more time in the bank; going solo lowers the relationship and leaves one tower unfinished. Agrees with GTABase on the relationship effect, so `verified: true`. games.gg's extra claims (a relationship drop and an unfinished tower when solo) aren't in GTABase and aren't recorded.
