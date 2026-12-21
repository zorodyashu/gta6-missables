---
created: "2026-12-02T18:00"
type: gta-mission
id: m-starting-from-zero
name: "Starting From Zero"
chapter: ch04
order: 270
kind: story
requires: [m-sunset]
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
spoiler: standard
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
  - "https://www.gtabase.com/gta-6/missions/starting-from-zero"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Starting From Zero

## Summary

With their accounts frozen, Jason and Lucia collect the hard drive and the statue and follow a lead from Mattia.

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
- Red Bull hides this name as a spoiler, so it's set to standard. Gfinity says the couple's bank accounts are frozen during this mission. No second source confirms it.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-20 (missables sweep): TechWiser lists a relationship talk in this mission (stay together or split, with splitting said to lock the couple's relationship at its lowest tier for good). One site only, and GTABase ties the break-up to the relationship level (see [[m-protective-custody]]). Hub Open Questions. TechWiser, Beatcop and Roonby also list an answer-Giorgio prompt with no effect: [[d-giorgio-question]].
- 2026-12-15: second and third sources for the frozen accounts: Beebom's Chapter 4 missables page (from picking up the Sunset note) and NiaDB (until after Operation Savage Glory). VGC says Sunset leads straight into this mission.
- Unlock: Sunset: starts as soon as it ends (GTABase). Checked 2026-12-03.
