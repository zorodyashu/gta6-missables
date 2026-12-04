---
created: "2026-12-02T18:00"
type: gta-mission
id: m-caught-slipping
name: "Caught Slipping"
chapter: ch03
order: 150
kind: story
requires: [m-boobie-time, m-first-impressions]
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
  - "https://www.gtabase.com/gta-6/missions/caught-slipping"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Caught Slipping

## Summary

Jason and Lucia chase some very strange burglars out of their apartment, then move the bag into a storage unit.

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
- GTABase and VGC put it after First Impressions. PowerPyx and Tech Nerdiness put it later, after Security Expert.
- 2026-12-02 missables pass: GTABase says it unlocks after Boobie Time and First Impressions, and starts automatically the next time you enter the Bayside apartment. A commenter says it was slow to trigger.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Boobie Time and First Impressions, then go back to the Bayside apartment (GTABase). Checked 2026-12-03. `requires` was [m-first-impressions], which came from list order.
