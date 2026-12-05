---
created: "2026-12-02T18:00"
type: gta-mission
id: m-how-do-i-look
name: "How Do I Look?"
chapter: ch02
order: 90
kind: story
requires: [m-girls-trip]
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
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/how-do-i-look"
  - "https://www.gtabase.com/gta-6/missions/painkiller-supplier"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# How Do I Look?

## Summary

Lucia buys new clothes, at any shop or cheap at Bargain World.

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
- Same sourcing as m-new-look.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: opens after Girl's Trip (PowerPyx mission page, https://www.powerpyx.com/gta-6-how-do-i-look-walkthrough/). That agrees with GTABase's Painkiller Supplier page, which lists it among the missions open during the wait after Girls' Trip. Checked 2026-12-04. `requires` was [m-new-look] from list order until 2026-12-03.
