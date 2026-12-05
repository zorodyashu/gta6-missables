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
trigger: other
trigger_hint: "Dunk's tips show up as robbery markers, each with a hint"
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
  - "https://www.gtabase.com/gta-6/strangers/dunks-robbery-tips"
  - "https://www.gtabase.com/gta-6/articles/gta-6-fence-locations-all-fences-what-they-buy"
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
- Unlock: not named by GTABase. It's listed under Chapter 3, so it's anchored at the chapter start. Dunk's fence opens after Slam Dunk (GTABase fence guide). Checked 2026-12-04.
