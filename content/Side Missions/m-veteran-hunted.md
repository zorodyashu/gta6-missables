---
created: "2026-12-04T12:00"
type: gta-mission
id: m-veteran-hunted
name: "Veteran Hunted"
chapter: ch02
order: 165
kind: side
requires: [m-coffee-break]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Bret texts after Coffee Break"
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
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.powerpyx.com/?p=367985"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://www.powerpyx.com/gta-6-veteran-hunted-meet-bret-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Veteran Hunted

## Summary

A hunter invites Jason on a deer hunt near Mount Kalaga.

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

- The old item record `ms-veteran-hunted` was retired 2026-12-05 (no source says it closes).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-veteran-hunted`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-veteran-hunted`.
- Order (2026-12-04, Backlog item 8): was 159, a guess. PowerPyx's list puts it after Prepare for Vice City (160), so 165.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with KS Gaming Media: after Coffee Break, Bret Vogel texts Jason (Jason only, not with Lucia along); a deer hunt near Mount Kalaga in Lummox County; $500 via BuckMe and the Killtelligence SM-69 rifle, handed over at the start. No deadline or missable note; Bret's further hunts follow. Two sources agree, so `verified: true`.
- Unlock: Coffee Break: Bret texts afterwards (KS Gaming Media, PowerPyx). Checked 2026-12-07.
