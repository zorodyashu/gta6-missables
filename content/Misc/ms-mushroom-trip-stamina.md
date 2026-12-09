---
created: "2026-12-04T22:00"
type: gta-missable
id: ms-mushroom-trip-stamina
name: "Mushroom Trip Stamina boost"
clue: "A package at a lakeside camp"
missable: true
kind: upgrade
tracking: checklist
start: you
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter:
opens_note: "No story progress needed: Jason once free roam opens, Lucia once she's out of prison"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Lost if you press Give Up in the maze (two guides). One guide calls the package a one-shot trigger, so it may not come back"
hint: "Something growing at a camp by the big lake is worth a taste. Decide who eats it first."
trigger: pickup
trigger_hint:
response:
time_limit:
completion: none
location: "An unmarked camp on the east shore of Lake Tallaloko"
requires: []
from_event:
reward: "A permanent increase to max Stamina and a tattoo, for whoever eats the package"
garage:
lost_on: fail
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6"
  - "https://www.gtaboss.gg/gta-6/guides/gta-6-permanent-stat-upgrades"
  - "https://www.dexerto.com/wikis/gta-6/permanent-stat-upgrades/"
  - "https://beebom.com/gta-6-mushroom-trip-side-mission/"
  - "https://beatcopgame.com/?p=78976"
  - "https://www.gtaboss.gg/gta-6/guides/gta-6-mushroom-trip"
tags: [gta6, gta6/item, gta6/upgrade, gta6/missable]
---

# Mushroom Trip Stamina boost

## What

Eating a package at a lakeside camp starts a trippy maze. Escaping it permanently raises max Stamina.

## How

Go to the camp on Lake Tallaloko's east shore, eat the package in the middle shipping container, and get through the maze.

## Notes

Also called: Mushroom Trip, the mushroom maze, Obstacle Course.

## Research

- GTABase (stat boosts article): +Stamina, no story progress needed; only the character who eats it gets the boost; also a tattoo.
- gtaboss (stat upgrades): +max Stamina; middle container at the unmarked camp; whoever finishes the maze gets it.
- Dexerto lists the mushroom maze as a permanent Stamina boost.
- `missable: false`: no source gives a deadline, and the ledger (C2) found nothing missable. A named GTABase entry, so it will also get an `m-` under Backlog item 2.
- 2026-12-04 (events sweep): GTABase's random-events list also has it ("Mushroom Trip", Millport): eat the mushrooms in the open orange container and finish the obstacle course for Stamina. No source gives a way to lose it, so no `ev-` (owner's event rule).
- 2026-12-09 (hidden-items review, per the owner's no-mistakes goal): now on the site. Beebom (29 Nov) and BeatCop (2 Dec) agree only the character who eats the package gets the boost, and that pressing Give Up in the maze ends the trip with no boost and no tattoo. BeatCop calls the package a one-shot trigger and points a second character to the story-based Stamina boosts; no guide says you can retry. GTABoss (updated 1 Dec) says the boost goes to whoever finishes the course, and is silent on quitting. So: `missable: true`, `severity: permanent` (the loss comes from the attempt, not a deadline), `lost_on: fail`. The permanence rests on BeatCop alone.
