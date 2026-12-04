---
created: "2026-12-02T19:00"
type: gta-decision
id: d-cut-deal-standoff
name: "Talk your way out of a bad deal"
clue: "The buyers"
mission: m-dealers-choice
chapter: ch03
protagonist: jason
moment: "During the sale, if the buyers aren't happy with what you brought"
hint: "If it goes sour, don't sit on the prompt. The default isn't the peaceful one."
trigger:
trigger_hint:
time_limit: "A short prompt. Waiting picks the hostile answer."
kind: dialogue
timed: true
impact: none
affects: [gameplay]
consequence_at:
reversible: no
recommended: d-cut-deal-standoff.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/dealers-choice"
  - "https://www.videogameschronicle.com/guide/gta-6-dealers-choice-walkthrough-should-you-choose-cut-or-pure/"
tags: [gta6, gta6/decision]
---

# Talk your way out of a bad deal

## Situation

This only comes up if you brought the cut batch in d-cut-or-pure. The buyers notice and draw on Jason, and he has to either cut the price or call their bluff.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-cut-deal-standoff.a | Offer half price | The buyers accept and the deal ends peacefully. | No fight, and the Professional bonus for a peaceful finish | Half the asking price |  |  |
| d-cut-deal-standoff.b | Take it or leave it | A shootout starts. Grab the money bag from the car, and leave before the police turn up with a two-star wanted level. | Nothing extra | A peaceful finish. Risk of a wanted level. |  |  |

## Recommendation

Offer half price, unless you want the fight. Either way the mission carries on.

## Notes

GTABase says you're still paid later, as long as you grab the money bag during the shootout.

## Research

- GTABase: half price settles peacefully, and "Take It or Leave It" is the default if you wait too long and starts a shootout. That's why `timed: true`. It also mentions the 2-star wanted level and the money bag.
- VGC: on Cut you can offer half price or start a fight. It says the choice has no lasting story impact.
- `affects: [gameplay]` for the fight and wanted level. No lasting effect, so `impact: none`.
