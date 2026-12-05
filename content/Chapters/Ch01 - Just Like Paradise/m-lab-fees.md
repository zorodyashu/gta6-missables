---
created: "2026-12-02T18:00"
type: gta-mission
id: m-lab-fees
name: "Lab Fees"
chapter: ch01
order: 40
kind: story
requires: [m-gone-fishing]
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
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/lab-fees"
  - "https://www.videogameschronicle.com/guide/gta-6-lab-fees-mission-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Lab Fees

## Summary

Jason collects Brian's rent from a Keys gift shop that's hiding more than souvenirs.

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
- Order of the early errands varies. PowerPyx and Tech Nerdiness: Gear Up, Lab Fees, Just a Scratch, Unwanted Attention, Pipework. VGC, Dexerto, Red Bull, Gfinity, KS: Gear Up, Just a Scratch, Lab Fees, Unwanted Attention, Pipework. GTABase: Gear Up, Unwanted Attention, Lab Fees, Pipework, Just a Scratch. KS Gaming Media says early jobs can come in a different order, so these are probably open at the same time.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: opens after Gone Fishing (PowerPyx mission page, https://www.powerpyx.com/gta-6-lab-fees-collect-brians-rent-walkthrough/; GamesFuze wiki, https://gamesfuze.com/gta-6-wiki/missions/lab-fees/). Beebom (https://beebom.com/gta-6-lab-fees-mission/) instead says Brian calls once Gear Up is done; two sources against one, so it stays at Gone Fishing. VGC's Lab Fees page (https://www.videogameschronicle.com/guide/gta-6-lab-fees-mission-walkthrough/) names no prerequisite. Checked 2026-12-04. `requires` was [m-gear-up] from list order until 2026-12-03.
