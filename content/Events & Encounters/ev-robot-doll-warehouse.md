---
created: "2026-12-04T20:00"
type: gta-encounter
id: ev-robot-doll-warehouse
name: "Robot doll warehouse"
clue: "A warehouse at night"
kind: encounter
missable: false
trigger: other
trigger_hint: "A warehouse in the Decoy District is open after dark…"
leads_to:
rewards: []
recurs: unknown
protagonist: any
opens_chapter:
opens_note:
time_note: "Night only"
location: "Decor District, north Vice City, northeast of Stockyard Speedshop"
region: [vice-city]
fail_note: "Dexerto says to take the collectible card by the exit before leaving. Whether it stays there if you don't isn't stated"
spoiler: minimal
verified: true
reviewed: 2026-12-07
sources:
  - "https://www.dexerto.com/wikis/gta-6/easter-eggs/robot-doll-warehouse/"
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/cults-and-weirdos/sex-robot-warehouse/"
  - "https://powerpyx.com/gta-6-americas-next-top-hooker-collectible-card-set-locations"
tags: [gta6, gta6/event]
---

# Robot doll warehouse

## What

A night-only horror encounter: you're trapped in a warehouse with animatronic dolls that attack. Fight them off and escape a grab at the exit.

## How

Go in at night. Fight with fists or the hammers and crowbars on the floor, then mash the prompt to break free at the exit. Take the card on the desk beside the exit before you leave.

## Notes

- Also called: the robot doll Easter egg, the animatronic dolls.
- Reward: the collectible card America's Next Top Hooker: Chastity.

## Research

- 2026-12-04: Dexerto only. Its play-through was as Jason; it doesn't say Lucia can't. Its advice to grab the card before leaving hints the card could be left behind; not confirmed, so `missable: false` for now (open question in the report).
- 2026-12-04 (events sweep): Dexerto's NPC-encounter page ("Sex Robot Warehouse") agrees: a garage on NE 17th Street in the Decor District, at night, as Jason; the card on the desk is the only reward. It says nothing on leaving it behind or the scene repeating. A search found card guides advising you to grab it before the exit, and card databases flag other cards "Missable: No", but none flags this one. Sources silent, and it's one of 480 collectible cards rather than a unique item, so it stays `missable: false` and gets no `ms-` (open question for the owner).
- 2026-12-07: PowerPyx's card-set page agrees with Dexerto: the Chastity card sits on a table at the back of a neon-lit garage full of robots in the Decor District, northeast of Stockyard Speedshop. Two sites agree, so `verified: true` (night-only rests on Dexerto). Location field said "Decoy District"; both sites say Decor District, so fixed. Can the card be left behind for good? Still not stated: PowerPyx gives no missable flag, and a search found only advice to grab it before the exit and to check it registered. No change to `missable: false`.
