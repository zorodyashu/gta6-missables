---
created: "2026-12-04T12:00"
type: gta-mission
id: m-twist-wrist-smash-grab
name: "Twist Wrist, Smash, Grab"
chapter: ch02
order: 156
kind: side
requires: [m-thrillbillies]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Billy texts a few in-game hours after Thrillbillies"
starts_from:
missable: true
opens_mission: m-thrillbillies
opens_when: complete
opens_chapter: ch02
opens_note: "A few in-game hours after Thrillbillies, when Billy texts."
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note:
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/twist-wrist-smash-grab"
  - "https://www.videogameschronicle.com/guide/gta-6-twist-wrist-smash-grab-walkthrough/"
  - "https://finalboss.io/gta-6-billy-questline"
  - "https://finalboss.io/gta-6-missables"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-twist-wrist-smash-grab-join-billy-on-a-job-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Twist Wrist, Smash, Grab

## Summary

Billy's crew plans an armored van robbery near Port Gellhorn.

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

- The item record for this job is `ms-twist-wrist-smash-grab` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-twist-wrist-smash-grab`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-twist-wrist-smash-grab`.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase and VGC on the mission itself: Billy messages a few in-game hours after Thrillbillies, marking a bench in Port Gellhorn; either protagonist; rob an armoured truck with Billy's crew by dirt bike; $2,000. It gives no deadline or missable warning. The window is still disputed (see `ms-twist-wrist-smash-grab`), so `verified` stays false.
- Unlock: Thrillbillies: Billy texts a few in-game hours later (GTABase, PowerPyx). Checked 2026-12-07.
