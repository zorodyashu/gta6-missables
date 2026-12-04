---
created: "2026-12-04T12:00"
type: gta-mission
id: m-steal-the-gold-blammer
name: "Steal the Gold Blammer"
chapter: ch03
order: 132
kind: side
requires: [m-yasmanis-jewelry-jobs]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Ask Yasmani for a new tip after one of his payday loan jobs"
starts_from:
missable: true
opens_mission:
opens_when:
opens_chapter: ch03
opens_note: "After at least one of Yasmani's payday loan jobs, ask him for a new tip"
closes_mission:
closes_when:
closes_chapter: ch04
closes_note: "Yasmani may skip it if you finish That's Where the Money Is… first"
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/steal-the-gold-blammer"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Steal the Gold Blammer

## Summary

Yasmani tips you off about a gold necklace hidden in a Rockridge shop.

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

- The item record for this job is `ms-gold-blammer` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-gold-blammer`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-gold-blammer`.
- Unlock: After at least one of Yasmani's payday loan jobs, ask him for a new tip (GTABase). Those jobs aren't tracked, so it's anchored at Yasmani's Jewelry Jobs, where his strand starts. Checked 2026-12-04.
