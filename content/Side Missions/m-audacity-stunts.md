---
created: "2026-12-04T18:00"
type: gta-mission
id: m-audacity-stunts
name: "AudaCity Stunts"
chapter: ch03
order: 265
missable: false
kind: side
requires: [m-quit-your-job-sell-your-house]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "The AudaCity team sends seven stunt locations to your phone"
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
  - "https://www.gtabase.com/gta-6/strangers/audacity-stunts"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-audacity-stunts-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# AudaCity Stunts

## Summary

The AudaCity team sends seven sponsored stunt jumps to do around Vice City.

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

- Separate from the map's 397 stunt jumps (Cunning Stunts, C8).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: shortly after Quit Your Job, Sell Your House the team sends the locations to your phone. Seven stunts, no reward.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: a failed stunt is reset and retried; the last two unlock after the first five.
- 2026-12-07: PowerPyx's walkthrough agrees: starts shortly after Quit Your Job, Sell Your House, either protagonist, seven stunts (five sent first, then two longer ones), reward none. A failed jump can be reset. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Quit Your Job, Sell Your House (GTABase; PowerPyx agrees). Checked 2026-12-07.
