---
created: "2026-12-02T22:30"
type: gta-decision
id: d-no-paws-clause-reward
name: "Gun or cash"
clue: "The hideout reward"
mission: m-no-paws-clause
chapter: ch03
protagonist: any
moment: "At the hideout, at the end of the mission"
hint: "Money is easy to come by. One-of-a-kind items aren't."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: major
affects: [missables, money]
consequence_at:
reversible: unknown
recommended: d-no-paws-clause-reward.a
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/no-paws-clause"
  - "https://www.gtabase.com/gta-6/weapons/furry-dw-9"
tags: [gta6, gta6/decision]
---

# Gun or cash

## Situation

When you reach the hideout, you're offered a reward: a custom SMG, or cash.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-no-paws-clause-reward.a | Take the gun | You get the Furry DW-9. | Furry DW-9, a unique SMG | $15,000 | ms-furry-dw-9 |  |
| d-no-paws-clause-reward.b | Take the cash | You get $15,000. | $15,000 | The Furry DW-9 for good | | ms-furry-dw-9 |

## Recommendation

Take the gun. The Furry DW-9 isn't available anywhere else, and $15,000 is easy to make back. If you don't choose, you get the gun.

## Notes

Either way, you can use the hideout armory afterwards.

## Research

- GTABase (mission walkthrough and the Furry DW-9 weapon page): the choice is the gun or $15,000, with the gun as the default. GTABase recommends the gun because it can't be obtained elsewhere.
- `impact: major` because choice b locks a permanent missable (Data Spec rule). `reversible: unknown`: no source says whether the choice can be reloaded or replayed.
