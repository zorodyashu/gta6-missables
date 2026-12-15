---
created: "2026-12-04T18:00"
type: gta-mission
id: m-mansion-thrax
name: "Mansion Thrax"
chapter: ch04
order: 21
missable: false
kind: side
requires: [m-randys-wish-list, m-dale-mamba]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Randy calls about a day after the last car on his list"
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
  - "https://www.gtabase.com/gta-6/strangers/mansion-thrax"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-mansion-thrax-steal-the-truffade-thrax-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Mansion Thrax

## Summary

Randy calls about a Thrax parked at a spa on Dalton Island.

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

- Also called: Randy's third mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after every Wish List car and Dale Mamba, Randy calls about a day later. $31,510.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: needs every Wish List car and Dale Mamba, Randy gets in touch about a day later about a Thrax on Dalton Island, either protagonist, steal it from the spa club and take the ferry back, $31,510, no trophy. Nothing on missing it. Chapter corrected to ch04 (was ch03, order 183): PowerPyx's info box says Chapter 4, and GTABase's own Wish List page says one Furia only appears in Chapter 4, so the full list, and this job, can't be done earlier. PowerPyx doesn't say whether Randy calls or texts. Verified on GTABase + PowerPyx.
- Unlock: Randy's Wish List (all 15) and Dale Mamba, then Randy's call (GTABase; PowerPyx agrees). Checked 2026-12-07.
- 2026-12-15: Beebom's Chapter 4 missables table (https://beebom.com/gta-6-chapter-4-missables-items/) gives Randy's Mamba and Thrax "before Chapter 4 ends", and Beatcop's Chapter 4 page lists Randy's wish list as locked at Sunset but also says the Mamba can be claimed later. Neither says the cars are lost. Against: GTABase says a started strand stays open after the story, and PowerPyx lists no missable trophy (Delivery Day gives Supply & Demand). Kept not missable; hub Open Questions.
- 2026-12-15 (deep dive): Randy's chain after Sunset: gta.wiki's Wish List page (read) has no missable warning and an empty failure section, and says Delivery Day follows the finished list and the Tempesta comes in Collect the Tempesta. PowerPyx's wish-list page (2026-11-25) gives only a Chapter 3 requirement. Beatcop and Beebom list the Mamba and Thrax as locked before Chapter 4 ends, and Beatcop says the Mamba car can be claimed later while the wish-list entry cannot; no site says the cars are lost, and none confirms they can be finished after Sunset or after the story. Unchanged.
