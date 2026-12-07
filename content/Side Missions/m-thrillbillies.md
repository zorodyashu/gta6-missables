---
created: "2026-12-04T12:00"
type: gta-mission
id: m-thrillbillies
name: "Thrillbillies"
chapter: ch02
order: 155
kind: side
requires: [m-coffee-break]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: invitation
trigger_hint: "Wyman at the motel passes on Billy's invite"
starts_from:
missable: true
opens_mission: m-coffee-break
opens_when: complete
opens_chapter: ch02
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note:
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://finalboss.io/gta-6-missables"
  - "https://finalboss.io/gta-6-billy-questline"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://www.powerpyx.com/?p=367985"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-chapter-2-walkthrough-paradise-lost/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-2-guide-all-missables-and-things-to-do-before-checking-out/"
  - "https://www.ofzenandcomputing.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://www.rosenberryrooms.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://techwiser.com/gta-6-chapter-2-before-you-finish/"
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/"
  - "https://www.powerpyx.com/gta-6-thrillbillies-check-out-the-mud-club-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Thrillbillies

## Summary

An invite to a dirt-bike race at the Thrillbilly Mud Club in Kelly County.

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

- The item record for this job is `ms-thrillbillies` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-thrillbillies`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-thrillbillies`.
- 2026-12-07: PowerPyx's own walkthrough agrees with the existing sources on the mission itself: Wyman mentions the races at the Scarlet Motel during Coffee Break and it's marked straight after; either protagonist; race at the Thrillbilly Mud Club in Kelly County and don't finish last; up to $2,500 for first. It gives no deadline or missable warning. The window is still disputed (see `ms-thrillbillies`: Checking Out vs carrying on into Chapter 3), so `verified` stays false.
- Unlock: Coffee Break (FinalBoss Billy questline, PowerPyx Prepare for Vice City and Thrillbillies walkthrough). KS and PowerPyx say the invite comes through Wyman at the motel. Checked 2026-12-07.
