---
created: "2026-12-04T18:00"
type: gta-mission
id: m-yasmanis-atm-jobs
name: "Yasmani's ATM Jobs"
chapter: ch03
order: 171
missable: true
kind: side
requires: [m-yasmanis-jewelry-jobs, m-credit-check]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Yasmani gets in touch with a free tip after Credit Check: three full ATMs"
starts_from:
opens_mission: m-credit-check
opens_when: complete
opens_chapter: ch03
opens_note: "After Yasmani's Jewelry Jobs and Credit Check, Yasmani gets in touch with a free tip"
closes_mission:
closes_when:
closes_chapter: ch03
closes_note: "The three marked ATMs are only full for one in-game day after the tip. Yasmani's later jobs still open if you miss it."
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/yasmanis-atm-jobs"
  - "https://www.powerpyx.com/?p=381219"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Yasmani's ATM Jobs

## Summary

Yasmani's first free tip: three ATMs, freshly filled, to rip out of the wall and crack open.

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

- Also called: the towable ATMs, Yasmani's first tip.
- The warning record is `ms-yasmanis-atm-jobs`.

## Research

- Added 2026-12-04 (Backlog item 2). The ledger had it out as a repeatable cash job, but the named job is timed, so it also gets a warning `ms-`.
- GTABase: after Yasmani's Jewelry Jobs and Credit Check, Yasmani gets in touch some time later. Three marked ATMs (Megamart, the Casino, Xero Gas), full for one in-game day; about $30,000–$40,000 in marked bills. If you miss them, his next jobs are still offered.
- PowerPyx: same unlock, first tip free, and missable because the ATMs are only full for one in-game day. Two sources agree, so `verified: true`.
- GTABase's Robberies menu lists other towable ATMs across Leonida, so only this tip's marked ATMs are lost. Neither source says the job counts toward 100%.
- Close: no mission; the one-day timer. `closes_chapter: ch03` is a best estimate, since the tip comes well before the Cartel Heist.
- Unlock: Yasmani's Jewelry Jobs and Credit Check, then Yasmani gets in touch (GTABase, PowerPyx). Checked 2026-12-04.
