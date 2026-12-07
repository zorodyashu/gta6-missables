---
created: "2026-12-04T18:00"
type: gta-mission
id: m-the-impaler
name: "The Impaler"
chapter: ch03
order: 186
missable: false
kind: side
requires: [m-mall-rats]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "A few in-game days after Mall Rats, Billy calls and Wyman texts; reply to Wyman"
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
  - "https://www.gtabase.com/gta-6/strangers/the-impaler"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-the-impaler-steal-the-impaler-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Impaler

## Summary

Billy's crew needs a police cruiser, and the only one is in the Ambrosia impound.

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

- Also called: Billy's fourth job, the cop car job.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: a few in-game days after Mall Rats, Billy calls and Wyman texts; replying to Wyman marks it. No reward or trophy. GTABase calls it both Billy's second and fourth job.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Reached only through Twist Wrist, Smash, Grab; whether Billy's strand closes at Checking Out is disputed (`ms-thrillbillies`).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after Thrillbillies, Twist Wrist, Smash, Grab and Mall Rats, a few in-game days pass, Billy calls and Wyman texts; reply to Wyman to mark it. Either protagonist. Steal the only police cruiser from the Ambrosia impound and deliver it undamaged; no reward. Nothing about missing it or Checking Out. Two sources agree, so `verified: true`.
- Unlock: Mall Rats (after Billy's earlier jobs), then Billy's call and Wyman's text (GTABase, PowerPyx). Checked 2026-12-07.
