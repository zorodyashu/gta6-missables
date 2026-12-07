---
created: "2026-12-04T12:00"
type: gta-mission
id: m-steal-the-scooter
name: "Steal the Scooter"
chapter: ch01
order: 76
kind: side
requires: [m-get-shirleys-rum]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: encounter
trigger_hint: "Shirley calls out to Jason again about a day after the rum"
starts_from:
missable: true
opens_mission:
opens_when:
opens_chapter: ch01
opens_note: "About an in-game day after the rum errand is handed in"
closes_mission: m-tourist-trap
closes_when: start
closes_chapter: ch01
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/steal-the-scooter"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://ksgamingmedia.com/gta6/chapters/1/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://finalboss.io/gta-6-missables"
  - "https://beebom.com/gta-6-choices-consequences/"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
  - "https://powerpyx.com/gta-6-steal-the-scooter-walkthrough"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Steal the Scooter

## Summary

Shirley asks Jason to take a neighbor's scooter and bring it to her porch.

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

- The item record for this job is `ms-steal-the-scooter` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-steal-the-scooter`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-steal-the-scooter`.
- 2026-12-07: PowerPyx's mission page agrees: about a day after Get Shirley's Rum, Shirley calls Jason over again; Jason only; gone once Tourist Trap (Take Up Mattia's Offer) starts; no reward.
- Unlock: Get Shirley's Rum: Shirley calls out to Jason again about a day later, and the job is gone once Tourist Trap starts (GTABase, PowerPyx). Checked 2026-12-07.
