---
created: "2026-12-04T18:00"
type: gta-mission
id: m-read-the-label
name: "Read the Label"
chapter: ch03
order: 194
missable: false
kind: side
requires: [m-peach]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Cecilia messages Lucia and marks a spot in North Vice City"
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
  - "https://www.gtabase.com/gta-6/strangers/read-the-label"
  - "https://www.powerpyx.com/?p=367985"
  - "https://powerpyx.com/gta-6-read-the-label-retrieve-the-cellerica-van-walkthrough"
  - "https://finalboss.io/gta-6-andy-cellerica"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Read the Label

## Summary

Cecilia asks Lucia to get back a van that was stolen from the group.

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

- Also called: Andy's fourth mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Peach!, Cecilia gets in touch by message, which can take a while. $1,800 through BuckMe.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Peach!, Cecilia gets in touch (it can take a while) and marks the van in north Vice City, Lucia only; drive it to the Belville warehouse's yellow bay for $1,800 via BuckMe. Nothing said about missing it. FinalBoss's Andy questline page agrees on the start and route (no reward given). Two sources agree, so `verified: true`.
- Unlock: Peach!, then Cecilia's message (GTABase, PowerPyx). Checked 2026-12-07.
