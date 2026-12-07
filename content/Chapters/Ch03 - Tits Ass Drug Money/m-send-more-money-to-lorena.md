---
created: "2026-12-02T18:00"
type: gta-mission
id: m-send-more-money-to-lorena
name: "Send More Money to Lorena"
chapter: ch03
order: 100
kind: story
requires: [m-send-money-to-lorena]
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
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/send-more-money-to-lorena"
  - "https://www.magicgameworld.com/?p=151711"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Send More Money to Lorena

## Summary

Send Lorena a second payment.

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
- A cash step. GTABase and PowerPyx both put it right after Car Service.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: Magic Game World's Lorena guide agrees: a few in-game days after the first transfer, Lorena messages a photo of Tommy and the mission joins the story list; Lucia; $5,000 through BuckMe.
- Unlock: a few in-game days after Send Money to Lorena, Lorena sends photos of Tommy and the mission joins the story list (PowerPyx, Magic Game World). Checked 2026-12-07. `requires` was [m-car-service], an unsourced anchor taken from where the lists place it.
