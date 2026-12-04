---
created: "2026-12-02T18:00"
type: gta-mission
id: m-clonin-keys-makin-gs
name: "Clonin' Keys, Makin' Gs"
chapter: ch03
order: 180
kind: story
requires: [m-crosstown-traffic]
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
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/clonin-keys-makin-gs"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Clonin' Keys, Makin' Gs

## Summary

Jason and Lucia use a key cloner to steal a high-end Zorrusso from an Ocean Beach apartment building for Randy.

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
- Name varies. GTABase, PowerPyx, and Tech Nerdiness use Clonin' Keys, Makin' Gs. Dexerto, Red Bull, and Gfinity use the objective, Steal the Zorruso for Randy. VGC uses Granforma Zorrusso. PowerPyx then lists a Raul's Next Job step. GTABase doesn't, so it has no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Crosstown Traffic: Randy asks for a car (GTABase). Checked 2026-12-03. `requires` was [m-credit-check], which came from list order.
