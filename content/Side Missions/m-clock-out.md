---
created: "2026-12-04T12:00"
type: gta-mission
id: m-clock-out
name: "Clock Out"
chapter: ch01
order: 175
kind: side
requires: [m-day-release]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Lucia calls Jason asking for a ride"
starts_from:
missable: true
opens_mission: m-day-release
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission:
closes_when:
closes_chapter: ch01
closes_note: "No exact cutoff is sourced; treat the end of Chapter 1 free roam as the latest point"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://ksgamingmedia.com/gta6/chapters/1/"
  - "https://finalboss.io/gta-6-missables"
  - "https://finalboss.io/gta-6-chapter-1-walkthrough"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Clock Out

## Summary

Lucia calls Jason to pick her up from the Key Lento Community Center before 4 p.m.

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

- The item record for this job is `ms-clock-out` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-clock-out`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-clock-out`.
- Unlock: Day Release: Lucia calls afterwards (KS Gaming Media; FinalBoss agrees on the call). Checked 2026-12-04.
