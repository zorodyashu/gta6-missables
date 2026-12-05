---
created: "2026-12-02T18:00"
type: gta-mission
id: m-hey-arnold
name: "Hey Arnold!"
chapter: ch01
order: 80
kind: story
requires: [m-unwanted-attention]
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
  - "https://www.gtabase.com/gta-6/missions/hey-arnold"
  - "https://www.videogameschronicle.com/guide/gta-6-hey-arnold-walkthrough/"
  - "https://www.videogameschronicle.com/guide/gta-6-gone-fishing-mission-walkthrough/"
  - "https://gamesfuze.com/gta-6-wiki/missions/hey-arnold/"
  - "https://gta.wiki/wiki/Hey_Arnold!"
  - "https://gamesfuze.com/gta-6-wiki/missions/pipework/"
  - "https://gta.wiki/wiki/Unwanted_Attention"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Hey Arnold!

## Summary

Brian's broker Arnold has stopped answering, so Jason and Cal track him down.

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
- 2026-12-05: GamesFuze chains Pipework > Hey Arnold! > Island Dreams > Feng Shui, and gta.wiki says Unwanted Attention unlocks it. Both put Unwanted Attention first (GamesFuze through Pipework, which needs it), so `requires` moved from Gone Fishing to Unwanted Attention. GamesFuze's extra Pipework step is one site, so it isn't added. This also puts Unwanted Attention before Tourist Trap, so Shirley's rum can't close before it opens.
- Unlock: Unwanted Attention (gta.wiki directly; GamesFuze through Pipework). GTABase ties the lead-in to the Kingfishers run-in during Gone Fishing and a talk with Brian at the pool bar, which is the marker rather than the gate. Changed from Gone Fishing 2026-12-05. Checked 2026-12-05.
