---
created: "2026-12-02T18:00"
type: gta-mission
id: m-crosstown-traffic
name: "Crosstown Traffic"
chapter: ch03
order: 160
kind: story
requires: [m-car-service]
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
  - "https://www.gtabase.com/gta-6/missions/crosstown-traffic"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Crosstown Traffic

## Summary

Lucia tails a Guardia Brothers gang member for Raul while Jason meets Karim, and it ends on a boat on the Vice River.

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
- Tech Nerdiness and PowerPyx mark it Lucia-only and list Meet Karim as a Jason-only mission in the same slot. GTABase shows both protagonists. Meet Karim has no record yet.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Car Service, then Raul's call (GTABase). Checked 2026-12-03. `requires` was [m-caught-slipping], which came from list order.
