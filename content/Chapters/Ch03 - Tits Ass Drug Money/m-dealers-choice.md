---
created: "2026-12-02T18:00"
type: gta-mission
id: m-dealers-choice
name: "Dealer's Choice"
chapter: ch03
order: 20
kind: story
requires: [m-welcome-to-vice-city]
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
  - "https://www.videogameschronicle.com/guide/gta-6-dealers-choice-walkthrough-should-you-choose-cut-or-pure/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Dealer's Choice

## Summary

Boobie calls in a favor for the apartment and sends Jason on a drug deal, with Dre'Quan as backup.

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
- Jason-only per GTABase, PowerPyx, and Tech Nerdiness. VGC's guide title says it contains a choice.
- 2026-12-02 missables pass: Decisions recorded: d-cut-or-pure, d-cut-deal-standoff (only on Cut), d-studio-hook. FinalBoss says Manuel's street-race text (the start of Yago's questline) arrives after this mission. See ms-race-against-yago.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Welcome to Vice City (VGC). Checked 2026-12-03.
