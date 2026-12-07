---
created: "2026-12-04T18:00"
type: gta-mission
id: m-scarlet-sun
name: "Scarlet Sun (Aura Reading)"
chapter: ch02
order: 240
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Get an aura reading at Scarlet Sun's roadside stand, then wait a few days for her text"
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
  - "https://www.gtabase.com/gta-6/strangers/scarlet-sun"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-scarlet-sun-return-to-scarlet-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Scarlet Sun (Aura Reading)

## Summary

A roadside psychic invites you back for a free ritual to meet your guardian angel.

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

- Also called: Scarlet, the aura reading, the psychic.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 2 (the ledger had Chapter 1), either protagonist. Get a reading at her stand, usually in Grayson, then her text comes a few in-game days later. No reward beyond about $30 from her tip jar.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: get an aura reading at Scarlet's stand on Grayson's main road, then her message comes a few in-game days later; either protagonist, alone; no reward beyond $30 from her tip jar. PowerPyx says any chapter. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: no mission. An aura reading at her stand, then her message a few in-game days later (GTABase, PowerPyx). Checked 2026-12-07.
