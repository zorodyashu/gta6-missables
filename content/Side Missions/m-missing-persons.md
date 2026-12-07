---
created: "2026-12-04T18:00"
type: gta-mission
id: m-missing-persons
name: "Missing Persons"
chapter: ch02
order: 231
missable: true
kind: side
requires: [m-gellhorns-missing-tourists]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "The tip line asks you to come back alone to the warehouse across from Moses' shop"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "One guide says finish it in Chapter 2, because starting it in Chapter 3 may soft-lock it. Others give no deadline"
spoiler: standard
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/missing-person"
  - "https://www.powerpyx.com/?p=367985"
  - "https://gamerch.com/gta6/1034369"
  - "https://www.powerpyx.com/gta-6-missing-person-return-to-the-trophy-room-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Missing Persons

## Summary

The missing-tourists tip line asks you to return to the Port Gellhorn warehouse.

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

- Also called: Missing Person, Return to the Trophy Room, Alvan's second mission.
- The choice about going alone or together is `d-missing-tourists-warehouse`, which still points at `m-gellhorns-missing-tourists`. It's made at the start of this mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Gellhorn's Missing Tourists, return alone to the warehouse (map label "Return to the Trophy Room"). Going with both protagonists ends it early; going alone is the only way to the relationship boost. One unlock, not named. `spoiler: standard` because the mission name and setup hint at a twist.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Going in with both protagonists ends it at once and loses the relationship boost (GTABase, PowerPyx https://www.powerpyx.com/gta-6-missing-person-return-to-the-trophy-room-walkthrough/), already in `d-missing-tourists-warehouse`. meowdb (https://meowdb.com/gta6/missables) advises a manual save first, as some players found Jason greyed out; unconfirmed.
- 2026-12-05: Gamerch's missables list (Japanese) says to finish it in Chapter 2, and that starting it in Chapter 3 may soft-lock it. One hedged source, so nothing changed (Open Questions).
- 2026-12-05: now `missable: true`, closing at Checking Out as a placeholder (Gamerch's earlier claim). The warning is `ms-missing-persons`.
- 2026-12-07: PowerPyx's mission page agrees: after Gellhorn's Missing Tourists, the tip line operator asks you back to the building where you found the clues; either protagonist; no delay or call named. Reward is a relationship boost. `verified` stays false because the Chapter 2 close is still one hedged source.
- Unlock: Gellhorn's Missing Tourists, then the tip line's request (GTABase, PowerPyx). Checked 2026-12-07.
