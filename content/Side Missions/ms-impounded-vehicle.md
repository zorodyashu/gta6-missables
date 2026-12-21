---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-impounded-vehicle
name: "Impounded Vehicle"
kind: side-mission
tracking: checklist
start: you
severity: permanent
missable: true
for_mission: m-impounded-vehicle
protagonist: any
opens_mission: m-coffee-break
opens_when: complete
opens_chapter: ch02
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "Sources disagree. One guide lists it among the things to finish before Checking Out; others give no deadline. Treated as closing at Checking Out to be safe; it may stay open"
closes_by: "Gamerch"
closes_alt: "never: no deadline given (GTABase, FinalBoss, KS Gaming Media, PowerPyx). may not be lost: KeenGamer says Checking Out stays locked until it's done, and PowerPyx, Of Zen and Computing and Dork say impounded cars can be retrieved later through the Scooter Bros app"
hint: "Your own car isn't where you left it. Go get it back."
trigger:
trigger_hint: "A car icon near the Port Gellhorn police station after Breakfast Run"
response: "Get the car back before you start Checking Out."
time_limit:
completion: unknown
location: "Police impound, Port Gellhorn"
requires: []
reward: "Lucia's personal car back"
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/impounded-vehicle"
  - "https://finalboss.io/gta-6-chapter-2-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://powerpyx.com/gta-6-prepare-for-vice-city-walkthrough"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://gamerch.com/gta6/1034369"
  - "https://www.keengamer.com/articles/guides/gta-6-prepare-for-vice-city-walkthrough-how-to-get-15000-and-start-checking-out/"
  - "https://powerpyx.com/gta-6-impounded-vehicle-walkthrough"
  - "https://www.ofzenandcomputing.com/gta-6-guide-how-to-get-your-impounded-car-back/"
tags: [gta6, gta6/item, gta6/side-mission]
---

# Impounded Vehicle

## What

A short job to recover Lucia's personal car from the police impound. It appears after the reunion.

## How

Head to the green car icon by the Port Gellhorn police station, drive through the impound fence, get in the car, and escape the two-star search.

## Notes

## Research

- FinalBoss describes the steps. GamingProMax says it unlocks after Coffee Break. PowerPyx's Prepare for Vice City page lists it among the jobs to do before the move. KS lists it as Lucia's car, which appears on the map once triggered.
- No source says it disappears at Checking Out. `soft`, unverified closing.
- 2026-12-05: sources disagree on the deadline. Per the owner, the earliest claimed close is used as a placeholder, `closes_note` says it may stay open longer, and the other claim is kept in `closes_alt` with its sources so later research knows what to re-check. It was `missable: false` (no deadline); it's now a missable placeholder.
- 2026-12-05: opens after Coffee Break, when the job is marked (games.gg, PowerPyx). KeenGamer's walkthrough says it's required before Checking Out, which would make it unmissable.
- 2026-12-07 (fail-state check): re-read Gamerch: it says to recover the car before Checking Out but not that the job disappears, and it's still the only site giving a deadline. KeenGamer says Checking Out stays locked until every main job on its list, this one included, is done. PowerPyx's walkthrough and Of Zen and Computing's impound guide say impounded cars can be retrieved later through the Scooter Bros app, so the car itself is probably not lost even if the job is skipped. No source describes failing it. Both "may not be lost" claims added to `closes_alt`. Placeholder close kept; `verified: false`.
- 2026-12-15 (deep dive): Re-read the two gating pages. KeenGamer's Prepare for Vice City page lists Impounded Vehicle among the main jobs Checking Out "stays locked" until done, and says Billy's two jobs do not block it. PowerPyx's Prepare for Vice City page says Checking Out appears once you have $15,000 and have cleared all other main missions under Map > Story; it lists Impounded Vehicle as a recommended job, not a stated requirement. If it is a Story-list mission, you cannot reach Checking Out without it, so it cannot be lost at that point. No site describes failing it. Unresolved, so `verified: false`.
- 2026-12-20 (missables sweep): Dork (https://readdork.com/features/what-do-before-gta-6s-chapter-2) says the cars impounded at the start of Chapter 3 can be brought back through the Scooter Bros app, so nothing is lost. Added to the may-not-be-lost side.
