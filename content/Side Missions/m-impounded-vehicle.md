---
created: "2026-12-04T12:00"
type: gta-mission
id: m-impounded-vehicle
name: "Impounded Vehicle"
chapter: ch02
order: 159
kind: side
requires: [m-coffee-break]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "A car icon near the Port Gellhorn police station after Breakfast Run"
starts_from:
missable: true
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "Sources disagree. One guide lists it among the things to finish before Checking Out; others give no deadline. Treated as closing at Checking Out to be safe; it may stay open"
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/impounded-vehicle"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://gamerch.com/gta6/1034369"
  - "https://powerpyx.com/gta-6-impounded-vehicle-walkthrough"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-impounded-vehicle-mission/"
  - "https://www.keengamer.com/articles/guides/gta-6-prepare-for-vice-city-walkthrough-how-to-get-15000-and-start-checking-out/"
  - "https://www.ofzenandcomputing.com/gta-6-guide-how-to-get-your-impounded-car-back/"
  - "https://www.powerpyx.com/gta-6-checking-out-move-to-vice-city-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Impounded Vehicle

## Summary

Get Lucia's car back from the Port Gellhorn police impound.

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

- The warning for this job is `ms-impounded-vehicle`.

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-impounded-vehicle`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-impounded-vehicle`.
- Order (2026-12-04, Backlog item 8): PowerPyx's list puts it after Hit Avery Pawn and Hit Kingpin Bowling, before Prepare for Vice City. Moved from 158 to 159 to make room for Hit Kingpin Bowling (158).
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. GTABase commenters report the car sometimes isn't at the impound; no permanent loss reported.
- 2026-12-05: Gamerch lists recovering the impounded car among the things to finish before Checking Out. One source; the fail state is still open (Backlog).
- 2026-12-05: now `missable: true`, closing at Checking Out as a placeholder (Gamerch's earlier claim). The warning is `ms-impounded-vehicle`.
- 2026-12-05: the car is impounded after Breakfast Run (GTABase, games.gg), but the job appears after Coffee Break (games.gg, PowerPyx), so `requires` moved to Coffee Break. KeenGamer's Prepare for Vice City walkthrough says it must be done before Checking Out; if so it can't actually be missed, and the placeholder close is harmless.
- 2026-12-07 (fail-state check): still one source for a close. Gamerch's irreversible-elements list says to recover the car before Checking Out, without saying the job goes. KeenGamer's Prepare for Vice City walkthrough lists it as a main job and says Checking Out stays locked until every main job on its list is done, which would make it impossible to skip. PowerPyx calls it an optional main mission, and its Checking Out page asks for all Chapter 2 main quests without saying whether this one counts. PowerPyx's walkthrough and Of Zen and Computing's impound guide both say impounded cars can be retrieved later through the Scooter Bros app (Of Zen and Computing also names a call to Joey, and breaking into a lot). Of Zen and Computing doesn't say whether Lucia's car qualifies. So even if the job closed, the car itself likely isn't lost. No source describes a fail state. `missable: true` and the Checking Out placeholder kept as they are; see For the owner in the session report.
- Unlock: Coffee Break: the job is marked after it (games.gg, PowerPyx). The car itself is impounded after Breakfast Run (GTABase, games.gg). Changed from Breakfast Run 2026-12-05. Checked 2026-12-05.
