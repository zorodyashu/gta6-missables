---
created: "2026-12-04T12:00"
type: gta-mission
id: m-get-shirleys-rum
name: "Get Shirley's Rum"
chapter: ch01
order: 75
kind: side
requires: [m-gear-up, m-lab-fees, m-just-a-scratch, m-unwanted-attention]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: encounter
trigger_hint: "A neighbor calls out to Jason near the house"
starts_from:
missable: true
opens_mission: m-unwanted-attention
opens_when: complete
opens_chapter: ch01
opens_note: "Once Pipework appears on the map"
closes_mission: m-tourist-trap
closes_when: start
closes_chapter: ch01
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.powerpyx.com/gta-6-get-shirleys-rum-walkthrough/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://ksgamingmedia.com/gta6/chapters/1/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://finalboss.io/gta-6-missables"
  - "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Get Shirley's Rum

## Summary

Jason's next-door neighbor asks him to fetch her a bottle of rum.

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

- The item record for this job is `ms-shirleys-rum` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-shirleys-rum`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-shirleys-rum`.
- Unlock: Shirley first appears once Pipework is on the map, which PowerPyx says comes after Gear Up, Lab Fees, Just a Scratch and Unwanted Attention, so `requires` matches Pipework's. GTABase's own page (https://www.gtabase.com/gta-6/missions/get-shirleys-rum) names the same four missions: Shirley calls Jason near her house once Pipework opens, and the job is gone once Tourist Trap starts. Checked 2026-12-05. `requires` was [m-gone-fishing] until Pipework's unlock was found.
