---
created: "2026-12-04T18:00"
type: gta-mission
id: m-president-russos-bunkers
name: "President Russo's Bunkers"
chapter: ch03
order: 167
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: encounter
trigger_hint: "Talk to Jose Bermudez at the Friends of Freedom memorial in Downtown Vice City; no marker"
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
  - "https://www.gtabase.com/gta-6/strangers/president-russos-bunkers"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.videogameschronicle.com/guide/gta-6-presidents-bunker-questline-walkthrough-all-locations-codes-puzzles-and-rewards/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# President Russo's Bunkers

## Summary

A man at a Downtown memorial doubts the official story of a president's assassination and asks for help digging.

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

- Also called: Jose's bunkers, the Russo conspiracy.
- The Cold War 556 from this strand is `ms-cold-war-556` (disputed as missable, shown). Project Rumba follows (`m-project-rumba`).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 3, no marker; find Jose at the memorial and ask what really happened. Rewards: Russo's 1922, the Cold War 556 and the Ridgway tank (which respawns in the bunker and can't be garaged). Project Rumba opens from a new button in the control room.
- The mission itself isn't missable; only the rifle is disputed (see `ms-cold-war-556`).
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The tank respawns in the bunker. The rifle is the possible loss, already in `ms-cold-war-556` (disputed).
- 2026-12-07: VGC's questline guide agrees with GTABase: talk to Jose Bermudez at the Friends of Freedom memorial in Downtown Vice City and ask what really happened; either protagonist; two bunkers (Sharktooth Island, then near Big Pine in North Mariana County); rewards Russo's 1922 Pistol, the Cold War 556 and the Hauners Ridgway tank, which can't be registered but can be fetched again from the bunker. It points to a hidden follow-up it calls Brainwashing (Project Rumba elsewhere). It gives no chapter and no missable note. Two sources agree, so `verified: true`.
- Unlock: no mission. Talk to Jose at the memorial (GTABase, VGC). Checked 2026-12-07.
