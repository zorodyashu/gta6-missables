---
created: "2026-12-02T19:00"
type: gta-decision
id: d-save-or-leave-yago
name: "Help at the crash?"
clue: "Yago"
mission: m-brother-to-brother
chapter: ch03
protagonist: jason
moment: "Near the end, after a car flips during the chase"
hint: "The outcome is the same either way. Only your reputation changes."
trigger:
trigger_hint:
time_limit: "A short rescue timer before the car goes up"
kind: action
timed: true
impact: minor
affects: [gameplay]
consequence_at:
reversible: no
recommended:
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/brother-to-brother"
  - "https://finalboss.io/gta-6-yago-questline"
tags: [gta6, gta6/decision]
---

# Help at the crash?

## Situation

Yago's car flips during the chase and he's trapped inside. Jason can try to pull him out or walk away.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-save-or-leave-yago.a | Save Yago | Jason tries to tear the door off, but time runs out and the car explodes anyway. | A different scene |  |  |  |
| d-save-or-leave-yago.b | Leave Yago | Jason walks away before the car explodes. | Nothing | A Ruthless mark on your Criminal Profile |  |  |

## Recommendation

Personal preference. Yago's fate doesn't change, only your Criminal Profile.

## Notes

Afterward you can keep Yago's Elegy. Store it in a garage or sell it.

## Research

- GTABase: Save means a button prompt to pull the door, but Yago dies when time runs out. Leave earns a Ruthless mark. It only affects your Criminal Profile.
- FinalBoss: the car explodes either way, so the choice only decides which scene you see.
- `timed: true` because of the rescue timer GTABase mentions.
- `spoiler: full` because the situation reveals a character's death.
