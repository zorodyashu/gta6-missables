---
created: "2026-12-02T18:00"
type: gta-mission
id: m-slam-dunk
name: "Slam Dunk"
chapter: ch02
order: 130
kind: story
requires: [m-painkiller-supplier]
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/slam-dunk"
  - "https://www.gtabase.com/gta-6/missions/painkiller-supplier"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Slam Dunk

## Summary

Lucia goes to Dunk's trailer and joins his plan to get stronger painkillers for Jason.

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
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Painkiller Supplier: Dunk's second call (GTABase). GamesFuze agrees: Dunk calls after Painkiller Supplier (https://gamesfuze.com/gta-6-wiki/missions/slam-dunk/). Checked 2026-12-05. `requires` was [m-behind-on-payments], which came from list order.
