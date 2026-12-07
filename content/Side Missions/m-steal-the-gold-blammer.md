---
created: "2026-12-04T12:00"
type: gta-mission
id: m-steal-the-gold-blammer
name: "Steal the Gold Blammer"
chapter: ch03
order: 173
kind: side
requires: [m-yasmanis-jewelry-jobs, m-credit-check]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Ask Yasmani for a new tip after one of his payday loan jobs"
starts_from:
missable: true
opens_mission: m-credit-check
opens_when: complete
opens_chapter: ch03
opens_note: "After at least one of Yasmani's payday loan jobs, ask him for a new tip"
closes_mission: m-thats-where-the-money-is
closes_when: complete
closes_chapter: ch04
closes_note: "Yasmani may skip it if you finish That's Where the Money Is… first"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/steal-the-gold-blammer"
  - "https://www.powerpyx.com/?p=381221"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Steal the Gold Blammer

## Summary

Yasmani tips you off about a gold necklace hidden in a Rockridge shop.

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

- The item record for this job is `ms-gold-blammer` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-gold-blammer`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-gold-blammer`.
- 2026-12-04 (Backlog item 8): the payday loan jobs now have a note (`m-yasmanis-payday-loans-jobs`), and GTABase says they need Yasmani's Jewelry Jobs and Credit Check. This job needs only one of the two payday stores, so it takes the payday job's own prerequisites (Prerequisite Rules: first part of a multi-part mission). Credit Check was missing from the old anchor. Order moved from 132 to 173, after Credit Check (170) and the payday loan jobs (172).
- Close (2026-12-04): That's Where the Money Is… now has a note, so the close points at its completion instead of only `closes_chapter: ch04`.
- 2026-12-07: PowerPyx's mission page (https://www.powerpyx.com/?p=381221) agrees: finish Yasmani's Payday Loan Jobs at least once, then ask him for more tips; either protagonist; $15,000; may be skipped if That's Where the Money Is… is done first. Unlock and content agree across two sites, so `verified: true`.
- Unlock: After at least one of Yasmani's payday loan jobs (which need Yasmani's Jewelry Jobs and Credit Check), ask him for a new tip (GTABase, PowerPyx). Checked 2026-12-07. `requires` was `[m-yasmanis-jewelry-jobs]`.
