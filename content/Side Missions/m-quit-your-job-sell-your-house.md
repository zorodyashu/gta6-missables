---
created: "2026-12-04T18:00"
type: gta-mission
id: m-quit-your-job-sell-your-house
name: "Quit Your Job, Sell Your House"
chapter: ch03
order: 264
missable: false
kind: side
requires: [m-trial-by-tire]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint: "Papa Audacity gets in touch; bring both Jason and Lucia to Peacock Bay Condominiums"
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
  - "https://www.gtabase.com/gta-6/strangers/quit-your-job-sell-your-house"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-quit-your-job-sell-your-house-help-papa-audacity-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Quit Your Job, Sell Your House

## Summary

Papa Audacity wants Jason and Lucia on a rooftop for his skydive into a stadium.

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

- Needs both protagonists together (set up a hangout first).
- Keep or sell the AudaCity Sandking afterwards; no decision record, since nothing is locked.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Trial by Tire, Papa Audacity gets in touch (method not stated). Reward: the AudaCity Sandking, which you can keep or sell for over $10,000.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Trial by Tire, Papa Audacity gets in touch; go to Peacock Bay Condominiums with both Jason and Lucia; no cash, but you keep or sell the AudaCity Sandking (over $10K). Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: Trial by Tire, then Papa Audacity's contact (GTABase, PowerPyx). Checked 2026-12-07.
