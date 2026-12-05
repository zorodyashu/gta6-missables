---
created: "2026-12-04T18:00"
type: gta-mission
id: m-dale-mamba
name: "Dale Mamba"
chapter: ch03
order: 182
missable: false
kind: side
requires: [m-clonin-keys-makin-gs]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Randy gets in touch after about five cars from his list"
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
  - "https://www.gtabase.com/gta-6/strangers/dale-mamba"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Dale Mamba

## Summary

Randy wants a particular Mamba GT from a mansion at Leaf Links, and the real key is inside.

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

- Also called: Randy's second mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after about five Wish List deliveries Randy gets in touch. $12,110 plus a condition bonus; unlocks registering and selling cars with an Advanced Tracker.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Being spotted brings the guards and police, with no stated loss. Randy's fence stays open after the story (ledger C14).
- Unlock: about five cars into Randy's Wish List, then Randy's contact (GTABase). It needs only part of the Wish List, so it's anchored at the list's own prerequisite. Checked 2026-12-04.
