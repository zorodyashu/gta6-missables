---
created: "2026-12-03T09:00"
type: gta-mission
id: m-climbing-the-cellerichain
name: "Climbing the Cellerichain"
chapter: ch03
order: 177
missable: false
kind: side
requires: [m-car-service]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Andy calls Lucia during Chapter 3"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/climbing-the-cellerichain"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Climbing the Cellerichain

## Summary

Lucia's friend Andy, now selling for a lifestyle company, asks her to run a few deliveries.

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

- Also called: Andy's first mission, Cellerica, the MLM mission.
- First of Andy's five missions (Lucia only). The strand ends with Puff Puff Pass and the Road to Rehabilitation trophy, which doesn't count toward Strangers & Freaks.
- Rewards: Pure Manifestick and a Cellerica Cap.

## Research

- GTABase: Chapter 3, Lucia only. Andy calls, usually after Mami Knows Best and Car Service, then texts her Belville address. Three deliveries (Waning Sands, North Vice City, Ambrosia), returning to Andy each time. Rewards Pure Manifestick and Cellerica Cap. At the Ambrosia drop, a man claims to be the homeowner (d-cellerichain-package).
- GameSpot: Andy's strand begins in Chapter 3 at a house in Belville.
- `requires: [m-car-service]` from GTABase's "usually after". Nothing in the strand is reported as missable; this record exists because of the decision. `verified: false` (the choice is single-source).
- Found in the 2026-12-03 Strangers & Freaks sweep. See [[GTA 6 Coverage Ledger]].
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- Unlock: no hard prerequisite. Andy calls Lucia in Chapter 3, usually after Mami Knows Best and Car Service (GTABase). Checked 2026-12-03.
