---
created: "2026-12-04T18:00"
type: gta-mission
id: m-hit-kingpin-bowling
name: "Hit Kingpin Bowling"
chapter: ch02
order: 158
missable: false
kind: side
requires: [m-coffee-break]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "One of the jobs marked on the map after Coffee Break"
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
  - "https://www.gtabase.com/gta-6/missions/hit-kingpin-bowling"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-hit-kingpin-bowling-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Hit Kingpin Bowling

## Summary

Lucia and Jason rob a bowling alley run by a gang, with three valuables worth taking.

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

- Also called: Kingpin Bowling, the bowling alley robbery, Let's Go Bowling.
- The trophy and the shotgun are in `ms-lets-go-bowling` (vault only, because the alley respawns).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: one of four jobs marked after Coffee Break, either protagonist. Loot a watch, the Gutterball Moreland 850 shotgun and the office safe (sticky bombs). If you miss a valuable the alley respawns weeks later in Chapter 3, so neither the trophy nor the job is lost. PowerPyx lists it between Hit Avery Pawn and Impounded Vehicle.
- Fail state (2026-12-04): no loss found. GTABase says the alley respawns during Chapter 3 and Let's Go Bowling isn't missable, so missed valuables can be taken later. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: one of four optional jobs marked after Coffee Break, either protagonist, the Port Gellhorn alley held by Kolt & Associates, three valuables (a Luxury Watch, the Gutterball Moreland 850 shotgun, the office safe opened with sticky bombs), cash that depends on what you sell, and the bronze trophy Let's Go Bowling for all three. It also says it isn't missable: the alley respawns in Chapter 3 after a few in-game weeks, so missed valuables and the trophy can still be had. Verified on GTABase + PowerPyx.
- Unlock: Coffee Break (GTABase; PowerPyx's walkthrough agrees). Checked 2026-12-07.
