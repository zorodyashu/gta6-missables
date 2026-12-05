---
created: "2026-12-03T09:00"
type: gta-decision
id: d-cellerichain-package
name: "Hand the package to the man at the door?"
clue: "A delivery"
mission: m-climbing-the-cellerichain
chapter: ch03
protagonist: lucia
moment: "At the last delivery address"
hint: "Check who you're handing things to."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: none
affects: [nothing]
consequence_at:
reversible: unknown
recommended: d-cellerichain-package.b
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/climbing-the-cellerichain"
  - "https://www.powerpyx.com/gta-6-climbing-the-cellerichain-walkthrough/"
tags: [gta6, gta6/decision]
---

# Hand the package to the man at the door?

## Situation

At the last drop-off, a man says he's the homeowner and asks for the package.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-cellerichain-package.a | Give it to him | He runs off with it, and you have to chase him down to get it back. | Nothing | Time |  |  |
| d-cellerichain-package.b | Refuse | He walks away and the delivery carries on. | The quicker finish | Nothing reported |  |  |

## Recommendation

Refuse. It's quicker, and neither option is reported to change the reward.

## Notes

## Research

- GTABase (Climbing the Cellerichain): giving it means a chase to recover it; refusing is the quicker option. No effect on rewards stated, so `impact: none`. Single source, `verified: false`.
- 2026-12-04 second-source pass: PowerPyx's Climbing the Cellerichain walkthrough: give it and he runs off, so you chase him to get it back; refuse and he walks away (the easier option). Either way the homeowner opens the garage and the delivery finishes, with no change to rewards. Agrees with GTABase, so `verified: true`.
