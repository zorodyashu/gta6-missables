---
created: "2026-12-04T18:00"
type: gta-mission
id: m-deliver-packages
name: "Deliver Packages"
chapter: ch04
order: 35
missable: false
kind: side
requires: [m-petes-deliveries-southpoint-airfield, m-petes-deliveries-avery-allen-co]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Pete messages a couple of in-game days after both delivery runs; marker in Leonard County"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/deliver-packages-pilot-pete"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Deliver Packages

## Summary

Pete's last supply run: seven packages to deliver before 08:00.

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

- Also called: Pete's final delivery. It completes Pete's strand for Strangers & Freaks.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: a couple of in-game days after both Pete's Deliveries runs, Pete messages and a marker appears in Leonard County. $20,000 only if all seven land by 08:00.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Late drops only cut the pay; the mission still completes Pete's strand.
- Unlock: both Pete's Deliveries runs, then Pete's message (GTABase names only the Avery Allen run; the other is implied by "both"). Checked 2026-12-04.
