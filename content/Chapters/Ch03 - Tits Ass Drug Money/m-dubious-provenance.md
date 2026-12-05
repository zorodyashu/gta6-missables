---
created: "2026-12-02T18:00"
type: gta-mission
id: m-dubious-provenance
name: "Dubious Provenance"
chapter: ch03
order: 40
kind: story
requires: [m-dealers-choice]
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.videogameschronicle.com/guide/gta-6-dubious-provenance-walkthrough-should-you-trust-halifax/"
  - "in-game"
  - "https://www.gtabase.com/gta-6/missions/dubious-provenance"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Dubious Provenance

## Summary

Jason and Lucia take the statue to an antique store in Capri to find out what it really is.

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
- VGC's guide title says it contains a choice.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 prerequisite fix: it opens after Dealer's Choice, not Meet the Heders. VGC's walkthrough says it becomes available after Dealer's Choice, and the owner saw it in game with Meet the Heders not done. GTABase's page states no prerequisite. The old value came from the first pass treating Chapter 3 as one straight line in list order.
- Unlock: Dealer's Choice (VGC, and seen in game). gta.wiki's infobox agrees (https://gta.wiki/wiki/Dubious_Provenance). Checked 2026-12-05.
