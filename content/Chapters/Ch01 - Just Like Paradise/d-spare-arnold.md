---
created: "2026-12-02T19:00"
type: gta-decision
id: d-spare-arnold
name: "Arnold's fate"
clue: "Arnold"
mission: m-hey-arnold
chapter: ch01
protagonist: jason
moment: "At the end of the chase, by the water"
hint: "Think about whether you might want to see someone again."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: major
affects: [character, money, story]
consequence_at:
reversible: reload
recommended: d-spare-arnold.b
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.dexerto.com/wikis/gta-6/should-you-kill-or-spare-arnold/"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
  - "https://beebom.com/gta-6-choices-consequences/"
  - "https://meowdb.com/gta6/choices"
tags: [gta6, gta6/decision]
---

# Arnold's fate

## Situation

Jason, Brian, and Cal run Arnold down and corner him on the pier. Jason decides whether he walks away.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-spare-arnold.a | Kill him | Arnold dies. Jason's criminal profile leans Hardened. | Nothing extra | Any later appearance by Arnold and the reported thank-you money |  |  |
| d-spare-arnold.b | Let him live | Arnold swims off. Jason's profile leans Restrained, and Arnold can turn up later in the story. | Reported $10,000 thank-you from Brian in Chapter 4 |  |  |  |

## Recommendation

Spare him. It costs nothing, the mission pays the same either way, and it keeps a later payoff open.

## Notes

## Research

- Dexerto, games.gg, Beebom, and MeowDB agree on kill or spare and the Hardened vs Restrained profile shift. Dexerto says the mission payout is the same either way.
- games.gg alone mentions the $10,000 from Brian in Chapter 4. The Chapter 4 mission isn't named, so `consequence_at` is left empty and no missable is linked. Whoever does Chapter 4 may want to add one and point `d-spare-arnold.b` at it.
- Impact is `major` because the choice decides a character's fate and has a later payoff, per the spec's impact scale.
- The source pages don't say whether the choice is timed. MeowDB says sparing can also mean waiting for him to jump.
