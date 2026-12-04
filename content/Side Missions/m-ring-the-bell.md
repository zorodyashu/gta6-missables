---
created: "2026-12-04T12:00"
type: gta-mission
id: m-ring-the-bell
name: "Ring the Bell!"
chapter: ch01
order: 176
kind: side
requires: [m-day-release]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Cal texts about meeting up for drinks"
starts_from:
missable: true
opens_mission: m-day-release
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission: m-swamped
closes_when: start
closes_chapter: ch01
closes_note: "Some players report it can still start after Swamped, up to Tourist Trap. Swamped is the cautious cutoff"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://ksgamingmedia.com/gta6/chapters/1/"
  - "https://beebom.com/gta-6-chapter-1-missable-items-activities/"
  - "https://game-checklists.com/gta6/guides/missables/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Ring the Bell!

## Summary

Cal texts Jason to meet him at the Rusty Anchor.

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

- The item record for this job is `ms-ring-the-bell` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-ring-the-bell`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-ring-the-bell`.
- Unlock: Day Release: Cal texts afterwards (KS Gaming Media, Beebom). Checked 2026-12-04.
