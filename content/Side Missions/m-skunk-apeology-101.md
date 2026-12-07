---
created: "2026-12-04T18:00"
type: gta-mission
id: m-skunk-apeology-101
name: "Skunk Apeology 101"
chapter: ch01
order: 241
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: flyer
trigger_hint: "A Skunk Ape flyer, such as the one at Skeeter's bar in Hamlet; night only"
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
  - "https://www.gtabase.com/gta-6/strangers/search-for-the-skunk-ape"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-search-for-the-skunk-ape-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Skunk Apeology 101

## Summary

A cryptid hunter named Kirk takes you into the Mariana County swamps at night to look for signs of the creature he calls Mr. Mangrove.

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

- Also called: Search for the Skunk Ape, Search Skunk Ape, Kirk's first mission.
- Kirk's strand counts toward the Strangers & Freaks trophy (see [[GTA 6 Coverage Ledger]]).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Chapter 1, either protagonist, night only (sleep to skip ahead). Reading a Skunk Ape flyer adds Kirk as a contact; calling him puts a marker near Pelican River. Reward: $1,000 from Kirk (comments report $500 in some runs). A few dialogue picks, with no stated effect. Nothing said about it being missable.
- PowerPyx lists it as Search for the Skunk Ape, first in Kirk's strand. The order 241 puts it with the other free-roam Chapter 1 strands.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase commenters say the pay is $500 if you're caught and $1,000 if you escape; unconfirmed, cash only.
- 2026-12-07: PowerPyx's own walkthrough (it gives both names) agrees with GTABase: read a Skunk Ape flyer such as the one at Skeeter's bar in Hamlet, call Kirk, then meet him near Pelican River at night (sleep to skip); Chapter 1, either protagonist; $1,000 from Kirk. It doesn't mention a lower pay if caught. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: no mission. Read one of Kirk's flyers and call him, then play at night (GTABase, PowerPyx). Checked 2026-12-07.
