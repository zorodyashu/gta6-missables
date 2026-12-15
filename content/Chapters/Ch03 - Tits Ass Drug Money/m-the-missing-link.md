---
created: "2026-12-02T18:00"
type: gta-mission
id: m-the-missing-link
name: "The Missing Link"
chapter: ch03
order: 240
kind: story
requires: [m-company-property]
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
  - "https://www.gtabase.com/gta-6/missions/the-missing-link"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# The Missing Link

## Summary

Cartel Heist setup: Lucia meets Andrea, and the hunt for a cartel enforcer leads them to a cockfight in Watson Bay.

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
- Protagonist conflict. Tech Nerdiness and PowerPyx say Lucia-only. GTABase shows both. PowerPyx and Tech Nerdiness put Safe Word first.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Company Property (GTABase). gta.wiki's infobox agrees (https://gta.wiki/wiki/The_Missing_Link). Checked 2026-12-05.
- 2026-12-15 (deep dive): Dexerto France says Monty dying during the questioning loses the lockbox codes. games.gg and VGC say lowering him too far kills him and costs the Professional bonus, without mention of codes; gta.wiki says the questioning gives the box numbers. Single-site claim; safest to keep him alive until the questions end.
