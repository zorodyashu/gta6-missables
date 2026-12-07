---
created: "2026-12-02T18:00"
type: gta-mission
id: m-deposit-cash-into-buckme
name: "Deposit Cash Into BuckMe"
chapter: ch01
order: 150
kind: story
requires: [m-buck-me]
protagonist: jason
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
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.gtabase.com/gta-6/missions/deposit-cash-into-buckme"
  - "https://www.ofzenandcomputing.com/gta-6-deposit-cash-into-buckme-mission-guide/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Deposit Cash Into BuckMe

## Summary

Deposit cash into your BuckMe checking account at any ATM.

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
- A short banking objective. GTABase, PowerPyx, and Beebom list it as a numbered main mission. Tech Nerdiness calls it a required non-mission step after Buck Me. The lean lists (VGC, Dexerto, Red Bull) leave it out.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: Ofzen and Computing's guide agrees: it can't be selected until Buck Me is done, sits in the story quest list with no map marker, and is Jason's; it doesn't mention Down to Earth.
- Unlock: opens once Buck Me is done. It has no map marker; start it from the story list at any ATM (PowerPyx, Ofzen). Checked 2026-12-07. `requires` was [m-down-to-earth], an unsourced anchor.
