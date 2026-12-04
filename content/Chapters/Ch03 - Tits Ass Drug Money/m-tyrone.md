---
created: "2026-12-02T18:00"
type: gta-mission
id: m-tyrone
name: "Tyrone"
chapter: ch03
order: 60
kind: story
requires: [m-dealers-choice]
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/tyrone"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Tyrone

## Summary

Jason asks Boobie's contact Tyrone for work, which puts him onto a drug called Kitty Litter.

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
- GTABase, VGC, Dexerto, Red Bull, and Gfinity list it as its own mission. PowerPyx folds it into Here, Kitty Kitty as an objective (Speak with Tyrone). Tech Nerdiness leaves it out.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 prerequisite fix: GTABase: Tyrone gets in touch some time after Dealer's Choice. The old value (Mami Knows Best) was list order.
- Unlock: Dealer's Choice: Tyrone gets in touch some time after (GTABase). Checked 2026-12-03.
