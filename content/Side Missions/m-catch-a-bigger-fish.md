---
created: "2026-12-04T18:00"
type: gta-mission
id: m-catch-a-bigger-fish
name: "Catch a Bigger Fish"
chapter: ch01
order: 105
missable: false
kind: side
requires: [m-feng-shui]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Cal texts Jason a fishing challenge after Feng Shui"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/catch-a-bigger-fish"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Catch a Bigger Fish

## Summary

Cal challenges Jason to catch a big stoplight parrotfish out in Gambit Bay.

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

- Also called: Cal's fishing challenge.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Cal texts Jason after Feng Shui. Anchor a boat at the marked spot and catch a stoplight parrotfish over 2 lb. GTABase says the challenge stays active after Chapter 1; only the boat at Jason's house goes, and any boat will do.
- Fail state (2026-12-04): no loss found. GTABase says the challenge stays active after Chapter 1. The boat moored at Jason's house is Chapter 1 only, but the page doesn't say the mission needs it. No source says what failing it does.
- Unlock: Feng Shui, then Cal's text (GTABase). Checked 2026-12-04.
