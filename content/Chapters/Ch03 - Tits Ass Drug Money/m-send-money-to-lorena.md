---
created: "2026-12-02T18:00"
type: gta-mission
id: m-send-money-to-lorena
name: "Send Money to Lorena"
chapter: ch03
order: 80
kind: story
requires: [m-mami-knows-best]
protagonist: any
point_of_no_return: false
replayable: no
trigger:
trigger_hint:
starts_from:
missable:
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
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/mami-knows-best"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Send Money to Lorena

## Summary

Send Lorena a payment.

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

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- A cash step. GTABase puts it after Here, Kitty Kitty. PowerPyx puts it after Mami Knows Best. No source says who sends it, so the protagonist is any. PowerPyx and Beebom also list Encrypted Hard Drive near here. GTABase doesn't, so it has no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 prerequisite fix: GTABase's Mami Knows Best page: right after that mission, Lucia's call to Lorena unlocks sending her the money through BuckMe. The old value (Here, Kitty Kitty) was list order.
- Unlock: Mami Knows Best: Lucia's call to Lorena right after it (GTABase). Checked 2026-12-03.
