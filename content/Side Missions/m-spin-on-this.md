---
created: "2026-12-04T18:00"
type: gta-mission
id: m-spin-on-this
name: "Spin On This"
chapter: ch03
order: 74
missable: false
kind: side
requires: [m-here-kitty-kitty]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: encounter
trigger_hint: "After enough labs, go to the diner outside Grayson"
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
  - "https://www.gtabase.com/gta-6/strangers/spin-on-this"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-spin-on-this-shut-down-the-labs-walkthrough/"
  - "https://finalboss.io/gta-6-kitty-litter-labs"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Spin On This

## Summary

Tyrone's lab hunt leads to a motel outside Grayson that hides a bigger operation.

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

- Also called: Tyrone's final mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: opens once enough Kitty Litter labs are destroyed (the number isn't given). $10,000 and the hidden trophy Spin On This!. Staying hidden changes a scene but nothing is lost.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Being spotted only changes how the clerk is dealt with (GTABase, PowerPyx https://www.powerpyx.com/gta-6-spin-on-this-shut-down-the-labs-walkthrough/).
- 2026-12-07: PowerPyx's own walkthrough and FinalBoss's Kitty Litter page agree with GTABase: it opens after enough labs (FinalBoss: 15 labs bring Tyrone's call; PowerPyx gives no number), starts at the diner outside Grayson, the lab is under the motel to the east, and it pays $10,000 with the Spin On This! trophy. PowerPyx says being spotted only changes who deals with the clerk. Both say Jason starts it, and the strand's story mission and Collect Tyrone's Gift are Jason's, so `protagonist` changed from any to jason. FinalBoss adds the diner marker may not appear if certain lab clues were skipped. Two sources agree, so `verified: true`.
- Unlock: enough of Take Out Kitty Litter's labs, then Tyrone's call (GTABase, PowerPyx; FinalBoss says 15). Only part of that strand is needed, so it's anchored at Here, Kitty Kitty, the strand's own prerequisite. Checked 2026-12-07.
