---
created: "2026-12-02T18:00"
type: gta-mission
id: m-ambulance-chaser
name: "Ambulance Chaser"
chapter: ch02
order: 20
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/ambulance-chaser"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Ambulance Chaser

## Summary

Lucia has to ditch the ambulance from the hospital escape before the cops find it, and catches a gang trying to steal it.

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
- GTABase, VGC, Dexerto, Red Bull, and Gfinity put it second in the chapter. PowerPyx and Beebom place it much later, after Painkiller Supplier. Tech Nerdiness places it fifth.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-20 (missables sweep): Spawning Point says to clear it before the checking balance reaches $15,000, and lootmapped says its objective can vanish if left. GTABase says Checking Out waits until every available main mission is done (see [[m-checking-out]]), so it isn't treated as missable. Ruled out in the ledger.
- Unlock: What's in the Bag?: marked the first time you leave the motel room (GTABase). Checked 2026-12-03.
