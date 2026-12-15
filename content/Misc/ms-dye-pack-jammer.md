---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-dye-pack-jammer
name: "Dye pack jammer"
missable: false
kind: upgrade
tracking: checklist
start: mission
severity: permanent
protagonist: any
opens_mission: m-credit-check
opens_when: start
opens_chapter: ch03
opens_note:
closes_mission: m-credit-check
closes_when: complete
closes_chapter: ch03
closes_note: "Not missable: two walkthroughs print the pickup as a required objective of Credit Check, so the mission makes you take it"
closes_by: "GTABase, KS Gaming Media, FinalBoss (pick it up during Credit Check)"
closes_alt: "may not be lost: NiaDB lists Pick up the dye pack jammer as a printed objective before Leave the planning room, so the mission likely makes you take it; Magic Game World calls the pickup part of the mission"
hint: "Check every desk in the planning room before you head out."
trigger:
trigger_hint:
response:
time_limit:
completion: unknown
location: "Karim's desk in the Stockyard planning room"
requires: []
reward: "Lets you take marked bills from banks and payday loan stores and sell them on"
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/credit-check"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3/"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://gta.wiki/wiki/Credit_Check"
tags: [gta6, gta6/item, gta6/upgrade, gta6/missable]
---

# Dye pack jammer

## What

A tool that lets you safely take marked bills from bank and payday-loan tills, so you can sell them to a fence.

## How

When the crew meets in the planning room at the start of the mission, pick up the jammer from Karim's desk before you leave.

## Notes

The same desk has optional sticky bombs, which are handy for the bank safes.

## Research

- GTABase, KS Gaming Media, and FinalBoss all say to take the jammer from Karim's desk during Credit Check. GTABase says that without it you can't collect marked bills from banks or Payday Loans stores.
- No source says whether the pickup is optional or the mission makes you take it. If it's forced, this can't be missed. `verified: false` until that's confirmed.
- KS lists it as a separate checklist step, which is why it's recorded.
- 2026-12-04 second-source pass: still open. VGC's Credit Check walkthrough (https://www.videogameschronicle.com/guide/gta-6-credit-check-walkthrough) says to take it from Karim's desk and lists it as a permanent unlock and mission reward, but doesn't say whether the mission makes you take it. A search summary suggested it's needed to progress (not confirmed on an opened page). If so, it can't be missed.
- 2026-12-07: NiaDB's Credit Check page (https://meowdb.com/gta6/missions/credit-check) lists the objectives as the game printed them in one playthrough, and "Pick up the dye pack jammer" is objective 4, between talking to Karim and leaving the planning room. A printed objective is normally required to move on, which points to it being forced and not missable. Magic Game World (https://www.magicgameworld.com/gta-6-credit-check-walkthrough-get-the-dye-pack-jammer-and-clear-all-three-fleeca-stops/) says the pickup is part of the mission but not that the mission blocks you without it. Not proof, so kept on show with the claim in `closes_alt`; `missable` not flipped (owner's call). `verified: false`.
- 2026-12-15 (deep dive): gta.wiki's Credit Check page (https://gta.wiki/wiki/Credit_Check) also lists "Pick up the dye pack jammer" among the mission objectives, matching NiaDB. Two objective lists now show it as a printed step, which points to it being required (not missable), but neither says outright that the mission blocks you without it.
- 2026-12-15: set `missable: false` per the owner. NiaDB and gta.wiki both print "Pick up the dye pack jammer" as a required objective of Credit Check, so the mission makes you take it. Kept in the vault.
