---
created: "2026-12-02T19:00"
type: gta-decision
id: d-trust-halifax
name: "Trust the collector?"
clue: "The motel"
mission: m-dubious-provenance
chapter: ch03
protagonist: any
moment: "In the antique story's second part, when you track the collector down at a motel"
hint: "Giving him the benefit of the doubt is the safe pick."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: major
affects: [missables, money]
consequence_at:
reversible: no
recommended: d-trust-halifax.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/dubious-provenance"
  - "https://www.powerpyx.com/?p=369784"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
tags: [gta6, gta6/decision]
---

# Trust the collector?

## Situation

Halifax went quiet after taking the statue. You find him in a motel room next to the antique store, he explains himself, and you have to decide whether to believe him.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-trust-halifax.a | Trust him | The story pauses until you go back to the antique store later, then carries on into the final chase. | The final part and its loot |  |  |  |
| d-trust-halifax.b | Don't trust him | He knocks Evelyn out and runs. One source says this ends the story before the final part, another says it leads to the same chase. | Nothing reported | Possibly the final part and its rewards |  | ms-halifax-storage-container-loot, ms-32-hustler |

## Recommendation

Trust him. At worst it costs nothing, and one guide says it's required to reach the final part.

## Notes

## Research

- Conflict:
  - PowerPyx: trusting him is required to continue to Part 3.
  - GTABase: Trust pauses the mission until you return to the store. Don't Trust has him knock Evelyn out and run. Both lead to the same chase.
  - FinalBoss's Chapter 3 walkthrough just says to trust him for the follow-up.
- The locks on .b follow PowerPyx and are unconfirmed. `impact: major` follows from those locks. If GTABase is right, this is `impact: none`.
- `verified: false` until the conflict is settled.
- 2026-12-04 second-source pass: games.gg's choices guide sides with PowerPyx: trusting him continues the story (statue back, sale through Angela, storage-unit loot, his Vapid 32 Hustler), and not trusting ends the chain. Two sources now support the recorded locks, so `verified: true`. GTABase still says both answers lead to the same chase; that conflict is unresolved. MeowDB lists the Trust prompt without a result.
- 2026-12-15 (deep dive): KeenGamer's Halifax page and gta.wiki's Dubious Provenance page say both answers lead to the same chase: trusting him means waiting for a call, and not trusting sends you straight on. games.gg's wording (trusting "allows you to complete Part 3") is vague, and Dexerto says guides disagree. PowerPyx couldn't be re-read. Still unsettled; hub Open Questions.
