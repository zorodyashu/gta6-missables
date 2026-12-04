---
created: "2026-12-02T19:00"
type: gta-decision
id: d-felipes-fate
name: "Felipe's Fate"
clue: "Felipe"
mission: m-bad-driver
chapter: ch04
protagonist: any
moment: "At the end of the optional Millport job, once the questioning is over"
hint: "Cash now or something nicer later."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: major
affects: [money, missables, character]
consequence_at:
reversible: no
recommended: d-felipes-fate.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/bad-driver"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
tags: [gta6, gta6/decision]
---

# Felipe's Fate

## Situation

Andrea wants Felipe dealt with for walking out on the cartel heist. Once you've questioned him, you decide whether he lives.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-felipes-fate.a | Spare him | You let him go through the dialogue. He texts later with an offer of his car. | Felipe's car through a follow-up pickup | The $20,000 bounty | ms-collect-felipes-gift |  |
| d-felipes-fate.b | Kill him | You shoot him, at any point after the questioning. Andrea pays you. | $20,000 into BuckMe | Felipe's car |  | ms-collect-felipes-gift |

## Recommendation

Spare him if you want the most content: it opens a vehicle you can't get any other way. Kill him if you need cash fast.

## Notes

There's no mission replay. Make a separate save before confronting him if you want to see both outcomes.

## Research

- All five sources agree on the two outcomes. PowerPyx and GTABase say you can shoot him at any point after the questioning.
- games.gg is the only source that names the car ('80 Declasse Impaler).
- `impact: major` because choice .b locks a permanent missable.
- No source says the prompt is timed.
