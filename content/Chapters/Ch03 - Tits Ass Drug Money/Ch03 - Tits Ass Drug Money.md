---
created: "2026-12-02T18:00"
type: gta-chapter
id: ch03
name: "Tits Ass Drug Money"
order: 3
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/3/"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
tags: [gta6, gta6/chapter]
---

# Tits Ass Drug Money

## Summary

The move to Vice City. Jason and Lucia take work from a new set of contacts, and some missions are locked to one character for the first time. A string of setup jobs builds toward the chapter's bank heist.

## Intro

It opens on the road into Vice City, and the pair base themselves at Jack of Hearts in Crosstown. Character switching is available throughout. Much of Vice City opens up, along with Jason-only and Lucia-only missions.

## Transition

**The Cartel Heist ends the chapter**, and one guide treats it as the point of no return. Afterwards the pair move into a hotel suite in Ocean Beach. No money reset is reported for this transition.

Before starting the heist, finish Bricked Up and any open Chapter 3 jobs and timed invitations. The last safe point is a separate manual save before the heist. One guide suggests making it before the planning-room meeting.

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

- **Chapter name:** Tech Nerdiness, Dexerto, and Beebom give "Tits Ass Drug Money". GTABase writes it "T**s Ass Drug Money". Red Bull uses "TADM, welcome to Vice City". The uncensored form is used for `name`.
- **Point of no return:** GTABase marks PNRs for Chapters 1, 2, 4, and 5 but not 3. FinalBoss names The Cartel Heist as Chapter 3's PNR. The flag on `m-the-cartel-heist` is single-source.
- **Order is loose:** This chapter has the most disagreement between sources. Records follow GTABase. Big conflicts:
  - South Leonida Real Estate is sixth in the lean lists but near the end in GTABase, PowerPyx, and Tech Nerdiness. Recorded late, `verified: false`.
  - Meet the Heders is early in GTABase and VGC but after Boobie Time in PowerPyx.
  - Caught Slipping and Ride or Die move around.
- **Mission count:** GTABase has 30 (recorded here). The lean lists have 26 to 28. PowerPyx and Beebom have 31.
- **Entries with no record:**
  - Encrypted Hard Drive, Raul's Next Job (PowerPyx, Beebom)
  - Meet Karim (Tech Nerdiness, PowerPyx; a Jason-only alternative alongside Crosstown Traffic)
  - Kitty Litter Labs (VGC, Gfinity; looks like a collectible set)
  - Spin on This (VGC only)
- **Name variants:**
  - Clonin' Keys, Makin' Gs is also listed as "Steal the Zorruso for Randy" and "Granforma Zorrusso".
  - Car Service is also listed as "Car Services".
- **Timed content:** Tech Nerdiness and FinalBoss flag Race Against Yago as a timed, missable invitation in this chapter. That's for the per-chapter pass.
- **Transition location:** Gfinity says the chapter starts at Jack of Hearts in Crosstown and ends with a move to a suite at the Y Hotel in Ocean Beach.
- **2026-12-02 missables pass.** 20 missables, 25 decisions, and 2 side-mission notes added (m-brother-to-brother, m-mall-rats).
- **Not recorded, and why:**
  - **The Cartel Heist approach or crew choice:** no source shows one.
  - **Kyle's Buddy? choice:** the Ch02 pass already has m-buddy and d-kyle-buddy-ending. GTABase lists Buddy? as Chapter 2, but says Kyle's text can come as late as mid Chapter 3.
  - **Andy's "decline the stranger at the door" (Cellerica) choice:** FinalBoss mentions it without naming the mission or the outcomes. Needs a source.
  - **Vice City Narcos card in the Ride or Die shoe store:** probably reachable in free roam.
  - **Yago's Elegy, Randy's Wish List, and the Kenton, Tyrone-lab, Papa Audacity, and Andy questlines:** not time-limited per Bloxodes and egamers.
  - **Y Hotel driveway WAiNK scan:** convenience, not missable.
- **Apartment and cars:** GTABase says owned cars parked in the Bayside covered spot are kept "for the rest of the chapter". Whether they carry into Chapter 4 isn't stated. Worth checking.
