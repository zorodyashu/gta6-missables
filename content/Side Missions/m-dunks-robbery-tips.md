---
created: "2026-12-04T18:00"
type: gta-mission
id: m-dunks-robbery-tips
name: "Dunk's Robbery Tips"
chapter: ch03
order: 15
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Dunk texts late in Chapter 3; the tips show up as robbery markers, each with a hint"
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
  - "https://www.gtabase.com/gta-6/strangers/dunks-robbery-tips"
  - "https://www.gtabase.com/gta-6/articles/gta-6-fence-locations-all-fences-what-they-buy"
  - "https://www.powerpyx.com/gta-6-dunks-robbery-tips-locations/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Dunk's Robbery Tips

## Summary

Dunk, a small-time dealer in Port Gellhorn, points you at three drug stashes to rob and sell back to him.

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

- Dunk's fence (his trailer) opens after Slam Dunk (GTABase fence guide).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 3, either protagonist, no prerequisite named. Three stashes (Scattered Pines, Lost Vista, a 247 gas station), sold at Dunk's Trailer; the first two fetched about $2,160. No other reward.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase doesn't say unsold goods are lost.
- 2026-12-07: PowerPyx's guide agrees: Chapter 3, either protagonist, no prerequisite mission named, three stashes (Scattered Pines and Lost Vista among them) sold at Dunk's trailer, cash only. It says the tips come by text from Dunk "late into Chapter 3" and are listed under Robberies on the map, so `trigger` is now `text` (was `other`). Its third stash is room 08 at the Starlet Motel where GTABase has a 247 gas station; they may be the same spot, not settled. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: not stated. GTABase names no prerequisite; PowerPyx says Dunk texts late in Chapter 3 without naming a mission. Anchored at the chapter start. Dunk's fence opens after Slam Dunk (GTABase fence guide). Unconfirmed. Checked 2026-12-07.
