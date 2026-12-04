---
created: "2026-12-02T18:00"
type: gta-mission
id: m-prologue
name: "Prologue"
chapter: ch01
order: 10
kind: story
requires: []
protagonist: lucia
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
  - "https://www.gtabase.com/missions/gta-6/prologue"
  - "https://www.videogameschronicle.com/guide/gta-6-prologue-mission-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Prologue

## Summary

Lucia sits down with a prison counselor to talk about her arrest and her chances of early release.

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
- GTABase and PowerPyx show the Prologue as its own section before Chapter 1. Tech Nerdiness, Red Bull, Dexerto, Gfinity, KS Gaming Media, and VGC count it as mission 1 of Chapter 1. Filed in ch01 because the spec has no chapter 0. Protagonist from GTABase and Beebom.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: chapter start; it's the game's first mission (VGC). Checked 2026-12-03.
