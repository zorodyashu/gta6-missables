---
created: "2026-12-02T18:00"
type: gta-mission
id: m-island-dreams
name: "Island Dreams"
chapter: ch01
order: 90
kind: story
requires: [m-hey-arnold]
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
  - "https://www.gtabase.com/gta-6/missions/island-dreams"
  - "https://www.videogameschronicle.com/guide/gta-6-island-dreams-walkthrough/"
  - "https://gamingpromax.com/gta-6-island-dreams-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Island Dreams

## Summary

Jason leads a bachelor party on a shipwreck dive for Kenton, with some treasure hunting on the side.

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
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: GamingProMax's walkthrough agrees: Hey Arnold! must be finished before Kenton's diving mission opens; it doesn't mention Gone Fishing; Jason; $400 and Kenton's diving and treasure-selling services.
- Unlock: opens after Hey Arnold!; talk to Kenton at his beach shop (PowerPyx, GamingProMax). Checked 2026-12-07. `requires` was [m-gone-fishing], an unsourced anchor (before that [m-hey-arnold] from list order, now backed by two sources).
