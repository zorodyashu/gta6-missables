---
created: "2026-12-04T18:00"
type: gta-mission
id: m-collect-tyrones-gift
name: "Collect Tyrone's Gift"
chapter: ch03
order: 76
missable: false
kind: side
requires: [m-spin-on-this]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "A marker at Tyrone's place after Spin On This"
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
  - "https://www.gtabase.com/gta-6/strangers/collect-tyrones-gift"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Collect Tyrone's Gift

## Summary

Tyrone leaves a thank-you for Jason at his place.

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

- The reward is Tyrone's W-10, a gold-plated SMG. It has no item note yet (C4).

## Research

- Added 2026-12-04 (Backlog item 2). New in GTABase's Strangers list since the 2026-12-03 sweep.
- GTABase: after Spin On This a marker appears at Tyrone's place; Jason only. Reward: Tyrone's W-10. Nothing said about missing it.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: no second site found for the separate pickup. PowerPyx's Strangers list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives Tyrone only Take Out Kitty Litter and Spin On This. Stealthy Gaming (https://stealthygaming.com/gta-6-tyrone/) ties the W-10 to Spin On This, but cites GTABase and Beebom rather than its own play and doesn't mention a pickup step. gta.wiki's W-10 page (https://gta.wiki/w/W-10) lists the variant with no source of it. Left unverified.
- Unlock: Spin On This (GTABase). Checked 2026-12-04.
