---
created: "2026-12-05T19:00"
type: gta-decision
id: d-naked-gene-cover-story
name: "Gene's cover story"
clue: "A cover story"
mission:
chapter: ch03
protagonist: any
moment: "At the end of a free-roam ride, when someone at the door asks who you are"
hint: "If someone asks you to back up their story, back it up."
trigger: encounter
trigger_hint: "If a naked man on the Vice Beach seafront flags you down for a lift…"
time_limit:
kind: dialogue
timed: false
impact: minor
affects: [missables, money]
consequence_at:
reversible: unknown
recommended: d-naked-gene-cover-story.a
spoiler: minimal
verified: true
reviewed: 2026-12-05
sources:
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/romance-and-nudity/naked-gene/"
  - "https://gamertagmythras.com/blog/gta-6/gta-6-random-events-guide"
tags: [gta6, gta6/decision]
---

# Gene's cover story

## Situation

In the Naked Gene event you drive Gene home after he's been robbed of his clothes. His wife is waiting at the door, and you either back up the story he gives her or tell her the truth.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-naked-gene-cover-story.a | Back up his story | You pose as an old client and Gene's story holds. He pays you with a luxury watch. | The Novak Laurent Haute Grandeur watch |  | ms-haute-grandeur-watch |  |
| d-naked-gene-cover-story.b | Tell his wife the truth | Gene's story falls apart. No reward. |  | The watch | | ms-haute-grandeur-watch |

## Recommendation

Back up his story. It's the only way to get the watch, and no source says the event comes back.

## Notes

- A free-roam choice inside the event [[ev-naked-gene]]. The watch it decides is [[ms-haute-grandeur-watch]].
- The labels describe the options; the game's exact wording isn't in any source read.

## Research

- 2026-12-05, per the owner: the choice gets its own decision note rather than living only in the watch's `response`.
- GTABase's random-events list ("Robbed Naked Man") and Dexerto's Naked Gene page agree: covering for Gene earns the watch, and telling the truth gives nothing. gamertagmythras (an aggregator) says the same. Two sites agree on the choice and its outcomes, so `verified: true`; the labels are descriptive, not the game's own.
- `chapter: ch03` is a placeholder: one guide (citing Game Rant) says the event usually turns up in Chapter 3 or 4, and the earlier one is used. Whether the choice is timed isn't stated, so `timed: false` is unconfirmed.
