---
created: "2026-12-02T18:00"
type: gta-mission
id: m-headliners
name: "Headliners"
chapter: ch04
order: 230
kind: story
requires: [m-close-surveillance, m-delivery-method, m-team-building, m-fully-catered]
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
  - "https://www.gtabase.com/gta-6/missions/headliners"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Headliners

## Summary

Jason and Lucia help set up the Real Dimez's headline set at VYB's launch party.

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
- PowerPyx, FinalBoss, and Tech Nerdiness put it after Fully Catered. GTABase and the lean lists put it earlier, after Child's Play.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: once the VCIA Takedown setup jobs are done, Dre'Quan gets in touch (GTABase). `requires` lists the four setup jobs that follow Power Play. gta.wiki's infobox names the same four plus Fresh Evidence, which already comes before them through Child's Play (https://gta.wiki/wiki/Headliners). Checked 2026-12-05. `requires` was [m-fully-catered], which came from list order.
