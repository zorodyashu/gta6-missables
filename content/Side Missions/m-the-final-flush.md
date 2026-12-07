---
created: "2026-12-03T09:00"
type: gta-mission
id: m-the-final-flush
name: "The Final Flush"
chapter: ch01
order: 237
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: flyer
trigger_hint: "Scan the QR code on a \"Stop, Don't Flush!\" poster at night"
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
  - "https://www.gtabase.com/gta-6/strangers/the-final-flush"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.powerpyx.com/gta-6-the-final-flush-meet-at-franks-waffles-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Final Flush

## Summary

A strange poster in a public restroom leads to a late-night meeting with a doctor who has theories about the sewers.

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

- Also called: Dr Merle, Stop Don't Flush, the QR code poster, No Flushers, the sewer mission.
- Start: scan the QR code on a "Stop, Don't Flush!" poster in a public restroom (Corsair Key, Watson Bay, or the Nine1Nine club in Salton) with the WAiNK app and reply "TRUTH". The meeting is at Frank's Waffles in Tequesta, at night only.
- Gives a permanent max Stamina increase, but only to the protagonist who does it. GTABase suggests Lucia.
- Counts toward Strangers & Freaks (Dr Merle is one of the 8 strands). ms-no-flusher-garage covers the graffiti garage tied to the same group.
- At the plant gate you can Defuse or Lie to the workers; no lasting difference is reported.

## Research

- GTABase: Chapter 1, either protagonist. Follow Dr Merle to a sewage plant near Gloriana Key, get past the gate and staff, find a hidden staircase and reach a chamber. Reward: permanent max Stamina for one protagonist. Ends with a choice (d-final-flush-chamber).
- Nothing in it is reported as missable. This record exists because of the decision. (Single source until 2026-12-07.)
- Found in the 2026-12-03 Strangers & Freaks sweep. See [[GTA 6 Coverage Ledger]].
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The QR poster start is hidden, not timed, and the choice is in `d-final-flush-chamber`.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: scan a No Flusher poster by a restroom, reply TRUTH to the text, then meet Dr Merle at Frank's Waffles in Tequesta; either protagonist, solo; sneak into the sewage plant at Gloriana Key (Defuse the worker at the gate) and reach the chamber; reward a permanent Stamina boost, no cash. PowerPyx says any chapter and doesn't mention night-only or a choice at the chamber. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: no mission. Scan a "Stop, Don't Flush!" poster and reply TRUTH; night only per GTABase (GTABase, PowerPyx). Checked 2026-12-07.
