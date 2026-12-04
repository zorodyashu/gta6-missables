---
created: "2026-12-02T18:00"
type: gta-mission
id: m-afternoon-delight
name: "Afternoon Delight"
chapter: ch02
order: 170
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/afternoon-delight"
  - "https://www.videogameschronicle.com/guide/gta-6-coffee-break-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Afternoon Delight

## Summary

Vicki helps Jason and Lucia rob her boss at Delights Cabaret on ladies' night.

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
- VGC lists Thrillbillies and Twist Wrist, Smash, Grab between Afternoon Delight and Checking Out. No other list has them as story missions, so they're probably side content and have no record. FinalBoss says to finish Afternoon Delight before Checking Out.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Coffee Break: Vicki calls some time after (GTABase; VGC lists it next). Checked 2026-12-03. `requires` was [m-prepare-for-vice-city], which came from list order.
