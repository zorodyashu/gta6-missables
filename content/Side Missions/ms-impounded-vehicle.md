---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-impounded-vehicle
name: "Impounded Vehicle"
kind: side-mission
tracking: checklist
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
closes_alt: "never: no deadline given (GTABase, FinalBoss, KS Gaming Media, PowerPyx)"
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
