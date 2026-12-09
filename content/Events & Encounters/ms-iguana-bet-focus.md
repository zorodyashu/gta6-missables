---
created: "2026-12-04T22:00"
type: gta-missable
id: ms-iguana-bet-focus
name: "Iguana bet Focus boost"
clue: "Gunshots in the woods"
missable: true
kind: upgrade
tracking: lookout
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "One guide puts it in Chapter 2"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Lost if you lose the bet. Declining the wager gives no boost either; no source says whether the contest comes back"
hint: "If ecologists in the woods bet you can't outshoot them, save first and take the bet."
trigger: encounter
trigger_hint: "If you hear gunshots in the woods of Kelly County and find ecologists culling iguanas…"
response: "Save, then accept the wager after the warm-up and win it. Losing loses the boost for good."
time_limit:
completion: none
location: "Woods east of Port Gellhorn, Kelly County"
requires: []
from_event: ev-iguana-bet
reward: "Double your stake (bets of $100 or $250 are reported) and a permanent increase to max Focus"
garage:
lost_on: fail
spoiler: minimal
verified: true
reviewed: 2026-12-09
sources:
  - "in-game"
  - "https://beebom.com/gta-6-iguana-shooting-challenge/"
  - "https://gta6ops.com/guides/random-encounters/"
  - "https://www.ezg.com/blog/gta-6-permanent-stat-boosts-locations-checklist"
  - "https://www.gtaboss.gg/gta-6/guides/gta-6-permanent-stat-upgrades"
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/animal-encounters/iguana-shooting-contest/"
tags: [gta6, gta6/item, gta6/upgrade, gta6/missable]
---

# Iguana bet Focus boost

## What

A group of ecologists culling iguanas bet you can't outshoot them. Winning the bet permanently raises max Focus. Losing it loses the boost for good.

## How

Follow the gunshots to the clearing and do the warm-up round. Make a manual save, then accept the wager and shoot more iguanas than the ecologists before the timer ends. If you lose, reload the save.

## Notes

Also called: the iguana contest, the iguana cull, Iguana Target Practice, Ecology 101. The warm-up round alone doesn't give the boost.

## Research

- gtaboss (stat upgrades): North Kelly County clearing, beat the ecologists' iguana count for $500 and +Focus; no requirements listed.
- The ledger's chapter audit had an "iguana contest" as out: unnamed or repeatable. Even if the contest repeats, the boost is a one-time unique reward, so it's logged here (vault only).
- 2026-12-04 (events sweep): GTABase's random-events list ("Iguana Target Practice", Port Gellhorn) and Dexerto's "Iguana Shooting Contest" both describe the bet as $250, with no stat boost. Dexerto says it can happen at any of three spots. Neither says what happens if you lose or refuse. The Focus boost and the $500 rest on gtaboss alone and conflict with both. Nothing can be lost as far as any source says, so no `ev-` (owner's event rule) and `missable: false`. Treat the boost itself as doubtful until a second source confirms it.
- 2026-12-09: the owner lost the contest in their own game and the Focus boost was gone for good (first-hand, confirmed the same day). Why the tracker missed it: no source says what losing does, and the 12-04 sweep read that silence as "nothing can be lost", so the record stayed `missable: false` (vault only) and the boost was left as doubtful in the backlog. Absence of a stated fail state isn't evidence the item can't be lost.
- 2026-12-09: the boost is now confirmed by three more sites. Beebom (iguana guide, 29 Nov) puts it in the woods east of Port Gellhorn in Chapter 2, with a $100 wager paid back as $200 and a permanent max Focus upgrade; it says only winning the wager counts. gta6ops (random encounters, 28 Nov) shows a win screen with +$250 and "Max focus increased", reports $100 and $250 wagers, and says nothing about losing. EZG (stat boosts, 4 Dec) lists it as a max Focus reward for winning. games.gg (2 Dec) has a $100 wager, timers of about 30 and 45 seconds, and a declined double-or-nothing rematch, with no word on Focus. None of them says whether a lost or refused contest comes back. `verified: true` on the owner's play plus those sites. `lost_on: fail` gives it the app's Passed / Failed selector.
