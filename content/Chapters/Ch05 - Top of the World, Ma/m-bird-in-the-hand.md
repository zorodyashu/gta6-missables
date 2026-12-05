---
created: "2026-12-02T18:00"
type: gta-mission
id: m-bird-in-the-hand
name: "Bird in the Hand"
chapter: ch05
order: 10
kind: story
requires: [m-starting-from-zero]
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
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/gta-6/missions/bird-in-the-hand"
  - "https://www.gtabase.com/gta-6/missions/starting-from-zero"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Bird in the Hand

## Summary

Jason and Lucia boost a new ride, a helicopter from the Mile Zero Air Station, as a new job gets going.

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
- FinalBoss says it may appear once control returns after Starting From Zero.
- Chapter 5 pass (2026-12-02): PowerPyx and GTABase both say reaching the roof hatch undetected earns the Professional bonus (`ms-bird-in-the-hand-undetected-bonus`). PowerPyx says it starts right after Starting From Zero, and the penthouse becomes home base from here. No choices.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Starting From Zero: begins right after (GTABase). gta.wiki agrees and calls it a direct continuation (https://gta.wiki/wiki/Bird_in_the_Hand). Checked 2026-12-05.
