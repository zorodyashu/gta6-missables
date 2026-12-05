---
created: "2026-12-02T18:00"
type: gta-mission
id: m-childs-play
name: "Child's Play"
chapter: ch04
order: 170
kind: story
requires: [m-fresh-evidence, m-party-hard]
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
  - "https://www.gtabase.com/gta-6/missions/childs-play"
  - "https://www.gtabase.com/gta-6/missions/bad-driver"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Child's Play

## Summary

Jason and Lucia go to rescue Andres's son Rafa from a cement factory.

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
- PowerPyx, FinalBoss, and Tech Nerdiness put Child's Play before Power Play. GTABase and the lean lists reverse them.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Fresh Evidence: Andrés calls (GTABase). GTABase's page also says it comes after every other Jason and Lucia mission before Power Play, and its Bad Driver! page has Party Hard before Power Play, so Party Hard is in `requires` too (added 2026-12-05, so Bad Driver!'s window can't close before it opens). Checked 2026-12-05.
