---
created: "2026-12-02T18:00"
type: gta-mission
id: m-honest-abe
name: "Honest Abe"
chapter: ch05
order: 60
kind: story
requires: [m-operation-savage-glory]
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
  - "https://www.gtabase.com/gta-6/missions/honest-abe"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Honest Abe

## Summary

Jason and Lucia negotiate a deal with Abe.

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
- Not in the Red Bull or Gfinity lists.
- Chapter 5 pass (2026-12-02): PowerPyx says it is a cutscene at Abe's Downtown office, triggered by leaving the penthouse after Operation Savage Glory, with no reward or choices. Full free roam returns after it.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Operation Savage Glory: the first time you leave the penthouse after it (GTABase). Checked 2026-12-03.
