---
created: "2026-12-04T12:00"
type: gta-mission
id: m-hit-avery-pawn
name: "Hit Avery Pawn"
chapter: ch02
order: 157
kind: side
requires: [m-coffee-break]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "One of the jobs marked on the map after Coffee Break"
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
  - "https://www.gtabase.com/gta-6/missions/hit-avery-pawn"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Hit Avery Pawn

## Summary

Rob a pawn shop in Port Gellhorn and fence the loot.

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

- The item record for this job is `ms-hit-avery-pawn` (vault only: no source says it closes).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-hit-avery-pawn`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-hit-avery-pawn`.
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. Fleeing early only means less loot (GTABase).
- Unlock: Coffee Break: one of four jobs marked after it (GTABase). Checked 2026-12-04.
