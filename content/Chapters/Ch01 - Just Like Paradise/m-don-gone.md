---
created: "2026-12-02T18:00"
type: gta-mission
id: m-don-gone
name: "Don Gone"
chapter: ch01
order: 210
kind: story
requires: [m-swamped]
protagonist: jason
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/don-gone"
  - "https://www.videogameschronicle.com/guide/gta-6-don-gone-mission-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Don Gone

## Summary

Brian sends Jason to clear out Donnie's trailer in Key Lento.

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
- Red Bull hides this mission name as a spoiler, so it's set to standard. PowerPyx lists a step called Donnie's Lost Drugs between Don Gone and Recalibration. No other source has it, so it has no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: starts automatically right after Swamped (PowerPyx mission page, https://www.powerpyx.com/gta-6-don-gone-head-to-donnies-trailer-walkthrough/). GamesFuze agrees (https://gamesfuze.com/gta-6-wiki/missions/don-gone/). Checked 2026-12-05.
