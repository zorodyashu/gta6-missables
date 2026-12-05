---
created: "2026-12-04T18:00"
type: gta-mission
id: m-yasmanis-payday-loans-jobs
name: "Yasmani's Payday Loans Jobs"
chapter: ch03
order: 172
missable: false
kind: side
requires: [m-yasmanis-jewelry-jobs, m-credit-check]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Buy Yasmani's 1,000-dollar tip at his shop; he texts two payday loan stores"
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
  - "https://www.gtabase.com/gta-6/strangers/yasmanis-payday-loans-jobs"
  - "https://www.keengamer.com/articles/guides/gta-6-all-7-payday-loan-locations-and-payouts/"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Yasmani's Payday Loans Jobs

## Summary

For a fee, Yasmani tips you off about two payday loan stores worth robbing.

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

- Also called: Yasmani's Payday Loan Jobs, the payday loan tip.
- Two of the seven payday loan stores the 100% list needs (C14). The other five are free-roam robberies.

## Research

- Added 2026-12-04 (Backlog item 2). It was an anchor only, and the ledger had it out as a repeatable cash job; every named side mission now gets a note.
- GTABase: needs Yasmani's Jewelry Jobs and Credit Check, then the $1,000 "Buying Info" tip at his shop; the ATM jobs aren't required. He texts two stores (Southside and Rockridge, which may vary). About $12,000 in marked bills per safe. The two stores count toward the 7 of 7 payday loan jobs on the 100% list.
- KeenGamer: payday loan jobs unlock after Credit Check; Yasmani's text marks two targets after the $1,000 tip. Agrees with GTABase, so `verified: true`. Neither says the job can be missed.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Leaving a store before the safe leaves it incomplete, to redo (GTABase).
- Unlock: Yasmani's Jewelry Jobs and Credit Check, then buy his tip (GTABase, KeenGamer). Checked 2026-12-04.
