---
created: "2026-12-03T00:30"
type: gta-missable
id: ms-gold-blammer
name: "Steal the Gold Blammer"
for_mission: m-steal-the-gold-blammer
clue: "A fence's tip"
missable: true
kind: side-mission
tracking: checklist
start: you
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch03
opens_note: "After at least one of Yasmani's payday loan jobs, ask him for a new tip"
closes_mission: m-thats-where-the-money-is
closes_when: complete
closes_chapter: ch04
closes_note: "Yasmani may skip it if you finish That's Where the Money Is… first"
hint: "Do the fence's smaller jobs in the order he gives them."
trigger:
trigger_hint: "Ask Yasmani for a new tip after one of his payday loan jobs"
response:
time_limit:
completion: none
location: "One of four Rockridge shops; Yasmani's shop in Little Cuba"
requires: []
reward: "$15,000 when you sell the necklace to Yasmani"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/steal-the-gold-blammer"
  - "https://www.powerpyx.com/gta-6-yasmani-steal-the-gold-blammer-walkthrough/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Steal the Gold Blammer

## What

One of Yasmani's tips: a gold necklace hidden in a Rockridge shop, worth $15,000 to him. If you jump ahead to his bank job, he may never offer it.

## How

After at least one payday loan job, ask Yasmani for a new tip at his Little Cuba shop. Search the four shops he names (Vice City Gun & Pawn, Dorado Pawn, Emilio's Auto Center, La Madre Cafeteria) for the necklace, then sell it to him. Police attention makes it harder but doesn't fail it.

## Notes

- Also called: the Gold Blammer necklace, Yasmani's necklace job.
- The necklace can be in a different shop on each playthrough, or after a reload.
- Do it before That's Where the Money Is… (Chapter 4).

## Research

- GTABase (mission page): if That's Where the Money Is… is finished first, Yasmani may skip this and go straight to Tail the Security Van. GTABase adds that nothing counting toward completion is lost, so `completion: none`. The $15,000 is still lost.
- Single source, so `verified: false`. PowerPyx marks Yasmani's jobs as skippable but doesn't mention the skip.
- `closes_chapter: ch04` is where That's Where the Money Is… sits, used as the outer limit.
- Found in the 2026-12-02 fail-state check. See [[GTA 6 Coverage Ledger]].
- 2026-12-04 second-source pass: PowerPyx's own Steal the Gold Blammer walkthrough says finishing That's Where the Money Is… first may skip straight to Yasmani's last job, that the skip doesn't cost anything completion-related, and that the reward is $15,000. Agrees with GTABase, so `verified: true`.
