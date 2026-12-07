---
created: "2026-12-04T18:00"
type: gta-mission
id: m-brets-hunting-decks
name: "Bret's Hunting Decks"
chapter: ch02
order: 166
missable: false
kind: side
requires: [m-veteran-hunted]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Bret texts each new target deck after Veteran Hunted"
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
  - "https://www.gtabase.com/gta-6/strangers/brets-hunting-decks"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Bret's Hunting Decks

## Summary

Bret Vogel sends Jason decks of animals to hunt and bring back in good condition.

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

- Also called: Bret's Target Decks, the hunting decks.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Jason only, after Veteran Hunted; Bret texts the next of 15 decks as each is finished. Rewards: cash per deck, a camo outfit, the SMS-01, a shirt, the Fair Game trophy and Bret's Rebel truck. The decks stay available after the story. Red Bull's 100% list needs all 15 (C13).
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase adds that the decks stay available after the story; a damaged carcass just doesn't count, so you hunt again.
- 2026-12-07: PowerPyx's deck guide agrees: after Veteran Hunted Bret texts the hunts, Jason only (solo), 15 decks, cash on each that depends on condition, a Killtelligence camo hunting outfit (deck 4), the Shrewsberry SMS-01 and Killtelligence Provisions Shirt (deck 9) and Bret's Rebel (deck 15). It also lists the Wartham W-22 from deck 1. It doesn't mention the Fair Game trophy or post-story availability, and says nothing about missing them. If Bret's text doesn't come, it suggests a save and reload. Verified on GTABase + PowerPyx.
- Unlock: Veteran Hunted, then Bret's texts (GTABase; PowerPyx agrees). Checked 2026-12-07.
