---
created: "2026-12-02T19:00"
type: gta-decision
id: d-cut-or-pure
name: "Which batch to sell"
clue: "The batch"
mission: m-dealers-choice
chapter: ch03
protagonist: jason
moment: "Early in the mission, before the sale, when you're offered two versions of the product"
hint: "The honest option is the smooth one."
trigger:
trigger_hint:
time_limit:
kind: other
timed: false
impact: minor
affects: [gameplay, character]
consequence_at: m-tyrone
reversible: no
recommended: d-cut-or-pure.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://www.videogameschronicle.com/guide/gta-6-dealers-choice-walkthrough-should-you-choose-cut-or-pure/"
  - "https://www.gtabase.com/gta-6/missions/dealers-choice"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3-choices/"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://www.gtabase.com/gta-6/missions/tyrone"
tags: [gta6, gta6/decision]
---

# Which batch to sell

## Situation

Tyrone gives Jason a choice of product to take to the buyers: the pure batch, or one that's been cut.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-cut-or-pure.a | Pure | The buyers test it, accept it, and pay without trouble. | A clean handoff and an easy Professional bonus |  |  |  |
| d-cut-or-pure.b | Cut | The buyers spot the cut and pull guns. You then choose between a half-price offer and standing firm (see d-cut-deal-standoff). | Nothing extra reported | A clean deal. Risk of a shootout and police attention. |  |  |

## Recommendation

Pure. It's the straightforward deal and you don't lose anything by picking it.

## Notes

Tyrone greets Jason differently in a later mission depending on which batch you sold.

## Research

- VGC, GTABase, KS Gaming Media, and FinalBoss all agree: Pure goes smoothly, and Cut gets noticed and leads to a standoff.
- VGC says the choice has no lasting story impact. GTABase marks both options "Affects: Mission only".
- GTABase's Tyrone page notes Tyrone's greeting depends on the batch sold, which is why `consequence_at: m-tyrone` and `affects` includes character. That's flavor, so `impact: minor`.
- Payouts: a search summary mentioned about $1,500 for Pure. Not confirmed on any page that was opened.
