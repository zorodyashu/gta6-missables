---
created: "2026-12-04T18:00"
type: gta-mission
id: m-the-audacity
name: "The Audacity"
chapter: ch03
order: 267
missable: false
kind: side
requires: [m-catching-a-whale]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: invitation
trigger_hint: "A launch party invitation about a day after Catching a Whale; Neo Paloma Apartments in Tequesta"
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
  - "https://www.gtabase.com/gta-6/strangers/the-audacity"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-the-audacity-attend-the-launch-party-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Audacity

## Summary

AudaCity throws a launch party for its coin at the Neo Paloma Apartments, with one last jump planned.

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

- Sell the DacityCoin before the final jump: `ms-dacitycoin-sale` carries that warning.
- Also called: the launch party, the DacityCoin mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings. The coin sale inside it is already on the tracker as `ms-dacitycoin-sale`.
- GTABase: about a day after Catching a Whale, a launch party invitation. About $25,000 from selling the coin before the final jump; the coin is worthless after it.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The DacityCoin sale is the loss, already in `ms-dacitycoin-sale` (GTABase, PowerPyx https://www.powerpyx.com/gta-6-the-audacity-attend-the-launch-party-walkthrough/).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: about a day after Catching a Whale, Papa Audacity invites you to the launch party at Neo Paloma Apartments in Tequesta; either protagonist; around $25,000 if you sell the DacityCoin before the final jump. PowerPyx doesn't say what the coin is worth afterwards. Nothing said about missing the mission itself. Two sources agree, so `verified: true`.
- Unlock: Catching a Whale, then the invitation about a day later (GTABase, PowerPyx). Checked 2026-12-07.
