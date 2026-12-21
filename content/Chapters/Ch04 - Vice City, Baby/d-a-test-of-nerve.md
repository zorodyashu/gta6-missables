---
created: "2026-12-02T19:00"
type: gta-decision
id: d-a-test-of-nerve
name: "A Test of Nerve"
clue: "A test"
mission: m-starting-from-zero
chapter: ch04
protagonist: any
moment: "Late in the chapter finale, when you're handed a gun"
hint: "Nothing you do here changes the outcome."
trigger:
trigger_hint:
time_limit: "A short on-screen timer"
kind: action
timed: true
impact: minor
affects: [character]
consequence_at:
reversible: no
recommended:
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.powerpyx.com/gta-6-starting-from-zero-walkthrough/"
  - "https://meowdb.com/gta6/choices"
  - "https://dnyuz.com/?p=342071"
  - "https://techwiser.com/gta-6-all-choices-consequences/"
  - "https://beatcopgame.com/gta-6-choices-and-consequences-guide/"
tags: [gta6, gta6/decision]
---

# A Test of Nerve

## Situation

In Giorgio's penthouse, you're told to shoot Mattia. It's a loyalty test.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-a-test-of-nerve.a | Pull the trigger | The gun isn't loaded; it clicks and Mattia is unharmed. Reported to bring up a Ruthless criminal-profile banner. | Nothing | A nudge toward a harsher criminal profile |  |  |
| d-a-test-of-nerve.b | Let the timer run out | Nobody fires, Mattia is unharmed, and the scene carries on. Reported to count as Restrained on the criminal profile. | A nudge toward a Restrained profile | Nothing |  |  |
| d-a-test-of-nerve.c | Turn the gun on Giorgio | The gun clicks, Giorgio laughs it off, and nobody is hurt. | Nothing | Nothing reported |  |  |

## Recommendation

Either. It's a test, and both lead to the same place.

## Notes

## Research

- Single source. PowerPyx: you can shoot Mattia or let time expire. "The gun isn't actually loaded, it's just a test by Giorgio," and neither choice hurts him.
- It's not clear which protagonist holds the gun, so `protagonist: any`.
- `spoiler: full` because it's in the chapter finale.
- 2026-12-04 second-source pass: **Partial agreement, data not changed.** MeowDB's choices page (https://meowdb.com/gta6/choices) agrees the gun isn't loaded and nobody is hurt, but lists three options (shoot Mattia, turn the gun on Giorgio, shoot no one) and says shooting no one reads as Restrained on the Criminal Profile. That would add a third choice and a profile effect. MeowDB places it in Chapter 5.
- 2026-12-07: A VICE article (read as republished on DNYUZ, https://dnyuz.com/?p=342071) agrees with MeowDB on three options: shoot Mattia, turn the gun on Giorgio, or let the timer run out. The gun is unloaded and nobody is hurt in any of them. Added the Giorgio option as .c. Two sources agree on the options and outcomes, so verified. Profile effects come from one source each: VICE says shooting Mattia brings up a Ruthless banner, MeowDB says shooting no one gives Restrained. Since the criminal profile feeds into the endings, `impact` went from none to minor and `affects` to [character], matching d-lab-fees-clerk. VICE puts the gun in Jason's hand and the scene at the end of Chapter 4 (MeowDB says Chapter 5); `protagonist` and `chapter` left as they were.
- 2026-12-20 (missables sweep): TechWiser, Beatcop and Roonby agree on the three options and that the gun is empty, and say shooting Mattia pushes the criminal profile toward Ruthless or Hardened while doing nothing keeps it Restrained or Professional. That gives second and third sites for VICE's and MeowDB's profile effects; the table no longer says "one source".
