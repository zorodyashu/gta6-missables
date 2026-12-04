---
created: "2026-12-02T19:00"
type: gta-decision
id: d-finale-roadblock-choice
name: "Finale: roadblock choice"
clue: "The roadblock"
mission: m-the-end-of-the-road
chapter: ch05
protagonist: jason
moment: "The very last moment of the final mission, when the car comes to a stop"
hint: "The best outcome isn't the boldest one. Your savings, profile and relationship decide how it plays out."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: critical
affects: [ending]
consequence_at:
reversible: replay
recommended: d-finale-roadblock-choice.a
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/articles/gta-6-endings-explained"
  - "https://www.gtabase.com/gta-6/missions/the-end-of-the-road"
  - "https://beebom.com/gta-6-endings/"
  - "https://www.powerpyx.com/gta-6-all-endings-guide/"
  - "https://www.powerpyx.com/gta-6-the-end-of-the-road-walkthrough/"
  - "https://finalboss.io/gta-6-chapter-5-walkthrough"
tags: [gta6, gta6/decision]
---

# Finale: roadblock choice

## Situation

If the couple is still together, the finale ends on the bridge to Flemming Key, where sheriff's cars and a helicopter block the road. You choose whether to try escaping into the water or charge the blockade.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-finale-roadblock-choice.a | Swim for It | Depends on how you played. With a violent profile, the escape fails and both are shot. With clean profiles and a Hot Together relationship, Jason takes the fall and Lucia gets away. Add $2,000,000 in Family Savings and Professional profiles, and Jason is later freed and the family is reunited. | Every surviving bridge ending, including the best one | The No Surrender ending |  |  |
| d-finale-roadblock-choice.b | No Surrender | They drive at the blockade and both are killed, whatever the relationship or profile. With $2,000,000 saved, the credits add a scene where the money still reaches the family. | The No Surrender ending | Both leads' survival |  |  |

## Recommendation

Swim for It. It's the only route to an ending where both leads live, as long as you go in with Professional profiles, a Hot Together relationship, and $2,000,000 in Family Savings.

## Notes

On the Swim for It path, a follow-up exit prompt matters too. See `d-finale-exit-prompt`. Finishing the mission on any ending earns the final story trophy, so no trophy depends on this choice.

## Research

- All three main sources agree on the two labels and the broad outcomes. GTABase: No Surrender is Ending 6, and Swim for It leads to Ending 5, 7, or 8. Beebom: Swim for It splits by profile, relationship, and savings, and No Surrender always kills both. PowerPyx: four Swim for It variants and two No Surrender variants.
- Best-ending requirements differ slightly. GTABase says Hot Together, Professional profiles, and $2M. PowerPyx says Professional, Hot Together (4/4), and $2M. Beebom says level 4 relationship, Professional, and $2M, but also mentions $3M elsewhere in the article, which contradicts its own $2M figure.
- Hardened profile: PowerPyx says Hardened with Hot Together and under $2M gives "Jason arrested, Lucia free". Beebom says Professional or Hardened with a level 3 to 4 relationship gives the same. GTABase says it doesn't state what Hardened does.
- Beebom also describes a No Surrender variant where breaking the first police line gives a longer death scene. That's unconfirmed.
- FinalBoss's walkthrough confirms a roadblock scene with prompted outcomes on the Flemming Key drive but doesn't name the labels.
- `protagonist: jason`: GTABase says Jason does the driving and speaking here. Who presses the prompt isn't stated, so this is a best reading.
- `timed`: no source describes a countdown on this prompt, so it's left `false`.
- `reversible: replay`: the game returns you to before the finale after the credits (GTABase, Beebom, and PowerPyx agree). The relationship and profiles that shape the result can't be changed there, but Family Savings can be topped up.
