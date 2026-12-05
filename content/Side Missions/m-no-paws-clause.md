---
created: "2026-12-02T22:30"
type: gta-mission
id: m-no-paws-clause
name: "No Paws Clause"
chapter: ch03
order: 176
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: encounter
trigger_hint: "A random night encounter on Miramar Drive"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/no-paws-clause"
  - "https://www.gtabase.com/gta-6/weapons/furry-dw-9"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# No Paws Clause

## Summary

A man in a fox costume is cornered by the police in Crosstown, and he needs a ride.

## Point of No Return

## Closes at This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_mission = this.id
SORT severity ASC
```

## Decisions in This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", moment, impact, timed, reversible
FROM -"_templates"
WHERE type = "gta-decision" AND mission = this.id
```

## Notes

- Also called: the furry mission, Chase, the fox-costume guy.
- It's a random night-time encounter, from Chapter 3 on. See ms-furry-dw-9 for how to trigger it and what to do.
- Afterwards, the furries' hideout on Starfish Island keeps an armory of weapons, ammo and armor you can use.

## Research

- GTABase: Chapter 3 Strangers & Freaks mission, giver Chase, Lucia or Jason. Random encounter, about 9 PM to 4 AM, on Miramar Drive in Crosstown (some players found it in Bayside, east of Jack of Hearts). Offer the ride quickly, or the police shoot him. You get 3 stars, hide in a parking garage, then drive the group's van to their Starfish Island hideout. The reward is a choice: the Furry DW-9 or $15,000.
- `order: 176` places it beside the other Chapter 3 side content. It can happen any time from Chapter 3 on.
- This record exists because the mission contains a decision: d-no-paws-clause-reward.
- Found in the 2026-12-02 catalogue sweep. See [[Coverage Gap Analysis 2026-12-02]].
- Fail state (2026-12-04): can be lost. GTABase: if you wait too long or drive off, the police shoot Chase and the mission is gone. Already warned by `ms-furry-dw-9` (look out), so no second warning was added. What failing it later does isn't stated.
- Unlock: no mission. A random night encounter on Miramar Drive from Chapter 3 on (GTABase). Checked 2026-12-03.
