---
created: "2026-12-02T18:00"
type: gta-mission
id: m-lawyer-up
name: "Lawyer Up"
chapter: ch04
order: 40
kind: story
requires: [m-pool-day]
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
  - "https://www.gtabase.com/gta-6/missions/lawyer-up"
  - "https://www.videogameschronicle.com/guide/gta-6-lawyer-up-mission-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Lawyer Up

## Summary

Jason and Lucia meet lawyer Abe Gonzalez, who offers to help with their legal trouble in exchange for a favor.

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
- Beebom and Tech Nerdiness list It's a Date! after Lawyer Up. PowerPyx, GTABase, and FinalBoss don't, so it has no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-05: Pay Abe's Fee ($75,000) is part of this mission. The separate record `m-pay-abes-fee-ch4` was retired, per the owner.
- Unlock: Pool Day, then Valentina calls (GTABase, VGC). Checked 2026-12-03. `requires` was [m-company-cars], which came from list order.
