---
created: "2026-12-04T18:00"
type: gta-mission
id: m-help-kirk-find-mr-mangrove
name: "Help Kirk Find Mr. Mangrove"
chapter: ch01
order: 243
missable: false
kind: side
requires: [m-search-for-tree-effigies]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Kirk texts a few days after the effigies; night only"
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
  - "https://www.gtabase.com/gta-6/strangers/help-kirk-find-mr-mangrove"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Help Kirk Find Mr. Mangrove

## Summary

Kirk takes you up in his helicopter with a tranquilizer rifle for a last attempt to catch the swamp creature.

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

- Also called: Kirk's third mission, Mr. Mangrove.
- Kirk's reward vehicle, the Mister Mangrove Laird 350, is covered in the ledger (C2, not missable).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 1, either protagonist, night only. Starts with Kirk's text a few days after Search for Tree Effigies. The ending depends on who you shoot from the helicopter: one choice pays $10,000, the others pay nothing. Every ending completes the mission and counts toward Strangers & Freaks. No decision record yet: the page doesn't say any outcome locks anything, so it's noted in the Backlog rather than modelled.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The ending only changes the cash; GTABase commenters report different amounts. Kept as a Backlog item, not a decision (see above).
- Unlock: Search for Tree Effigies, then Kirk's text a few days later (GTABase). Checked 2026-12-04.
