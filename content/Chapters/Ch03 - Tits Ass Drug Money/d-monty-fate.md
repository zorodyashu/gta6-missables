---
created: "2026-12-02T19:00"
type: gta-decision
id: d-monty-fate
name: "What to do with the prisoner"
clue: "Monty"
mission: m-the-missing-link
chapter: ch03
protagonist: jason
moment: "At the end of the mission, once the questioning is done"
hint: "Patience during the questions earns a bonus. The final call is yours."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: cosmetic
affects: [nothing]
consequence_at:
reversible: no
recommended:
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/the-missing-link"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://meowdb.com/gta6/choices"
  - "https://www.dexerto.com/wikis/gta-6/should-you-kill-monty/"
tags: [gta6, gta6/decision]
---

# What to do with the prisoner

## Situation

Jason, working the loader, dangles Monty over an alligator pool while Raul questions him. When the questions are over, Jason decides whether to set him down on dry land or drop him in.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-monty-fate.a | Set him down on land | Jason pulls him back, but Andrea shoots him, and the mission ends. | Nothing extra. The Professional rating comes from finishing the questioning, not from this choice | Monty |  |  |
| d-monty-fate.b | Drop him in the pool | Monty is fed to the alligator and the mission ends. | Nothing extra | Monty |  |  |

## Recommendation

Personal preference. He doesn't survive either way, and the Professional rating depends only on getting through the questioning without dropping him early.

## Notes

During the questioning, raise and lower him as asked but don't drop him all the way into the water, or he dies early and you lose the Professional bonus.

## Research

- GTABase: final choice between setting Monty on dry land and dropping him in the pool. The mission ends either way, and the choice doesn't seem to change the mission outcome. Dropping him all the way during the questioning kills him and costs the Professional bonus.
- FinalBoss: keep Monty above the water until the questions are done for the Professional bonus.
- `impact: major` because the choice decides whether a character lives, per the spec's scale. No later consequence has been reported. If none turns up, this could be downgraded.
- `spoiler: full` for the life-or-death situation.
- 2026-12-04 second-source pass: **Disagreement, data not changed.** MeowDB's choices page (https://meowdb.com/gta6/choices) says Monty dies either way: if you pull him back, Andrea shoots him. That contradicts .a (Monty is spared) and would make the choice cosmetic rather than a character's fate. GTABase and FinalBoss don't say he survives .a explicitly either.
- 2026-12-07: **Settled: Monty dies either way.** Dexerto's Missing Link choice guide agrees with MeowDB: if you spare him, Andrea shoots him, and dropping him after the questioning kills him with no repercussions. Dropping him during the questioning kills him early and loses the lockbox codes. It also says you get a Professional rating either way as long as you finish the questioning. VGC's walkthrough (https://www.videogameschronicle.com/guide/gta-6-the-missing-link-walkthrough/) agrees both options complete the mission and doesn't say he survives dry land. GTABase never said outright that he survives. So .a now has Andrea shooting him, `impact` went from major to cosmetic (the choice no longer decides a fate), `affects` to [nothing], and the recommendation was cleared. Two independent sources agree, so verified.
