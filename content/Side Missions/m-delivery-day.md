---
created: "2026-12-04T18:00"
type: gta-mission
id: m-delivery-day
name: "Delivery Day"
chapter: ch04
order: 22
missable: false
kind: side
requires: [m-mansion-thrax]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint: "Randy gets in touch within a day of Mansion Thrax"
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
  - "https://www.gtabase.com/gta-6/strangers/delivery-day"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-delivery-day-meet-randy-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Delivery Day

## Summary

Randy needs an escort for a convoy of his cars down to the port.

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

- You pick the Mamba GT or the Thrax to drive. GTABase gives no effect, so there's no decision record.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after the Wish List, Dale Mamba and Mansion Thrax, Randy gets in touch within a day (method not stated, so `trigger` is blank). $25,000 and the Supply & Demand trophy.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: after the full Wish List, Dale Mamba and Mansion Thrax, Randy gets in touch within a day (call or text not stated), either protagonist, pick the Mamba or the Thrax and fight off an attack on the way to the port, $25,000 and the bronze trophy Supply & Demand. Nothing on missing it. Chapter corrected to ch04 (was ch03, order 184): PowerPyx says Chapter 4, and it needs the full Wish List, which GTABase says can't be finished before Chapter 4. Verified on GTABase + PowerPyx.
- Unlock: Mansion Thrax, then Randy's contact (GTABase; PowerPyx agrees). Checked 2026-12-07.
- 2026-12-15: Beebom's Chapter 4 missables table (https://beebom.com/gta-6-chapter-4-missables-items/) gives Randy's Mamba and Thrax "before Chapter 4 ends", and Beatcop's Chapter 4 page lists Randy's wish list as locked at Sunset but also says the Mamba can be claimed later. Neither says the cars are lost. Against: GTABase says a started strand stays open after the story, and PowerPyx lists no missable trophy (Delivery Day gives Supply & Demand). Kept not missable; hub Open Questions.
- 2026-12-15 (deep dive): Randy's chain after Sunset: gta.wiki's Wish List page (read) has no missable warning and an empty failure section, and says Delivery Day follows the finished list and the Tempesta comes in Collect the Tempesta. PowerPyx's wish-list page (2026-11-25) gives only a Chapter 3 requirement. Beatcop and Beebom list the Mamba and Thrax as locked before Chapter 4 ends, and Beatcop says the Mamba car can be claimed later while the wish-list entry cannot; no site says the cars are lost, and none confirms they can be finished after Sunset or after the story. Unchanged.
