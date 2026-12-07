---
created: "2026-12-04T18:00"
type: gta-mission
id: m-tail-the-security-van
name: "Tail the Security Van"
chapter: ch04
order: 246
missable: false
kind: side
requires: [m-thats-where-the-money-is, m-yasmanis-payday-loans-jobs]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Pay Yasmani 10,000 dollars for a van tip, at his shop or by phone"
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
  - "https://www.gtabase.com/gta-6/strangers/tail-the-security-van"
  - "https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-yasmani-tail-the-security-van-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Tail the Security Van

## Summary

For a price, Yasmani sells tips on security vans you can follow to a bank vault.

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

- Also called: Yasmani's van tips, the bank vaults. Not the same as Yasmani's Bank Jobs (`m-yasmanis-bank-jobs`).
- The 100% list needs all 8 vaults (C14).

## Research

- Added 2026-12-04 (Backlog item 2). The ledger had it out as repeatable; it's a named mission, so it gets a note. Nothing in it can be lost.
- GTABase: needs Yasmani's Payday Loans Jobs and That's Where the Money Is…, then a $10,000 tip. GTABase lists it in Chapter 3, but That's Where the Money Is… comes after VCIA Takedown, so it's filed in Chapter 4 (a comment there says the same). Each tip is good for a limited time, but tips can be bought again. Up to about $205,000 at the big Lombank branches. Trophy: Maximum Withdrawal for five vaults.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: the tip lasts a limited time and the vault door opens only while cash is delivered, but tips can be bought again (ledger C14).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: after That's Where the Money Is…, pay Yasmani $10,000 for a tip; either protagonist; tail the van to a bank, rob the vault, lose the police and sell the marked bills to Yasmani. PowerPyx puts it in Chapter 4 (matching this note's filing) and says a vault typically pays around $100,000 (GTABase gives up to about $205,000 at the big branches). It lists Yasmani's Bank Jobs as a separate, earlier job (now `m-yasmanis-bank-jobs`), so that alias is dropped. No tip length, trophy or missable note there. Two sources agree, so `verified: true`.
- Unlock: Yasmani's Payday Loans Jobs and That's Where the Money Is…, then buy a tip (GTABase; PowerPyx names That's Where the Money Is… and the tip). Checked 2026-12-07.
