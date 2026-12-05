---
created: "2026-12-02T22:30"
type: gta-mission
id: m-capri-cops
name: "Capri Cops (By Invitation Only)"
chapter: ch03
order: 177
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Get arrested by, or surrender to, the Capri police at Beacon Circle"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/by-invitation-only"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Capri Cops (By Invitation Only)

## Summary

Get picked up by Capri's private police and wake up somewhere you need to break out of.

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

- Also called: the Capri jail break, the Capri cells escape.
- There's no marker. To start it, get arrested by the Capri police near the Beacon Circle pavilion (by the gold street performer outside the Bean Machine), or surrender to them at one or two stars.

## Research

- GTABase: Chapter 3 Strangers mission, no giver, Lucia or Jason. You wake in a cage: break the door, take down the officer for the keys, get your gear back from a police car trunk (the CPD Moreland 850 is in there too), clear the officers, spare or kill a surrendering trainee, free the other prisoners, and escape by car or boat. No cash or trophies.
- **Single source.** Only GTABase's walkthrough has been read. Kept `verified: false` until a second source is found.
- `order: 177`: it can happen any time from Chapter 3 on.
- Found in the 2026-12-02 catalogue sweep. See [[Coverage Gap Analysis 2026-12-02]].
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The shotgun left in the police car is the loss, already in `ms-cpd-moreland-850`. A GTABase commenter asks whether it stays open after the story; unanswered. The ledger row calls this strand single source.
- Unlock: no mission. Get arrested by, or surrender to, the Capri police at Beacon Circle (GTABase, page By Invitation Only). Checked 2026-12-03.
