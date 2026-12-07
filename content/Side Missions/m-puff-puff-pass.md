---
created: "2026-12-04T18:00"
type: gta-mission
id: m-puff-puff-pass
name: "Puff Puff Pass"
chapter: ch03
order: 195
missable: false
kind: side
requires: [m-read-the-label]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Cecilia asks Lucia to come to the Paper Boys warehouse in Belville"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
spoiler: standard
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/puff-puff-pass"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-puff-puff-pass-meet-at-the-warehouse-walkthrough/"
  - "https://finalboss.io/gta-6-andy-cellerica"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Puff Puff Pass

## Summary

Cecilia calls Lucia to a warehouse in Belville, where things with the group come to a head.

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

- Also called: Andy's final mission.
- Lucia's refusal partway through is scripted, not a choice.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Read the Label, Cecilia asks Lucia to the Paper Boys warehouse (how she asks isn't stated). $10,000, the $5,000 fee back, and the hidden trophy Road to Rehabilitation. `spoiler: standard` because the setup hints at the strand's ending.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Read the Label, Cecilia asks Lucia (Lucia only) to the Belville warehouse; $10,000, the Road to Rehabilitation trophy, and Andy returns the initiation fee (amount not given there; the fee was $5,000). FinalBoss's Andy questline page agrees on the start, the trophy and the refund. Neither says it can be missed. Two sources agree, so `verified: true`.
- Unlock: Read the Label, then Cecilia's request (GTABase, PowerPyx). Checked 2026-12-07.
