---
created: "2026-12-02T18:00"
type: gta-mission
id: m-prepare-for-vice-city
name: "Prepare for Vice City"
chapter: ch02
order: 160
kind: story
requires: [m-coffee-break]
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
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.magicgameworld.com/gta-6-checking-out-walkthrough-chapter-2-point-of-no-return/"
  - "https://www.gtabase.com/gta-6/missions/prepare-for-vice-city"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Prepare for Vice City

## Summary

Make at least $15,000 while Dre'Quan sorts out a place to stay in Vice City.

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
- A cash gate. GTABase says it needs at least $15,000, and Magic Game World says Checking Out needs the same. Tech Nerdiness calls it a short objective. Not in the lean lists.
- Ch02 research pass (2026-12-02): no source says the $15,000 is deducted. PowerPyx and GameWith describe it as a threshold. See ms-save-15000-for-the-move.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: not stated as a mission. It needs $15,000 in BuckMe and the other pending Chapter 2 missions (GTABase). Unconfirmed. Checked 2026-12-03. Re-checked 2026-12-04: GTABase says the $15,000 plus "the other pending Chapter 2 missions", without naming them. Reading that as every leaf story mission would hide it behind seven missions, so the Coffee Break anchor stays.
