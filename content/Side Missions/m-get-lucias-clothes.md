---
created: "2026-12-05T18:30"
type: gta-mission
id: m-get-lucias-clothes
name: "Get Lucia's Clothes"
chapter: ch01
order: 106
kind: side
requires: [m-feng-shui]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Andy calls Jason (shown as an unknown caller) some time after Feng Shui"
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
  - "https://www.gtabase.com/gta-6/missions/get-lucias-clothes"
  - "https://www.powerpyx.com/gta-6-get-lucias-clothes-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/coming-home"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Get Lucia's Clothes

## Summary

Andy calls Jason to collect a bag of Lucia's clothes from her at a bar in north Key Lento.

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

- One of the five Coming Home errands. The item record for this errand is `ms-lucias-clothes` (it carries the warning on the site).
- Raises Lucia's relationship (PowerPyx). Doing all the errands starts her at three of four hearts (GTABase, PowerPyx Coming Home pages).

## Research

- Added 2026-12-05, per the owner: each Coming Home errand gets its own mission note, since each can be missed on its own. GTABase lists it as an optional side mission (Chapter 1, giver Lucia), and PowerPyx has its own walkthrough.
- Take the bag to the prison pickup in Coming Home and Lucia changes into the clothes (GTABase and PowerPyx Coming Home pages, gta.wiki). Both sites advise driving carefully so the bag isn't lost, and neither says what happens if it is.
- Neither GTABase nor PowerPyx says when it closes or how it can fail. The close at the start of Coming Home comes from `ms-lucias-clothes`, whose sources say the errands must be done before Lucia is picked up.
- 2026-12-11: Title update (Nov 30): fixes Jason sometimes losing the bag with Lucia's clothes in it (NiaDB patch notes, https://meowdb.com/gta6/patch-notes; Kursiv, https://uz.kursiv.media/en/2026-12-01/gta-6-november-30-patch-notes/).
- Unlock: Feng Shui (PowerPyx gives "Finished Feng Shui" as the requirement; GTABase's Coming Home page puts the errands in the wait before Lucia's release call). Checked 2026-12-05.
