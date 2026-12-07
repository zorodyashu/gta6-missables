---
created: "2026-12-07T12:00"
type: gta-mission
id: m-yasmanis-bank-jobs
name: "Yasmani's Bank Jobs"
chapter: ch04
order: 244
kind: side
requires: [m-yasmanis-payday-loans-jobs, m-ocean-beach]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Pay Yasmani for a bank tip at his Little Cuba shop"
starts_from:
missable: true
opens_mission: m-ocean-beach
opens_when: complete
opens_chapter: ch04
opens_note: "Chapter 4, after Yasmani's earlier tips; pay him for a bank tip"
closes_mission: m-thats-where-the-money-is
closes_when: complete
closes_chapter: ch04
closes_note: "Yasmani may skip it if you finish That's Where the Money Is… first"
spoiler: minimal
verified: true
reviewed: 2026-12-07
sources:
  - "https://www.powerpyx.com/gta-6-yasmanis-bank-jobs-walkthrough/"
  - "https://games.gg/grand-theft-auto-vi/guides/yasmanis-bank-jobs-without-kills-gta-6/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Yasmani's Bank Jobs

## Summary

For a fee, Yasmani tips you off about small banks worth robbing, safe codes included.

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

- Also called: Yasmani's bank tips, the small bank jobs.
- The warning record for this job is `ms-yasmanis-bank-jobs` (it carries the warning on the site).
- Not the same as Tail the Security Van, which PowerPyx lists as a later job in the same strand. The free-roam bank robberies (22 on the 100% list, C14) are separate and stay available.

## Research

- Added 2026-12-07 (ledger C2, PowerPyx-only names). PowerPyx (walkthrough): an optional Chapter 4 job from Yasmani in Little Cuba, either protagonist. You pay him for the tip and get a safe code. Small banks: the front door can be lock-picked with the Snap Gun, a keypad back door needs a sticky bomb (sets off the alarm). Marked bills are sold back to Yasmani; PowerPyx gives about $20,000 a safe, depending on the bank. In its strand list it sits after Steal the Gold Blammer and before That's Where the Money Is… and Tail the Security Van.
- games.gg (no-kill guide): Chapter 4, after Yasmani's earlier tips (jewelry and payday loan work), pay for a bank tip with the safe code; covers two Shorefront banks, Downtown and Ocean Beach, at $5,000 to $15,000 each. Payouts differ from PowerPyx; neither gives a fixed reward.
- Missable: both pages say finishing That's Where the Money Is… first may skip this job and move Yasmani straight on to Tail the Security Van, and that nothing needed for completion is lost. The same skip is recorded for Steal the Gold Blammer (`ms-gold-blammer`, GTABase and PowerPyx), so it's handled the same way: `missable: true`, closing at That's Where the Money Is…. Two sites agree, so `verified: true` (games.gg's wording is close to PowerPyx's; if it turns out to copy it, drop to `false`).
- Repeatable or available after the story: not stated by either page.
- Order 244: before That's Where the Money Is… (245), which closes it.
- Unlock: Chapter 4 reached, Yasmani's earlier tips done (the payday loan jobs), then pay him for a bank tip (games.gg; PowerPyx says Chapter 4 and the paid tip). Ocean Beach stands in for reaching Chapter 4. Neither names an exact mission. Checked 2026-12-07.
