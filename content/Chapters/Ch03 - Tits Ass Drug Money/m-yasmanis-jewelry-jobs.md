---
created: "2026-12-02T18:00"
type: gta-mission
id: m-yasmanis-jewelry-jobs
name: "Yasmani's Jewelry Jobs"
chapter: ch03
order: 130
kind: story
requires: [m-boobie-time]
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
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/yasmanis-jewelry-jobs"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Yasmani's Jewelry Jobs

## Summary

Rob a run of jewelry stores around Vice City and sell the haul to Yasmani.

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
- It has four parts: three store hits (Richardson Jewelry, Donovan Banks and Co, Casa de Empeno) and a sale to Yasmani. Not in the lean lists.
- 2026-12-02 missables pass: GTABase says to hand the first item to Yasmani right away to get the Snap Gun, which makes the other two stores easier. Casa de Empeno has no back door, so do it first. Stolen loot is lost if you die or are arrested before selling it. The Snap Gun isn't recorded as missable, because no source says you can't get it later.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Boobie Time: Yasmani gets in touch (GTABase). Checked 2026-12-03.
