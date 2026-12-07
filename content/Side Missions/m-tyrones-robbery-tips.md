---
created: "2026-12-04T18:00"
type: gta-mission
id: m-tyrones-robbery-tips
name: "Tyrone's Robbery Tips"
chapter: ch03
order: 78
missable: false
kind: side
requires: [m-collect-tyrones-gift]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Tyrone's tips appear in the Robberies section of the map"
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
  - "https://www.gtabase.com/gta-6/strangers/tyrones-robbery-tips"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Tyrone's Robbery Tips

## Summary

Tyrone tips you off about drug stashes worth robbing around Vice City.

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

- Four targets: acid, ecstasy, anabolics and cocaine, then fence the loot (Dook will collect it for a fee).

## Research

- Added 2026-12-04 (Backlog item 2). New in GTABase's Strangers list since the 2026-12-03 sweep.
- GTABase: after Tyrone's missions and Collect Tyrone's Gift, either protagonist. No reward or trophy listed beyond the loot. Nothing said about missing it.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: no second source found. Searches turned up only GTABase's page (and its translations); gta.wiki's Tyrone page doesn't mention the tips, and PowerPyx's Spin On This and lab pages don't either. Stays `verified: false`.
- Unlock: Collect Tyrone's Gift (GTABase). Checked 2026-12-04.
