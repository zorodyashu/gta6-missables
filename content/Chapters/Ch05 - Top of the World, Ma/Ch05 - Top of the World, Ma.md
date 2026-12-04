---
created: "2026-12-02T18:00"
type: gta-chapter
id: ch05
name: "Top of the World, Ma"
order: 5
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://ksgamingmedia.com/gta6/chapters/5/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://finalboss.io/gta-6-missables"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
tags: [gta6, gta6/chapter]
---

# Top of the World, Ma

## Summary

The final and shortest chapter. Jason and Lucia work together through a last stretch of jobs, settle their business with their lawyer, and head into the ending.

## Intro

It begins when Bird in the Hand appears, once control returns after the end of Chapter 4. Locations include a penthouse, the Coast Guard and air station sites, and the port. Abe's second fee comes up late in the chapter, so bring cash.

## Transition

**Unfinished Business is the point of no return.** After it, the ending is shaped by choices in the last two missions. The finale reportedly lets you postpone it for more free roam, and free roam returns after the credits.

There are two last safe points: a separate manual save before Unfinished Business, and another before confirming the finale, if you want to see other ending choices.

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

- **Chapter name:** "Top of the World, Ma" per Tech Nerdiness, Red Bull, and Beebom.
- **Point of no return:** Only GTABase marks one: Unfinished Business, CHAPTER 5 POINT OF NO RETURN. GTABase says the ending depends on choices in Protective Custody and The End of the Road.
- **Finale:** KS Gaming Media's Chapter 5 hub says the finale has a Postpone choice and free roam returns after the credits. FinalBoss's missables guide says there's no separate collectible cutoff and most of the game stays open after the story.
- **Mission count:** The lean lists (Red Bull, Gfinity) have 7 and leave out Honest Abe and Unfinished Business. GTABase, PowerPyx, Tech Nerdiness, and Beebom have 9. PowerPyx and Beebom add Pay Abe's Fee, recorded as `kind: other` (`m-pay-abes-fee-ch5`). PowerPyx also lists an "Endings" entry, which has no record.
- **Order:** Red Bull and Gfinity put VC Baby before Doggie Bag. GTABase, PowerPyx, and Tech Nerdiness put Doggie Bag first, and these records follow them.
- **Protagonist:** GTABase shows both characters for every Chapter 5 mission.
- **Locations:** Gfinity lists a penthouse, Coast Guard HQ, the air station, and the port.
