---
created: "2026-12-03T09:00"
type: gta-mission
id: m-retest-freddies-defenses
name: "Retest Freddie's Defenses"
chapter: ch01
order: 236
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Freddie texts a few days after you first break into his compound"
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
  - "https://www.gtabase.com/gta-6/strangers/retest-freddies-defenses"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.powerpyx.com/gta-6-retest-freddies-defenses-walkthrough/"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-retest-freddies-defenses-mission-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Retest Freddie's Defenses

## Summary

A survivalist whose compound you broke into wants you to test his security again.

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

- Also called: Freddie's compound, the prepper, the hurricane mission.
- Starts after you break into Freddie's compound north of Lake Leonida once (any time), then wait a few in-game days for his text.
- Counts toward Strangers & Freaks (Freddie is one of the 8 strands; see [[GTA 6 Coverage Ledger]]).

## Research

- GTABase: Chapter 1, either protagonist. Get past mines and drones, go in through the water tower roof, and take Freddie's tour. Reward $5,000, and it turns on hurricanes in Leonida's weather. Ends with a choice (d-freddie-hurricane).
- Nothing in it is reported as missable; the strand stays open after the story (GTABase index). This record exists because of the decision. (Single source until 2026-12-07.)
- `order: 236` places it with the other Chapter 1 side content.
- Found in the 2026-12-03 Strangers & Freaks sweep. See [[GTA 6 Coverage Ledger]].
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: it ends either way and Freddie pays; the choice is in `d-freddie-hurricane`.
- 2026-12-07: PowerPyx's own walkthrough and games.gg agree with GTABase on the start (break into the compound once, unmarked; Freddie gets back in touch a few in-game days later), either protagonist, the water-tower way in past mines and drones, the tour, and hurricanes being unlocked. Both say any chapter. Pay disagrees: PowerPyx and games.gg both say $10,000, GTABase $5,000, so $10,000 is the better-supported figure. PowerPyx says leaving or staying both complete it; games.gg says the choice affects rewards without saying how. `verified: true` on the start, task and unlock.
- Unlock: no mission. Break into Freddie's compound once, then wait a few in-game days for his message (GTABase, PowerPyx, games.gg). Checked 2026-12-07.
