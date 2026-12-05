---
created: "2026-12-02T18:00"
type: gta-mission
id: m-doggie-bag
name: "Doggie Bag"
chapter: ch05
order: 30
kind: story
requires: [m-taking-liberties]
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
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/gta-6/missions/doggie-bag"
  - "https://www.gtabase.com/gta-6/missions/taking-liberties"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Doggie Bag

## Summary

Jason and Lucia meet Vinny and steal the Coast Guard's drug-sniffing dog to hunt for contraband.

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
- GTABase, PowerPyx, and Tech Nerdiness put Doggie Bag before VC Baby. Red Bull and Gfinity reverse them.
- Chapter 5 pass (2026-12-02): Optional cash behind the blue Storage door, opened with the Snap Gun (`ms-doggie-bag-storage-room-cash`). Confirmed by PowerPyx and GTABase. No choices.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Taking Liberties: opens together with VC Baby (GTABase). gta.wiki's infobox agrees on Taking Liberties (https://gta.wiki/wiki/Doggie_Bag). Checked 2026-12-05.
