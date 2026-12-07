---
created: "2026-12-02T23:30"
type: gta-mission
id: m-project-rumba
name: "Project Rumba (Brainwashing)"
chapter: ch03
order: 178
missable: false
kind: side
requires: [m-president-russos-bunkers]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: pickup
trigger_hint: "A new button in the Big Pine bunker"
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
  - "https://www.gtabase.com/gta-6/weapons/brainwasher-1992"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.gtabase.com/gta-6/strangers/project-rumba-brainwashing"
  - "https://beebom.com/gta-6-project-rumba-brainwashing-side-mission/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Project Rumba (Brainwashing)

## Summary

Files found in a secret bunker point to a government program that someone wanted kept buried.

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

- Also called: the brainwashing mission, the Big Pine bunker.
- It's part of Jose Bermudez's bunker strand (after President Russo's Bunkers).

## Research

- GTABase Strangers list: Chapter 3, giver Jose Bermudez, either protagonist. Files in the IAA bunker point to a secret program.
- GTABase's Brainwasher 1922 page: the mission takes place in the Big Pine bunker. The unique pistol is in the brainwashing room (see ms-brainwasher-1922).
- The mission's own walkthrough wasn't read at first; see 2026-12-07 below.
- This record exists so the missable pistol has a mission to close at.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: Russo has to die from one fatal shot; wounding him or letting him go doesn't count. The pistol by the TV is the loss, already in `ms-brainwasher-1922`.
- 2026-12-07: Beebom's mission guide agrees: it opens after President Russo's Bunkers, from the red button on the control panel by the main bunker door (right of the tank), then the chair in the TV room; giver Jose Bermudez; either protagonist. Rewards: a permanent Focus increase, the Brainwash tattoos and the Brainwasher 1922 pistol, matching GTABase. Two sites agree on the unlock and content, so `verified: true`.
- Unlock: President Russo's Bunkers, then a new button on the bunker's control panel (GTABase, Beebom). Checked 2026-12-07. `requires` was `[]` until the bunkers got a mission note (2026-12-04).
