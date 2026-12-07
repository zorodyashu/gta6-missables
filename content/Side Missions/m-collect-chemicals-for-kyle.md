---
created: "2026-12-02T19:00"
type: gta-mission
id: m-collect-chemicals-for-kyle
name: "Collect Chemicals for Kyle"
chapter: ch02
order: 210
missable: false
kind: side
requires: [m-check-out-mckittrick-farm]
protagonist: any
point_of_no_return: false
replayable: no
trigger: text
trigger_hint: "Kyle texts about a day after the farm visit"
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
  - "https://finalboss.io/gta-6-kyle-questline"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-collect-chemicals-for-kyle-pay-or-steal/"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.gtabase.com/gta-6/strangers/collect-chemicals-for-kyle"
  - "https://www.powerpyx.com/gta-6-collect-chemicals-for-kyle-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Collect Chemicals for Kyle

## Summary

Kyle sends you to pick up a van of chemicals from a gang compound in Leonard County and bring it back to his barn.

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

Pays $1,000. Kyle also offers a mutated strawberry that gives a temporary stat boost.

## Research

- Unlocks by Kyle's text about an in-game day after the farm job (FinalBoss, games.gg). Either protagonist (games.gg).
- Contains d-kyle-chemicals-payment.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Refusing or haggling too hard starts a gunfight and a chase, not a failure (GTABase, PowerPyx https://www.powerpyx.com/gta-6-collect-chemicals-for-kyle-walkthrough/). The strawberry is the one loss, already in `ms-kyles-strawberry`.
- 2026-12-07: PowerPyx's mission page agrees: finish Check Out McKittrick Farm, then Kyle texts about an in-game day later; either protagonist; pays $1,000 plus the strawberries.
- Unlock: Check Out McKittrick Farm, then Kyle texts about a day later (GTABase, PowerPyx). Checked 2026-12-07.
