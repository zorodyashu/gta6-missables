---
created: "2026-12-04T18:00"
type: gta-mission
id: m-the-unknown-stuntman
name: "The Unknown Stuntman"
chapter: ch03
order: 262
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: flyer
trigger_hint: "A stunt show poster in the Bayside Apartments lobby; the stuntman is in the park at the south end of Ocean Beach"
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
  - "https://www.gtabase.com/gta-6/strangers/the-unknown-stuntman"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-the-unknown-stuntman-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Unknown Stuntman

## Summary

A stunt show poster leads you to Papa Audacity's crew setting up a jump at Ocean Beach.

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

- Also called: Papa Audacity's first mission. The protagonist who plays it has to play the next one too.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: read the poster in the Bayside lobby, then talk to the stuntman in the park. No reward. Papa Audacity's strand counts toward Strangers & Freaks.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: a poster in the Bayside Apartments lobby (Chapter 3), the stuntman in the park at the south end of Ocean Beach, either protagonist, no reward; Trial by Tire follows a few in-game days later. PowerPyx lists no required mission and doesn't mention the same-protagonist rule. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: no mission. The poster in the Bayside lobby (GTABase, PowerPyx; PowerPyx lists the requirement as none). Bayside is home from Dealer's Choice on, but no source says so outright, so `requires` is empty. Checked 2026-12-07.
