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
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/catch-a-bigger-fish"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-catch-a-bigger-fish-walkthrough/"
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
- Rewards: a Focus increase and the Baited My Tackle trophy (PowerPyx).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Cal texts Jason after Feng Shui. Anchor a boat at the marked spot and catch a stoplight parrotfish over 2 lb. GTABase says the challenge stays active after Chapter 1; only the boat at Jason's house goes, and any boat will do.
- Fail state (2026-12-04): no loss found. GTABase says the challenge stays active after Chapter 1. The boat moored at Jason's house is Chapter 1 only, but the page doesn't say the mission needs it. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: Cal texts Jason after Feng Shui, catch a stoplight parrotfish over 2 lb at the marked Gambit Bay spot from an anchored boat, and any stolen boat will do. It gives the rewards as a Focus increase and the bronze trophy Baited My Tackle, with no cash. The guide itself says nothing on missing it; the author's reply in its comments, from memory, says the challenge vanishes for a while in the story, comes back, and can be finished after the story. That fits GTABase's "stays active". Verified on GTABase + PowerPyx.
- Unlock: Feng Shui, then Cal's text (GTABase; PowerPyx agrees). Checked 2026-12-07.
