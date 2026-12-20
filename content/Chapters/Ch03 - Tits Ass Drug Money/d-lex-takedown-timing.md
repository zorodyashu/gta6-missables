---
created: "2026-12-02T19:00"
type: gta-decision
id: d-lex-takedown-timing
name: "When to deal with the inside man"
clue: "Lex"
mission: m-the-cartel-heist
chapter: ch03
protagonist: any
moment: "Inside the bank, once you reach the vault level"
hint: "Let him finish his job before you finish him."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: major
affects: [money, character, missables]
consequence_at:
reversible: no
recommended: d-lex-takedown-timing.a
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/the-cartel-heist"
  - "https://www.videogameschronicle.com/guide/gta-6-the-cartel-heist-walkthrough-save-nicole-perfect-ending/"
tags: [gta6, gta6/decision]
---

# When to deal with the inside man

## Situation

On the vault floor, the bank employee Lex is the one who can disable security. You can knock him out once he's done it, or take him down early.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-lex-takedown-timing.a | Wait until security is off, then knock him out | No alarm yet. You can go for the perfect run. | A shot at the full payout and the clean escape |  |  |  |
| d-lex-takedown-timing.b | Knock him out or kill him early | The alarm sounds and the take is smaller. |  | The perfect run, the money that comes with it, and a crew member's life |  | ms-perfect-heist-bonus |

## Recommendation

Wait for him to disable security. Anything else rules out the perfect heist.

## Notes

The heist has no approach or crew selection. The crew and plan are fixed, and what you control is the prep (crates, charges) and how cleanly you run it.

## Research

- Only GTABase covers this: knock Lex out only after he disables security, because doing it earlier sounds the alarm and pays less.
- The search found no approach or crew choice for The Cartel Heist. GTABase lists a fixed cast (Raul, Karim, Andrea, Nicole, Felipe) and no planning-board picks. GTABase's Heist Planning page says it's just "complete prep work". KS Gaming Media's choices guide and PowerPyx's index don't mention one either. One site that claimed loud/stealth branching looked unreliable and wasn't opened or used.
- `impact: major` because .b locks a permanent missable (spec rule). Through ms-perfect-heist-bonus, it also decides a crew member's fate.
- 2026-12-04 second-source pass: VGC's Cartel Heist walkthrough agrees: knocking him out before he disables security triggers the alarm and compromises the robbery; once the security-disabled notice appears you can knock him out at once. `verified: true`.
