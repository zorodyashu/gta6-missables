---
created: "2026-12-04T18:00"
type: gta-mission
id: m-search-for-tree-effigies
name: "Search for Tree Effigies"
chapter: ch01
order: 242
missable: false
kind: side
requires: [m-skunk-apeology-101]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Kirk texts some time after the first hunt; a search area appears in the Pelican Valley swamps"
starts_from:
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
  - "https://www.gtabase.com/gta-6/strangers/search-for-tree-effigies"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-search-for-tree-effigies-locations-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Search for Tree Effigies

## Summary

Kirk sends you back into the swamp to find three carved effigies on the trees.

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

- Also called: Kirk's second mission, the tree carvings.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 1, either protagonist. Starts with Kirk's text after Skunk Apeology 101, which can take a while. Inspect three carved effigies in a large search area. No reward stated.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Search for the Skunk Ape, Kirk texts (it can take a while) and marks a search area in Pelican Valley, Mariana County; Chapter 1, either protagonist; three effigies in any order; no reward. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: Skunk Apeology 101, then Kirk's text (GTABase, PowerPyx). Checked 2026-12-07.
