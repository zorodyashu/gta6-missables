---
created: "2026-12-03T09:00"
type: gta-decision
id: d-freddie-hurricane
name: "Stay or leave when the storm warning comes"
clue: "A storm warning"
mission: m-retest-freddies-defenses
chapter: ch01
protagonist: any
moment: "At the end of the tour"
hint: "Someone at home is expecting you back."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: minor
affects: [relationship]
consequence_at:
reversible: unknown
recommended: d-freddie-hurricane.b
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/retest-freddies-defenses"
tags: [gta6, gta6/decision]
---

# Stay or leave when the storm warning comes

## Situation

A hurricane warning comes in at the end of Freddie's tour. You can ride it out in his compound or head out into it.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-freddie-hurricane.a | Stay | You wait out the storm in the compound. Your partner calls afterwards, annoyed. | Nothing extra | Some relationship with your partner |  |  |
| d-freddie-hurricane.b | Leave | You head out and see the hurricane straight away. | Keeps your partner happy | Nothing reported |  |  |

## Recommendation

Leave. Freddie pays either way, and staying costs relationship with your partner.

## Notes

The mission completes and pays $5,000 whichever you pick.

## Research

- GTABase (Retest Freddie's Defenses): the mission ends and Freddie pays either way. Recommends Leave. Staying means waiting out the storm, after which your partner calls annoyed, which hurts the relationship.
- `impact: minor` (a relationship nudge). Single source, `verified: false`. The ledger's fail-state check had this pending; no loss is stated.
- 2026-12-04 second-source pass: PowerPyx's Retest Freddie's Defenses walkthrough (https://www.powerpyx.com/gta-6-retest-freddies-defenses-walkthrough/) agrees you can leave or stay, and that both finish the mission with Freddie's $10,000. It doesn't mention the partner's call or a relationship hit, so that part is still GTABase-only.
