---
created: "2026-12-04T22:00"
type: gta-missable
id: ms-iguana-bet-focus
name: "Iguana Bet Focus boost"
clue: "Gunshots in a clearing"
missable: false
kind: upgrade
tracking: checklist
severity: soft
protagonist: any
opens_mission:
opens_when:
opens_chapter:
opens_note: "No requirements listed"
closes_mission:
closes_when:
closes_chapter:
closes_note:
hint: "Follow gunshots in the north of Kelly County."
trigger: encounter
trigger_hint: "If you hear gunshots in a North Kelly County clearing and find ecologists culling iguanas…"
response: "Take their bet and shoot more iguanas than they do."
time_limit:
completion: none
location: "A clearing in North Kelly County"
requires: []
from_event:
reward: "$500 and a permanent increase to max Focus"
garage:
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/animal-encounters/iguana-shooting-contest/"
  - "https://www.gtaboss.gg/gta-6/guides/gta-6-permanent-stat-upgrades"
tags: [gta6, gta6/item, gta6/upgrade]
---

# Iguana Bet Focus boost

## What

A group of ecologists culling iguanas bet you can't outshoot them. Winning pays $500 and permanently raises max Focus.

## How

Follow the gunshots to the clearing, accept the bet, and shoot more iguanas than the ecologists.

## Notes

Also called: the iguana contest, the iguana cull.

## Research

- gtaboss (stat upgrades): North Kelly County clearing, beat the ecologists' iguana count for $500 and +Focus; no requirements listed.
- The ledger's chapter audit had an "iguana contest" as out: unnamed or repeatable. Even if the contest repeats, the boost is a one-time unique reward, so it's logged here (vault only).
- Single source. Needs an `ev-` record (events sweep), then `from_event`.
- 2026-12-04 (events sweep): GTABase's random-events list ("Iguana Target Practice", Port Gellhorn) and Dexerto's "Iguana Shooting Contest" both describe the bet as $250, with no stat boost. Dexerto says it can happen at any of three spots. Neither says what happens if you lose or refuse. The Focus boost and the $500 rest on gtaboss alone and conflict with both. Nothing can be lost as far as any source says, so no `ev-` (owner's event rule) and `missable: false`. Treat the boost itself as doubtful until a second source confirms it.
