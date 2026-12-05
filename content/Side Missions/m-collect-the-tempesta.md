---
created: "2026-12-04T18:00"
type: gta-mission
id: m-collect-the-tempesta
name: "Collect the Tempesta"
chapter: ch03
order: 185
missable: false
kind: side
requires: [m-delivery-day]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Randy calls about a reward waiting in a garage in Balsero"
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
  - "https://www.gtabase.com/gta-6/strangers/collect-the-tempesta"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Collect the Tempesta

## Summary

Randy calls to say a thank-you is waiting for you in a garage in Balsero.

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

- Reward: Raul's Tempesta and the Domestic Timbers garage (one space). See C11 in the ledger.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Delivery Day, Randy calls. Pick up Raul's Tempesta from the marked garage; it comes with the Domestic Timbers garage. Nothing said about missing it.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Randy's fence stays open after the story (PowerPyx fence guide, ledger C14).
- Unlock: Delivery Day, then Randy's call (GTABase). Checked 2026-12-04.
