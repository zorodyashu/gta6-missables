---
created: "2026-12-02T18:00"
type: gta-mission
id: m-heist-planning
name: "Heist Planning"
chapter: ch03
order: 210
kind: story
requires: [m-security-expert]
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
  - "https://www.gtabase.com/gta-6/missions/heist-planning"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Heist Planning

## Summary

Help Raul assemble his crew and work through the prep for the bank job.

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
- GTABase and PowerPyx both list it. Not in the lean lists. No protagonist given.
- 2026-12-02 missables pass: GTABase says Heist Planning is a tracker entry ('Complete prep work') that completes on its own as Company Property, Safe Word, The Missing Link, and Hidden Charges are done. It has no choices of its own.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Sinfrontera National Bank and Security Expert. It's a tracker entry that completes with the prep missions (GTABase). Checked 2026-12-03.
