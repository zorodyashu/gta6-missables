---
created: "2026-12-04T12:00"
type: gta-mission
id: m-impounded-vehicle
name: "Impounded Vehicle"
chapter: ch02
order: 159
kind: side
requires: [m-breakfast-run]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "A car icon near the Port Gellhorn police station after Breakfast Run"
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
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/impounded-vehicle"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://gamerch.com/gta6/1034369"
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
- Order (2026-12-04, Backlog item 8): PowerPyx's list puts it after Hit Avery Pawn and Hit Kingpin Bowling, before Prepare for Vice City. Moved from 158 to 159 to make room for Hit Kingpin Bowling (158).
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. GTABase commenters report the car sometimes isn't at the impound; no permanent loss reported.
- 2026-12-05: Gamerch lists recovering the impounded car among the things to finish before Checking Out. One source; the fail state is still open (Backlog).
- Unlock: Breakfast Run: the car is impounded and a marker appears by the Port Gellhorn police station (GTABase). GamingProMax says Coffee Break, which comes right after; the earlier anchor is kept so it isn't hidden. Checked 2026-12-04. `requires` was [m-coffee-break].
