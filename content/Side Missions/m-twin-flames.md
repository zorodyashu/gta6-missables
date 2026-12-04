---
created: "2026-12-03T09:00"
type: gta-mission
id: m-twin-flames
name: "Twin Flames"
chapter: ch03
order: 178
missable: false
kind: side
requires: []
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/twin-flames"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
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
- `requires: []` because the earlier Dodos missions have no notes in the vault (nothing in them can be lost). `order: 178` places it with the other Chapter 3 side content.
- This record exists because the mission contains a decision. Single source, `verified: false`.
- Found in the 2026-12-03 Strangers & Freaks sweep. See [[GTA 6 Coverage Ledger]].
- Unlock: Sisters of the Sea and Bring Out the Chimp, then Tyler's message (GTABase). Neither is in the tracker, so `requires` stays empty. Checked 2026-12-03.
