---
created: "2026-12-02T18:00"
type: gta-mission
id: m-clean-up-after-donnie
name: "Clean Up After Donnie"
chapter: ch01
order: 120
kind: story
requires: [m-coming-home]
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
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://www.gtabase.com/gta-6/missions/clean-up-after-donnie"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Clean Up After Donnie

## Summary

Jason follows the signal from a package Donnie lost on a botched delivery, out near a fishing spot.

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
- GTABase, PowerPyx, and Tech Nerdiness put this before Buck Me. VGC, Dexerto, Red Bull, Gfinity, and KS put Buck Me first.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 game-checklists sweep: game-checklists.com repeats an unverified player claim that it can't be started after the Chapter 1 point of no return, while noting other guides list it as a story mission. Every mission list here has it as story, so it isn't recorded as missable.
- Unlock: Coming Home: Donnie calls the morning after (GTABase). Checked 2026-12-03.
