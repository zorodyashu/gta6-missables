---
created: "2026-12-04T12:00"
type: gta-mission
id: m-impounded-vehicle
name: "Impounded Vehicle"
chapter: ch02
order: 158
kind: side
requires: [m-coffee-break]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint:
starts_from:
missable: false
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
spoiler: minimal
verified: false
sources:
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Impounded Vehicle

## Summary

Get Lucia's car back from the Port Gellhorn police impound.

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

- The item record for this job is `ms-impounded-vehicle` (vault only: no source says it closes).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-impounded-vehicle`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-impounded-vehicle`.
- Unlock: Coffee Break (GamingProMax). Checked 2026-12-04.
