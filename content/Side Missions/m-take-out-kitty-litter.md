---
created: "2026-12-04T18:00"
type: gta-mission
id: m-take-out-kitty-litter
name: "Take Out Kitty Litter"
chapter: ch03
order: 72
missable: false
kind: side
requires: [m-here-kitty-kitty]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "Tyrone assigns the first lab right after Here, Kitty Kitty"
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
  - "https://www.gtabase.com/gta-6/strangers/take-out-kitty-litter"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-all-kitty-litter-lab-locations/"
  - "https://finalboss.io/gta-6-kitty-litter-labs"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Take Out Kitty Litter

## Summary

Tyrone pays you to find and burn down the Kitty Litter drug labs around Vice City.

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

- Also called: Tyrone's Synthetic Labs, the Kitty Litter labs.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: right after Here, Kitty Kitty, either protagonist. 13 labs at $2,000 or $2,500 each; they can still be done after the story.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: labs can still be done after the story; a fight can burn a lab, with no stated loss.
- 2026-12-07: PowerPyx's lab guide agrees with GTABase: the hunt starts from Here, Kitty Kitty; labs pay $2,000 or $2,500 via BuckMe; PowerPyx says labs aren't missable and can be done after the story. Lab counts differ: PowerPyx says 14 but lists 13, GTABase 13, FinalBoss 20. FinalBoss says Jason plays it; GTABase says either, so `protagonist` left as any. Two sources agree on start, pay and no deadline, so `verified: true`.
- Unlock: Here, Kitty Kitty (GTABase, PowerPyx, FinalBoss). Checked 2026-12-07.
