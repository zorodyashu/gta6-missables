---
created: "2026-12-04T18:00"
type: gta-mission
id: m-mansion-thrax
name: "Mansion Thrax"
chapter: ch03
order: 183
missable: false
kind: side
requires: [m-randys-wish-list, m-dale-mamba]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Randy calls about a day after the last car on his list"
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
  - "https://www.gtabase.com/gta-6/strangers/mansion-thrax"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Mansion Thrax

## Summary

Randy calls about a Thrax parked at a spa on Dalton Island.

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

- Also called: Randy's third mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after every Wish List car and Dale Mamba, Randy calls about a day later. $31,510.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- Unlock: Randy's Wish List (all 15) and Dale Mamba, then Randy's call (GTABase). Checked 2026-12-04.
