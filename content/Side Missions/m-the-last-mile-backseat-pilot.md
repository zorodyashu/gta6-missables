---
created: "2026-12-04T18:00"
type: gta-mission
id: m-the-last-mile-backseat-pilot
name: "The Last Mile: Backseat Pilot"
chapter: ch04
order: 32
missable: false
kind: side
requires: [m-the-last-mile-passing-the-torch]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Pilot Pete texts about half an in-game day after Passing the Torch"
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
  - "https://www.gtabase.com/gta-6/strangers/the-last-mile-backseat-pilot"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-the-last-mile-backseat-pilot-deliver-packages-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Last Mile: Backseat Pilot

## Summary

Pete has Jason fly a seaplane run, picking up packages on the water and dropping them around the coast.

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

- Also called: Pete's second mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: about half an in-game day after Passing the Torch, Pete texts. Jason. $20,000 if all seven drops are made within two in-game hours; skipped drops only lower the pay.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Skipped or late drops only cut the pay (GTABase).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: Pete texts about half a day after Passing the Torch; Jason only; seaplane pickup on the water, seven drops within two hours, $20,000 only if all are made in time. PowerPyx doesn't mention partial pay. Neither says it can be missed. Two sources agree, so `verified: true`.
- Unlock: The Last Mile: Passing the Torch, then Pete's text about half a day later (GTABase, PowerPyx). Checked 2026-12-07.
