---
created: "2026-12-02T18:00"
type: gta-chapter
id: ch02
name: "Paradise Lost"
order: 2
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.videogameschronicle.com/guide/gta-6-chapter-1-warning-read-this-before-finishing-chapter-1-of-gta-6/"
  - "https://www.magicgameworld.com/gta-6-checking-out-walkthrough-chapter-2-point-of-no-return/"
  - "https://ksgamingmedia.com/gta6/chapters/2/"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
  - "https://finalboss.io/gta-6-missables"
tags: [gta6, gta6/chapter]
---

# Paradise Lost

## Summary

Lucia carries this chapter in Port Gellhorn while Jason is laid up. She works odd jobs out of a cheap motel, keeps the room paid for, and saves toward a move to Vice City.

## Intro

You start at the Starlet Motel in Port Gellhorn, Kelly County, playing as Lucia, with no money left over from Chapter 1. Free roam as both characters is limited for the first few hours. Switching between Jason and Lucia opens at Coffee Break. Key Lento can be visited again after a few hours. One source (unconfirmed) mentions a $5,000 lockbox at Jason's old house.

## Transition

**Checking Out is the point of no return.** To start it you need the other Chapter 2 missions done and $15,000 saved (the Prepare for Vice City step). Once it starts, the Starlet Motel stops being your home and anything left there is out of reach. Port Gellhorn itself can still be visited later. No money reset is reported for this transition.

The last safe point is a separate manual save before Checking Out, with the motel pickups and any open Port Gellhorn jobs done first.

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

- **Chapter name:** "Paradise Lost" per Tech Nerdiness, Red Bull, and Beebom.
- **Mission count:** The lean lists have 11. GTABase, PowerPyx, and Beebom have 18, adding short objectives: Take Care of Jason (GTABase: Play Nurse), Overnight Charges, New Look, How Do I Look?, Painkiller Supplier (GTABase: Got Pills?), Behind on Payments, and Prepare for Vice City. All 18 are recorded. Tech Nerdiness describes most of the extras as short objectives between missions.
- **Cash gates:** Behind on Payments involves a $900 motel debt (GTABase). Prepare for Vice City requires $15,000 (GTABase, Magic Game World).
- **Possible side content:** VGC's hub lists Thrillbillies and Twist Wrist, Smash, Grab before Checking Out. No other source has them in the story list, so they have no records. The per-chapter pass should check whether either one gates Checking Out.
- **Order conflict:** PowerPyx puts Ambulance Chaser much later (after Painkiller Supplier). GTABase and the lean lists put it second. These records follow GTABase.
- **Protagonist:** GTABase shows Lucia for every mission up to Breakfast Run, and both characters from Coffee Break on.
- **Chapter start:** VGC's Chapter 1 warning says free roam as both characters is unavailable for several hours in Chapter 2. Gfinity puts the chapter's start at a Port Gellhorn motel in Kelly County.
