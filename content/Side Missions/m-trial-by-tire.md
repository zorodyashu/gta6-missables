---
created: "2026-12-04T18:00"
type: gta-mission
id: m-trial-by-tire
name: "Trial by Tire"
chapter: ch03
order: 263
missable: false
kind: side
requires: [m-the-unknown-stuntman]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint: "The AudaCity crew gets back in touch a few in-game days later; La Perle parking garage"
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
  - "https://www.gtabase.com/gta-6/strangers/trial-by-tire"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-trial-by-tire-meet-the-audacity-engineer-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Trial by Tire

## Summary

The AudaCity engineer puts you through dirt-bike trials in a La Perle parking garage.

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

- Must be played by the same protagonist who did The Unknown Stuntman.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: a few in-game days after The Unknown Stuntman the crew gets back in touch (method not stated, so `trigger` is blank). One trial is timed (about a minute), but failing it just means a retry. No reward.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Play it with the same protagonist as the first mission (GTABase).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: a few in-game days after The Unknown Stuntman you're contacted again (how isn't said, so `trigger` stays blank) and go to a La Perle parking garage; same protagonist as the first mission; a bike course, a rooftop jump trial with just over a minute, then a jump into the water; no reward. It doesn't say what failing the timed trial does. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: The Unknown Stuntman, then a few in-game days (GTABase, PowerPyx). Checked 2026-12-07.
