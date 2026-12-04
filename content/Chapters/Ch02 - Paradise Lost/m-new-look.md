---
created: "2026-12-02T18:00"
type: gta-mission
id: m-new-look
name: "New Look"
chapter: ch02
order: 80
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
  - "https://www.gtabase.com/gta-6/missions/new-look"
  - "https://www.gtabase.com/gta-6/missions/painkiller-supplier"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# New Look

## Summary

Lucia gets a new hairstyle at the Pearl House Hair Salon.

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
- A short objective. GTABase, PowerPyx, and Beebom number it as a main mission. Not in the lean lists.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: not stated per mission. GTABase's Painkiller Supplier page lists it among missions open during the wait after Girls' Trip, alongside Moses, so it can't need Moses. Anchored at Girls' Trip; it may open earlier. Unconfirmed. Checked 2026-12-03. `requires` was [m-moses], which came from list order. Re-checked 2026-12-04 (GTABase mission page, PowerPyx and VGC hubs): still not stated.
