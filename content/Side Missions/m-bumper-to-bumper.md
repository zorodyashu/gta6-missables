---
created: "2026-12-04T18:00"
type: gta-mission
id: m-bumper-to-bumper
name: "Bumper to Bumper"
chapter: ch03
order: 135
missable: false
kind: side
requires: [m-join-a-street-race]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint: "A few in-game days after the first race, a marker appears at Yago's restaurant in Little Cuba"
starts_from:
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
  - "https://www.gtabase.com/gta-6/strangers/bumper-to-bumper"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-bumper-to-bumper-mentor-yago-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Bumper to Bumper

## Summary

Yago meets Jason at his Little Cuba restaurant, pays for upgrades and puts him in a crew race.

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

- Also called: Yago's second race.
- Race Against Yago, the timed one, follows a few in-game days later (`ms-race-against-yago`).

## Research

- Added 2026-12-04 (Backlog item 2). It was only context in `ms-race-against-yago` before.
- GTABase: a few in-game days after Join a Street Race the mission appears in Little Cuba; if it shows a lock, sleep and try in the afternoon or evening. Jason. $500. GTABase doesn't say how it's announced, so `trigger` is blank (a marker after `requires`).
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: after Join a Street Race it's marked in Little Cuba after a few in-game days, sleep if it shows a lock, Jason only, Yago pays for the upgrades, then a race and a police escape. $500, no trophy. Nothing on missing it (it only flags Race Against Yago as time-sensitive). Verified on GTABase + PowerPyx.
- Unlock: Join a Street Race, then a few in-game days (GTABase; PowerPyx agrees). Checked 2026-12-07.
