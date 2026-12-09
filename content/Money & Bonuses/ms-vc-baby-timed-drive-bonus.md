---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-vc-baby-timed-drive-bonus
name: "VC Baby: timed drive bonus"
clue: "Drive bonus"
missable: true
kind: other
tracking: checklist
start: mission
severity: permanent
protagonist: any
opens_mission: m-vc-baby
opens_when: start
opens_chapter: ch05
opens_note:
closes_mission: m-vc-baby
closes_when: complete
closes_chapter: ch05
closes_note:
hint: "When the clock is running, drive cleanly rather than fast."
trigger:
trigger_hint:
response:
time_limit: "Just under 4 minutes for the drive"
completion: none
location: "The drive across Vice City to the hospital in the northeast"
requires: []
reward: "The mission's top bonus, one tier above Professional"
lost_on: fail
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.powerpyx.com/gta-6-vc-baby-talk-to-mattia-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/vc-baby"
  - "https://ksgamingmedia.com/gta6/chapters/5/"
tags: [gta6, gta6/item, gta6/other, gta6/missable]
---

# VC Baby: timed drive bonus

## What

This mission's top bonus, earned by getting Mattia to the hospital before the birth. It only exists if you agree to help him.

## How

Agree to help, take the key fob once Lucia has distracted Dardan, pick any of Giorgio's cars, and reach the hospital in the northeast before the timer runs out. Avoid crashing. The limit is generous if you drive cleanly.

## Notes

Refusing to help ends the mission at once and skips the drive, so this bonus depends on the choice in `d-help-mattia`. No trophy or 100% item depends on it.

## Research

- PowerPyx says the timer is just under 4 minutes and arriving in time earns a bonus one level above Professional. GTABase says arriving in time earns the mission's top bonus. That's two independent sources in agreement.
- KS Gaming Media lists a timed drive after taking a key fob as time-sensitive, without naming the mission. Leonida Toolkit matches but cites PowerPyx, so it isn't counted as independent.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
