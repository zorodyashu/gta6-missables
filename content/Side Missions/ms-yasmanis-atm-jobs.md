---
created: "2026-12-04T18:00"
type: gta-missable
id: ms-yasmanis-atm-jobs
name: "Rob Yasmani's three ATMs the day he tips you"
for_mission: m-yasmanis-atm-jobs
clue:
missable: true
kind: side-mission
tracking: lookout
start: contact
severity: permanent
protagonist: any
opens_mission: m-credit-check
opens_when: complete
opens_chapter: ch03
opens_note: "After Yasmani's Jewelry Jobs and Credit Check, Yasmani gets in touch with a free tip"
closes_mission:
closes_when:
closes_chapter: ch03
closes_note: "The three marked ATMs are only full for one in-game day after the tip"
hint: "A fence's first tip doesn't keep. Act on it the same day."
trigger: other
trigger_hint: "If Yasmani gets in touch with a free tip about three full ATMs..."
response: "Rob all three marked ATMs before the in-game day is out"
time_limit: "One in-game day"
completion: none
location: "Three ATMs: the Megamart, the Casino and Xero Gas"
requires: []
from_event:
reward: "About $30,000–$40,000 in marked bills"
garage:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/yasmanis-atm-jobs"
  - "https://www.powerpyx.com/?p=381219"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Rob Yasmani's three ATMs the day he tips you

## What

The side mission Yasmani's ATM Jobs. His first tip marks three ATMs that are only full for one in-game day.

## How

When Yasmani's tip arrives (after Yasmani's Jewelry Jobs and Credit Check), go straight out and rip all three ATMs from the wall with a tow truck or winch, or use sticky bombs, then fence the marked bills.

## Notes

- Also called: the towable ATMs, Yasmani's first tip.
- The mission itself is `m-yasmanis-atm-jobs`. Missing it doesn't block Yasmani's later jobs.

## Research

- Added 2026-12-04 as the warning record for `m-yasmanis-atm-jobs` (Backlog item 2, C14).
- GTABase and PowerPyx both say the marked ATMs are only full for one in-game day, and that Yasmani's later jobs still open if you miss it. Two sources agree, so `verified: true`.
- `completion: none`: neither source counts it toward 100%. GTABase's 100% guide says nothing on that checklist can be missed, and its payday loan, bank and vault requirements don't include ATMs.
- `closes_chapter: ch03` is a best estimate; the real limit is the one-day timer.
