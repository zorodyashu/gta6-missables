---
created: "2026-12-02T18:00"
type: gta-mission
id: m-vc-baby
name: "VC Baby"
chapter: ch05
order: 40
kind: story
requires: [m-taking-liberties]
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
  - "https://www.gtabase.com/gta-6/missions/vc-baby"
  - "https://www.gtabase.com/gta-6/missions/taking-liberties"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# VC Baby

## Summary

Mattia calls Jason and Lucia for help when Kat goes into labor.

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
- Chapter 5 pass (2026-12-02): Contains the help-or-refuse choice (`d-help-mattia`) and a timed hospital drive bonus (`ms-vc-baby-timed-drive-bonus`). PowerPyx lists its requirement as Taking Liberties, and says Operation Savage Glory needs both Doggie Bag and VC Baby. That suggests Doggie Bag and VC Baby may run in parallel rather than in sequence. `requires` was left unchanged.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Taking Liberties: opens together with Doggie Bag (GTABase). gta.wiki's infobox agrees on Taking Liberties (https://gta.wiki/wiki/VC_Baby). Checked 2026-12-05. `requires` was [m-doggie-bag], which came from list order.
