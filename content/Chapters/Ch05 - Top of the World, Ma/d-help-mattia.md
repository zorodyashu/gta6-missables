---
created: "2026-12-02T19:00"
type: gta-decision
id: d-help-mattia
name: "Help Mattia"
clue: "Mattia"
mission: m-vc-baby
chapter: ch05
protagonist: any
moment: "Early in the mission, when someone asks for a favor at the elevator"
hint: "Saying yes keeps more of the mission, and more of the story, in play."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: major
affects: [story, relationship, missables]
consequence_at:
reversible: no
recommended: d-help-mattia.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.powerpyx.com/gta-6-vc-baby-talk-to-mattia-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/vc-baby"
  - "https://leonidatoolkit.com/walkthrough/chapter-5/vc-baby/"
tags: [gta6, gta6/decision]
---

# Help Mattia

## Situation

Kat goes into labor, and Mattia asks Jason and Lucia to help get him to the hospital without Giorgio's people stopping him.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-help-mattia.a | Help | You steal the key fob, take one of Giorgio's cars, and race Mattia to the hospital. He makes the birth, and he and Jason make peace. | The rest of the mission, the reconciliation scene, a chance at the timed bonus, and a different scene in the credits | Nothing reported | ms-vc-baby-timed-drive-bonus |  |
| d-help-mattia.b | Refuse | The mission ends at once. Mattia hurts himself on purpose so Giorgio has him driven to the hospital instead. | A shorter mission | The drive, its bonus, the reconciliation scene, and the helped version of the credits scene |  |  |

## Recommendation

Help him. It keeps the bonus objective and the reconciliation in play, and nothing is lost by agreeing.

## Notes

Neither choice gives a cash or item reward. Story missions can't be replayed, so the choice sticks unless you reload a manual save from before the mission.

## Research

- GTABase and PowerPyx both describe the choice at the elevator and the same two outcomes. Leonida Toolkit agrees but cites PowerPyx.
- Credits scene: PowerPyx says the choice changes a scene during the credits. GTABase says it changes the mission's final scene and doesn't mention the credits. Leonida Toolkit's Chapter 5 index says no later effect is confirmed. The credits effect is unconfirmed by a second source.
- `impact: major` because choice .a unlocks a permanent missable, and the reconciliation is a relationship beat.
- No source says the prompt is timed.
- `reversible: no` because there is no mission replay. A manual save from before VC Baby is the only way back.
- 2026-12-02 audit: meowdb says refusing twice means the mission never happens. That fits the Refuse outcome above, but the 'twice' detail is meowdb only. KS describes only the help branch and its timed hospital drive.
