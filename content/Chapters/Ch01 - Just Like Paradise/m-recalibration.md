---
created: "2026-12-02T18:00"
type: gta-mission
id: m-recalibration
name: "Recalibration"
chapter: ch01
order: 220
kind: story
requires: [m-don-gone]
protagonist: jason
point_of_no_return: true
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/articles/how-to-keep-your-money-safe-in-gta-6"
  - "https://gurugamer.com/pc-console/how-to-keep-your-money-when-chapter-1-ends-in-gta-6-27606"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://www.gtabase.com/gta-6/missions/recalibration"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Recalibration

## Summary

Jason and Lucia take Cal out fishing to lift his spirits.

## Point of No Return

Pocket cash you're carrying when this mission starts is lost, so bank or spend it first. Make a separate manual save before starting it, since story missions can't be replayed.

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

- It's the last mission before the run to the end of the chapter. (Moved from the summary on 2026-12-02.)

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- GTABase's money guide and GuruGamer both say pocket cash carried into Recalibration is lost. GuruGamer also calls Tourist Trap the point of no return and doesn't reconcile the two. KeenGamer and KS Gaming Media recommend a separate save before Recalibration. VGC's walkthrough hub puts its point-of-no-return warning right after this mission.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Don Gone, plus Donnie's lost drugs: Lucia calls during or after both (GTABase). GamesFuze agrees on both, without mentioning the call (https://gamesfuze.com/gta-6-wiki/missions/recalibration/). Checked 2026-12-05.
