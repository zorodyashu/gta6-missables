---
created: "2026-12-02T19:00"
type: gta-decision
id: d-give-halifax-the-statue
name: "Take the collector's offer?"
clue: "The antique store"
mission: m-dubious-provenance
chapter: ch03
protagonist: any
moment: "At the antique store, when a stranger offers to take the piece off your hands"
hint: "Saying yes the first time gets you more, and closes nothing."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: major
affects: [missables, money]
consequence_at:
reversible: no
recommended: d-give-halifax-the-statue.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/dubious-provenance"
  - "https://www.powerpyx.com/?p=369784"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3-choices/"
  - "https://finalboss.io/gta-6-missables"
tags: [gta6, gta6/decision]
---

# Take the collector's offer?

## Situation

The antique store won't appraise the statue. A British collector, Benedict Halifax, offers to take it and appraise it privately, leaving his own watch as collateral.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-give-halifax-the-statue.a | Give him the statue | Halifax takes the statue and leaves his watch. The side story carries on into its later parts. | The watch, and the later parts with their cash and car | Nothing reported | ms-bobby-ambrose-watch |  |
| d-give-halifax-the-statue.b | Decline | You keep the statue and get an optional objective to call Halifax later. If you never call, the statue and the later parts are gone at the chapter's end. | Nothing | The watch for good. The later parts depend on a call you have to remember. | ms-call-halifax-back | ms-bobby-ambrose-watch |

## Recommendation

Give him the statue. You get the watch and nothing closes. Declining only adds a deadline you could miss.

## Notes

FinalBoss frames the deadline as "give the statue to Halifax before Chapter 3 ends". It comes to the same thing.

## Research

- GTABase: accepting gives the Crowex Octane "Bobby Ambrose" watch and continues to Part 2. Declining gives an optional call-Halifax objective. If it's never done, the statue disappears at the end of Chapter 3 and Parts 2 and 3 can't be played. The watch is offered only the first time.
- PowerPyx agrees, adding that the call is the only way into Parts 2 and 3 on the decline path.
- KS Gaming Media's checklist and choices guide agree.
- `impact: major` because .b locks a permanent missable (the spec rule).
- `reversible: no` because story missions can't be replayed.
