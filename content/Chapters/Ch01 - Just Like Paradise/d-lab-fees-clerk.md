---
created: "2026-12-02T19:00"
type: gta-decision
id: d-lab-fees-clerk
name: "Handling the shop clerk"
mission: m-lab-fees
chapter: ch01
protagonist: jason
moment: "When the shopkeeper says he can't pay"
hint: "Either approach gets the job done."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: minor
affects: [character]
consequence_at:
reversible: reload
recommended:
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://meowdb.com/gta6/choices"
  - "https://powerpyx.com/gta-6-lab-fees-collect-brians-rent-walkthrough"
  - "https://finalboss.io/gta-6-chapter-1-walkthrough"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-lab-fees-mission-walkthrough/"
  - "https://gta.wiki/wiki/Lab_Fees"
tags: [gta6, gta6/decision]
---

# Handling the shop clerk

## Situation

The Moonstone clerk claims he has no rent money. Jason can try to calm things down or lean on him.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-lab-fees-clerk.a | Defuse | He gives in and points Jason to the acid in the back. | A cleaner job, which reportedly counts toward a Professional criminal profile |  |  |  |
| d-lab-fees-clerk.b | Threaten | He gives in and points Jason to the acid in the back. | Same payout |  |  |  |

## Recommendation

No wrong answer. The mission plays out the same and pays the same.

## Notes

## Research

- Only MeowDB lists the Defuse and Threaten options, and the criminal-profile effect. PowerPyx and FinalBoss describe a single punch with no dialogue choice. That's why `verified: false`. Impact is `minor` only because of the possible profile effect. If that's wrong, it's `none`.
- 2026-12-04 second-source pass: no new source. Beebom's and games.gg's choices guides don't cover the clerk.
- 2026-12-07: games.gg's Lab Fees walkthrough agrees with MeowDB: Defuse and Threaten both end with the clerk admitting he has no cash and pointing Jason to the acid in the back (after a short standoff over his bat), and it ties clean, low-aggression play to a Professional criminal profile. gta.wiki's Lab Fees page also describes a calm or threatening approach with the same result. Verified on the two options. games.gg alone also lists an "Aim Weapon" option that skips the bat standoff; not added as a choice until a second site shows it as a prompt.
