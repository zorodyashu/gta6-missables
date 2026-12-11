---
created: "2026-12-02T18:00"
type: gta-mission
id: m-fully-catered
name: "Fully Catered"
chapter: ch04
order: 220
kind: story
requires: [m-power-play]
protagonist: any
point_of_no_return: false
replayable: no
trigger:
trigger_hint:
starts_from:
missable:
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
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gtabase.com/gta-6/missions/fully-catered"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Fully Catered

## Summary

VCIA Takedown setup: Jason and Lucia steal an airport catering truck.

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

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- PowerPyx and FinalBoss then list a Heist Plans in Place step, which has no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-11: Title updates: the Nov 30 notes say to restart the game if it shows twice in the mission list; the Dec 8 notes fix the duplicate and the crash on completion (NiaDB patch notes, https://meowdb.com/gta6/patch-notes; Kursiv; Playday). Sources disagree on which update carries the fix.
- Unlock: Power Play: Raul calls. It usually shows up a little after Close Surveillance and Delivery Method (GTABase). Checked 2026-12-03. `requires` was [m-team-building], which came from list order.
