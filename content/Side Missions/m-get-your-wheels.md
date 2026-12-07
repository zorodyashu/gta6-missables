---
created: "2026-12-04T18:00"
type: gta-mission
id: m-get-your-wheels
name: "Get Your Wheels"
chapter: ch03
order: 52
missable: false
kind: side
requires: [m-dealers-choice]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "Added to your list when you move into Bayside after Dealer's Choice; no marker"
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
  - "https://www.gtabase.com/gta-6/missions/get-your-wheels"
  - "https://www.powerpyx.com/?p=367985"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-get-your-wheels-mission/"
  - "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Get Your Wheels

## Summary

Once you're settled in Vice City, you need a car: get one back from the impound or register a new one.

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

- Also called: Scooter Bros, get a car in Vice City.

## Research

- Added 2026-12-04 (Backlog item 2). The ledger had it as a story step, but GTABase calls it an optional mission of its own, so it gets a note. Nothing in it can be lost.
- GTABase: added automatically on moving into the Bayside apartments after Dealer's Choice. Recover an impounded car through the Scooter Bros app (about $700–$900) or register a new one at a Pay 'n' Spray. PowerPyx lists it after Mami Knows Best.
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. PowerPyx's walkthrough (https://www.powerpyx.com/gta-6-get-your-wheels-walkthrough/) is silent too; the car can also be got back through Scooter Bros.
- 2026-12-07 (fail-state check): no source gives a close or a fail state. games.gg says it has no marker because it can be done anywhere, and either route (Scooter Bros or a Pay 'n' Spray registration) completes it. Both routes are standing services, not one-off scenes, and PowerPyx's 100% guide says nothing needed for 100% is missable. Left `missable: false`.
- Unlock: Dealer's Choice (GTABase). Checked 2026-12-04.
