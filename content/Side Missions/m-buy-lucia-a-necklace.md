---
created: "2026-12-05T18:30"
type: gta-mission
id: m-buy-lucia-a-necklace
name: "Buy Lucia a Necklace"
chapter: ch01
order: 103
kind: side
requires: [m-feng-shui]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: 
trigger_hint: 
starts_from:
missable: true
opens_mission: m-feng-shui
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission: m-coming-home
closes_when: start
closes_chapter: ch01
closes_note: "Do it before you pick Lucia up. GTABase and PowerPyx give no close of their own; the item record's sources put it at Coming Home"
spoiler: minimal
verified: true
reviewed: 2026-12-05
sources:
  - "https://www.gtabase.com/gta-6/missions/buy-lucia-a-necklace"
  - "https://www.powerpyx.com/gta-6-buy-lucia-a-necklace-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/coming-home"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Buy Lucia a Necklace

## Summary

Jason buys Lucia an engraved gold chain at The Siren's Chest in south Key Lento.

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

- One of the five Coming Home errands. The item record for this errand is `ms-lucias-necklace` (it carries the warning on the site).
- Raises Lucia's relationship (PowerPyx). Doing all the errands starts her at three of four hearts (GTABase, PowerPyx Coming Home pages).

## Research

- Added 2026-12-05, per the owner: each Coming Home errand gets its own mission note, since each can be missed on its own. GTABase lists it as an optional side mission (Chapter 1, giver Lucia), and PowerPyx has its own walkthrough.
- $475. GTABase, PowerPyx and games.gg say the necklace is used again in Chapter 2. Of Zen and Computing gives the end of Chapter 1 as its lock instead of Coming Home.
- Neither GTABase nor PowerPyx says when it closes or how it can fail. The close at the start of Coming Home comes from `ms-lucias-necklace`, whose sources say the errands must be done before Lucia is picked up.
- Unlock: Feng Shui (PowerPyx gives "Finished Feng Shui" as the requirement; GTABase's Coming Home page puts the errands in the wait before Lucia's release call). Checked 2026-12-05.
