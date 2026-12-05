---
created: "2026-12-04T18:00"
type: gta-mission
id: m-catching-a-whale
name: "Catching a Whale"
chapter: ch03
order: 266
missable: false
kind: side
requires: [m-audacity-stunts]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Papa Audacity calls you to Sundown Airfield after the seven stunts"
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
  - "https://www.gtabase.com/gta-6/strangers/catching-a-whale"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Catching a Whale

## Summary

Papa Audacity takes you flying over Vice City's landmarks from Sundown Airfield.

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

- Leads to The Audacity, where the DacityCoin has to be sold in time (`ms-dacitycoin-sale`).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after all seven AudaCity Stunts, Papa Audacity calls you to Sundown Airfield. No cash or trophy.
- Unlock: AudaCity Stunts, then Papa Audacity's call (GTABase). Checked 2026-12-04.
