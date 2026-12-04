---
created: "2026-12-02T18:00"
type: gta-chapter
id: ch01
name: "Just Like Paradise"
order: 1
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1-mission-list/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://gurugamer.com/pc-console/how-to-keep-your-money-when-chapter-1-ends-in-gta-6-27606"
  - "https://www.gtabase.com/gta-6/articles/how-to-keep-your-money-safe-in-gta-6"
  - "https://www.videogameschronicle.com/guide/gta-6-chapter-1-warning-read-this-before-finishing-chapter-1-of-gta-6/"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
tags: [gta6, gta6/chapter]
---

# Just Like Paradise

## Summary

The opening chapter. After a short Prologue as Lucia, you play mostly as Jason around the Leonida Keys. He picks up odd jobs from locals, opens a BuckMe bank account, and the chapter builds toward Lucia's release from prison.

## Intro

It starts with the Prologue, then moves to Jason's home base in Key Lento. The early map covers the Keys, Pelican Valley, Hamlet, and Grassrivers. BuckMe banking (checking and Family Savings) opens with the Buck Me mission. Lucia becomes playable again in the closing stretch.

## Transition

**Tourist Trap is the point of no return.** Starting it runs straight through the last three missions with no free roam until Chapter 2. On the way out you lose:

- pocket cash
- the BuckMe checking balance
- the floor stash in Jason's house
- the Key Lento house itself
- personal vehicles, including Ultimate Edition cars

What carries over: Family Savings (up to the $5,000 goal), weapons, clothing and tattoos, and the Jason and Lucia relationship level.

Pocket cash is reportedly lost as early as the start of **Recalibration**, so put spare cash into Family Savings before then. The last safe point is a separate manual save before Recalibration. One source (unconfirmed) says a $5,000 lockbox can be recovered from Jason's old house once Chapter 2 starts.

## Missions

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Mission", order, kind, requires, protagonist, point_of_no_return AS "PNR", replayable
FROM -"_templates"
WHERE type = "gta-mission" AND chapter = this.id
SORT order ASC
```

## Opens Here

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, tracking, severity, closes_chapter AS "Closes in", closes_mission AS "Before", closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND opens_chapter = this.id
SORT severity ASC, id ASC
```

## Closes Here

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, opens_chapter AS "Opened in", closes_mission AS "Before", closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_chapter = this.id
SORT closes_mission ASC
```

## Decisions

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", mission, impact, timed, affects, reversible, verified
FROM -"_templates"
WHERE type = "gta-decision" AND chapter = this.id
SORT mission ASC
```

## Notes

## Research

- **Chapter name:** "Just Like Paradise" per Tech Nerdiness, Red Bull, and Beebom.
- **Prologue:** GTABase and PowerPyx treat the Prologue as a separate section before Chapter 1. Every other list counts it as Chapter 1's first mission. It's filed here as `m-prologue` (order 10).
- **Mission count:** The lean lists (VGC, Dexerto, Red Bull, Gfinity, KS Gaming Media) have 22 missions. GTABase, PowerPyx, and Beebom add the objectives Deposit Cash Into BuckMe, Save for the Future, and Building a Life, which are included here (25 records). PowerPyx also lists Donnie's Lost Drugs after Don Gone. It's single-source, so it has no record.
- **Order:** Records follow GTABase and PowerPyx order, which mostly agree. The lean lists swap a few pairs: Buck Me before Clean Up After Donnie, and Clear Skies before Day Release. The opening errands (Lab Fees, Just a Scratch, Unwanted Attention, Pipework) come in a different order on every site. KS Gaming Media says they can be done in any order.
- **Point of no return:** Recalibration vs Tourist Trap. GTABase, KeenGamer, VGC, and GuruGamer all name Tourist Trap. GTABase's money guide and GuruGamer also say pocket cash carried into Recalibration is lost, so both are flagged PNR. The chapter's end mission is Tourist Trap (the last PNR). VGC says starting Tourist Trap is the trigger. FinalBoss says accepting it is.
- **Locations:** Gfinity lists Chapter 1 areas as the Keys, Pelican Valley, Hamlet, Grassrivers, Vice City Hospital, and Kelly County.
