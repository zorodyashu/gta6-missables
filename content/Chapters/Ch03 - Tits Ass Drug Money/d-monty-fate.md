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
impact: major
affects: [character, gameplay]
consequence_at:
reversible: no
recommended: d-monty-fate.a
spoiler: full
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/the-missing-link"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
tags: [gta6, gta6/decision]
---

# What to do with the prisoner

## Situation

Jason, working the loader, dangles Monty over an alligator pool while Raul questions him. When the questions are over, Jason decides whether to set him down on dry land or drop him in.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-monty-fate.a | Set him down on land | Monty is spared and the mission ends. | Keeps the Professional bonus if he stayed out of the water during questioning |  |  |  |
| d-monty-fate.b | Drop him in the pool | Monty is fed to the alligator and the mission ends. |  | Monty |  |  |

## Recommendation

Set him down. No downside is reported, and it keeps the cleaner outcome.

## Notes

During the questioning, raise and lower him as asked but don't drop him all the way into the water, or he dies early and you lose the Professional bonus.

## Research

- GTABase: final choice between setting Monty on dry land and dropping him in the pool. The mission ends either way, and the choice doesn't seem to change the mission outcome. Dropping him all the way during the questioning kills him and costs the Professional bonus.
- FinalBoss: keep Monty above the water until the questions are done for the Professional bonus.
- `impact: major` because the choice decides whether a character lives, per the spec's scale. No later consequence has been reported. If none turns up, this could be downgraded.
- `spoiler: full` for the life-or-death situation.
- 2026-12-04 second-source pass: **Disagreement, data not changed.** MeowDB's choices page (https://meowdb.com/gta6/choices) says Monty dies either way: if you pull him back, Andrea shoots him. That contradicts .a (Monty is spared) and would make the choice cosmetic rather than a character's fate. GTABase and FinalBoss don't say he survives .a explicitly either.
