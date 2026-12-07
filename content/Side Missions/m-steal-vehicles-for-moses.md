---
created: "2026-12-04T18:00"
type: gta-mission
id: m-steal-vehicles-for-moses
name: "Steal Vehicles for Moses"
chapter: ch02
order: 115
missable: false
kind: side
requires: [m-daily-driver]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Moses sends the first car on his list after Daily Driver"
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
  - "https://www.gtabase.com/gta-6/strangers/steal-vehicles-for-moses"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-steal-vehicles-for-moses-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Steal Vehicles for Moses

## Summary

Moses, a chop shop owner in Port Gellhorn, sends you a list of six cars to steal and bring in one at a time.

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

- Also called: Moses' list, Moses deliveries.
- The reward car is recorded in `ms-moses-sultan` (vault only).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: unlocked after Daily Driver once Moses sends the first vehicle, either protagonist. Six cars in a fixed order, $18,610 in total plus condition bonuses. Nothing said about a deadline. GTABase's 100% guide counts each Moses delivery as an optional task.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Cars come one at a time in a fixed order (GTABase, PowerPyx https://www.powerpyx.com/gta-6-steal-vehicles-for-moses-walkthrough/). Moses still buys cars after the story (ledger C14).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Daily Driver, Moses gets in touch; either protagonist; six cars in a fixed order (Yosemite 1500, Futo, Hellion, Bandito, Vamos, Nightblade), $18,610 in base pay plus condition bonuses, delivered to his Port Gellhorn shop. No deadline or missable note, and nothing about registering cars or doing them before Checking Out. Two sources agree, so `verified: true`.
- Unlock: Daily Driver, then Moses sends the first car (GTABase, PowerPyx). Checked 2026-12-07.
