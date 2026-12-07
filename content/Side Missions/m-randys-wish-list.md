---
created: "2026-12-04T18:00"
type: gta-mission
id: m-randys-wish-list
name: "Randy's Wish List"
chapter: ch03
order: 181
missable: false
kind: side
requires: [m-clonin-keys-makin-gs]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Randy hands over his list after you deliver the Zorrusso"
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
  - "https://www.gtabase.com/gta-6/strangers/randys-wish-list"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-randys-wish-list-car-locations-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Randy's Wish List

## Summary

Randy, a car dealer in Balsero, gives you a list of 15 high-end cars to steal for his showroom.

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

- Also called: Randy's list, Randy's Wish List Jobs. Includes Steal the Coquette D10 (PowerPyx lists it as its own job).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: right after Clonin' Keys, Makin' Gs and the Zorrusso delivery, either protagonist. 15 cars at about $3,150–$20,200 each. Some need Randy's tip first, some are day-only, and one Furia only appears in Chapter 4, so the list can't be finished in Chapter 3. Driving the Banshee through the showroom window earns Capital Offense. No deadline stated.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Damage only lowers the pay, and tip cars appear only after the tip (GTABase).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: it starts from delivering the Zorrusso in Clonin' Keys, Makin' Gs, either protagonist, Randy in Balsero; it counts 16 cars with the Zorrusso included (so 15 to find), paying $3,150 to $20,200, less for damage. It ties the Capital Offense trophy to the Banshee (spelled "Capitol" there; other guides use Capital). It doesn't mention the day-only or Chapter 4 cars, and gives no deadline. Two sources agree on the core, so `verified: true`.
- 2026-12-07 (ledger pass): the Coquette D10 is one of the Wish List cars, on Waxman Island for about $8,500 plus a condition bonus (games.gg, gtaboom). PowerPyx offers it as a separate Chapter 4 job from Randy, and gtaboom says it needs the Key Cloner. Like the Chapter 4 Furia, it may be another reason the list can't be finished in Chapter 3. No site says it can close.
- Unlock: Clonin' Keys, Makin' Gs (GTABase, PowerPyx). Checked 2026-12-07.
