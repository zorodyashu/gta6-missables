---
created: "2026-12-04T12:00"
type: gta-mission
id: m-its-a-date
name: "It's a Date!"
chapter: ch04
order: 55
kind: side
requires: [m-heavy-lifting]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "Marked on the map after Heavy Lifting"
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
  - "https://www.powerpyx.com/gta-6-its-a-date-walkthrough/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.powerpyx.com/gta-6-making-gainz-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# It's a Date!

## Summary

Jason and Lucia meet for a drink at a bar in Stockyard.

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

- The item record for this job is `ms-its-a-date` (vault only: no source says it closes).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-its-a-date`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-its-a-date`.
- Fail state (2026-12-04): no loss found. PowerPyx says doing it or not has no consequence. No source says what failing it does.
- Unlock: Heavy Lifting: marked automatically afterwards (PowerPyx). Checked 2026-12-04.
