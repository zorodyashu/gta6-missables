---
created: "2026-12-02T18:00"
type: gta-mission
id: m-power-play
name: "Power Play"
chapter: ch04
order: 180
kind: story
requires: [m-childs-play]
protagonist: lucia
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
  - "https://www.gtabase.com/gta-6/missions/power-play"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Power Play

## Summary

VCIA Takedown setup: Lucia helps Kordell's crew on a job and gathers intel on their plan.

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
- Protagonist conflict. PowerPyx, Tech Nerdiness, and FinalBoss say Lucia. GTABase shows both. FinalBoss's missables guide says to find Felipe before Power Play.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-11: Title update (Dec 8): fixes being unable to photograph the objective items or flip the whiteboard (NiaDB patch notes, https://meowdb.com/gta6/patch-notes; Playday, https://playday.one/2026/12/08/new-gta-6-title-update-fixes-multiple-mission-progression-bugs/).
- Unlock: Child's Play (GTABase). gta.wiki's infobox agrees (https://gta.wiki/wiki/Power_Play). Checked 2026-12-05.
