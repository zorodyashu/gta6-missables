---
created: "2026-12-02T18:00"
type: gta-mission
id: m-overnight-charges
name: "Overnight Charges"
chapter: ch02
order: 40
kind: story
requires: [m-whats-in-the-bag]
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
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/overnight-charges"
  - "https://gamingpromax.com/gta-6-overnight-charges-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Overnight Charges

## Summary

Lucia asks at the motel front desk how much is owed on the room.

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
- 2026-12-07: GamingProMax's walkthrough agrees: it becomes available after What's in the Bag?, and Take Care of Jason doesn't need to be finished first; Lucia; see Linda at the motel reception.
- Unlock: marked on the map after What's in the Bag? (PowerPyx, GamingProMax). Take Care of Jason doesn't gate it (GamingProMax). Checked 2026-12-07. `requires` was [m-take-care-of-jason], an unsourced anchor.
