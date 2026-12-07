---
created: "2026-12-03T09:00"
type: gta-mission
id: m-twin-flames
name: "Twin Flames"
chapter: ch03
order: 178
missable: false
kind: side
requires: [m-bring-out-the-chimp, m-sisters-of-the-sea]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Tyler messages after Sisters of the Sea and Bring Out the Chimp"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/twin-flames"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.powerpyx.com/gta-6-twin-flames-shut-down-the-fracking-site-walkthrough/"
  - "https://xboxplay.games/gta-6/gta-6-twin-flames-walkthrough-valves-alarm-steve-choice-77619"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Twin Flames

## Summary

An activist from the Dodos Rising protest group recruits you to shut down a fracking site.

## Point of No Return

## Closes at This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_mission = this.id
SORT severity ASC
```

## Decisions in This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", moment, impact, timed, reversible
FROM -"_templates"
WHERE type = "gta-decision" AND mission = this.id
```

## Notes

- Also called: the fracking mission, Tyler's mission, Dodos Rising part 3, the protesters.
- The Dodos Rising strand starts at the protest by the freeway south of the Vice City airport (GameSpot calls it "Check out the protest"). Bring Out the Chimp and Sisters of the Sea come first, in either order; Dodo, Rise! follows.

## Research

- GTABase: Chapter 3, giver Tyler, either protagonist. Unlocks after both Sisters of the Sea and Bring Out the Chimp. You drive a truck into a fracking site near Watson Bay, set off an alarm, work the valves and pull the drill, which pins a worker. Then you choose who to help (d-twin-flames-steve). Rewards not stated.
- `order: 178` places it after Sisters of the Sea (165) and Bring Out the Chimp (166).
- This record exists because the mission contains a decision. (Single source until 2026-12-07.)
- Found in the 2026-12-03 Strangers & Freaks sweep. See [[GTA 6 Coverage Ledger]].
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. PowerPyx (https://www.powerpyx.com/gta-6-twin-flames-shut-down-the-fracking-site-walkthrough/) is silent too. The choice is in `d-twin-flames-steve`; no reward either way.
- 2026-12-07: PowerPyx's own walkthrough and xboxplay.games agree with GTABase: after Bring Out the Chimp and Sisters of the Sea, Tyler gets in touch and you meet him at Watson Bay; drive a truck into the fracking site, set off the alarm, turn the valves, retract the drill; no cash reward. xboxplay.games describes the same choice over the trapped worker (PowerPyx just takes the rescue path). The guides were played as different protagonists (PowerPyx Lucia, xboxplay Jason), which fits GTABase's either. Chapter is unclear: PowerPyx says any chapter and xboxplay says it opens in the second half of Chapter 2, against GTABase's Chapter 3; `chapter` left as is. Agreement on start, task and choice, so `verified: true`.
- Unlock: Sisters of the Sea and Bring Out the Chimp, then Tyler's message (GTABase, PowerPyx, xboxplay.games). Checked 2026-12-07. `requires` was `[]` until both got mission notes (2026-12-04).
