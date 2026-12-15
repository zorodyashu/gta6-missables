---
created: "2026-12-04T18:00"
type: gta-mission
id: m-wymans-classic-car-collection
name: "Wyman's Classic Car Collection (Ultimate Edition)"
chapter: ch02
order: 167
missable: true
kind: side
requires: [m-thrillbillies]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Wyman texts some time after you pick up his Dominator Buggy"
starts_from:
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "Ultimate Edition only. After Thrillbillies, once you pick up Wyman's Dominator Buggy at Paradise RV Park"
closes_mission:
closes_when:
closes_chapter: ch03
closes_note: "Pay Wyman for the first car (the Transgressor) by the end of Chapter 3. Player reports say that from about Chapter 4 he stops accepting that payment, which blocks the whole collection. No deadline is reported for the other four cars"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/wymans-classic-car-collection"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Wyman's Classic Car Collection (Ultimate Edition)

## Summary

Wyman asks you to scan five wrecks so he can restore them, then sells you the finished cars.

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

- Also called: Find Cars for Wyman, Wyman's project cars.
- The warning record is `ms-wymans-classic-cars` (Vehicles). Its window is copied here.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note. The window is carried over from `ms-wymans-classic-cars`, which carries the warning on the site.
- GTABase: Ultimate Edition only. After Thrillbillies and picking up Wyman's Dominator Buggy, Wyman texts. Scan 15 spots on five wrecks and pay $1,500 per car. The fifth car needs the other four, a few days and a call. A community tip there says Wyman may stop taking the first payment from about Chapter 4.
- 2026-12-05: close moved to the end of Chapter 2, the earliest claim (Gamerch), as a placeholder. See `ms-wymans-classic-cars`.
- 2026-12-05 correction: back to closing at the end of Chapter 3. The Chapter 2 claim was a misreading of Gamerch, whose warning is about Thrillbillies. See `ms-wymans-classic-cars`.
- 2026-12-07: PowerPyx's mission page agrees on the unlock: after Thrillbillies comes Wyman's Dominator Buggy pickup, then Wyman gets in touch about the cars; Ultimate Edition only; either protagonist. It agrees on the five rebuilt cars and the late-start bug (from about Chapter 4 he may not take the first payment). Fees differ slightly: PowerPyx gives $1,500 for the first car and $1,000 for the last, GTABase $1,500 each. Unlock and content agree, so `verified: true`.
- Unlock: Thrillbillies, then the Buggy pickup and Wyman's message (GTABase, PowerPyx). The pickup isn't tracked, so Thrillbillies is the anchor. Checked 2026-12-07.
- 2026-12-15 (deep dive): PowerPyx re-read (published 2026-11-30): Chapter 3 start works, Chapter 4 or later may block the first payment; Deviant costs $1,000, Transgressor $1,500. No new deadline. See `ms-wymans-classic-cars`.
