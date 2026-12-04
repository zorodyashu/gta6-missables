---
created: "2026-12-02T18:00"
type: gta-mission
id: m-here-kitty-kitty
name: "Here, Kitty Kitty"
chapter: ch03
order: 70
kind: story
requires: [m-tyrone]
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
  - "https://www.gtabase.com/gta-6/missions/here-kitty-kitty"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Here, Kitty Kitty

## Summary

Jason tracks down a man named Charles to find out where Kitty Litter is coming from.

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
- VGC and Gfinity list Kitty Litter Labs right after this. VGC also lists Spin on This. Both look like collectible or side content, so they have no record.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 prerequisite fix: unchanged, but GTABase adds a second condition: it unlocks after the first part of Dubious Provenance, then going back to Tyrone in La Perle as Jason. Dubious Provenance isn't added to equires, because its later parts come much later and checking it off would hide this mission too long.
- Unlock: Tyrone, plus the first part of Dubious Provenance (GTABase). Dubious Provenance is left out of `requires`; see the prerequisite fix line. Checked 2026-12-03.
