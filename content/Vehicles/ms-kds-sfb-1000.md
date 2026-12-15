---
created: "2026-12-04T22:00"
type: gta-missable
id: ms-kds-sfb-1000
name: "KD's SFB 1000"
clue: "A bike in an alley"
missable: true
kind: vehicle
tracking: lookout
start: contact
severity: permanent
protagonist: any
opens_mission: m-photo-shoot
opens_when: complete
opens_chapter: ch04
opens_note: "A few in-game days after Photo/Shoot, when Dre'Quan's Gift opens"
closes_mission: m-sunset
closes_when: start
closes_chapter: ch04
closes_note: "Three guides say it's gone once the Y Hotel front desk note starts Sunset. One says no cutoff is confirmed"
closes_by: "Beatcop, gta6pocket, games.gg"
closes_alt: "may not be lost: u7buy says no permanent cutoff is confirmed"
hint: "After the photo shoot chase, someone leaves you a bike."
trigger: text
trigger_hint: "If someone from the photo shoot texts that he left you a gift..."
response: "Follow the marker to the La Perle body shop and take the bike"
time_limit:
completion: none
location: "Alley behind the Pay 'n' Spray, La Perle"
requires: []
from_event:
reward: "Nagasaki KD's SFB 1000, a standout motorbike"
garage: needs-slot
spoiler: standard
verified: true
reviewed: 2026-12-04
sources:
  - "https://game-checklists.com/gta6/standout-vehicles-checklist/"
  - "https://beatcopgame.com/gta-6-chapter-4-missables-and-items-to-get-before-it-ends/"
  - "https://gta6pocket.com/en/missables/"
  - "https://games.gg/grand-theft-auto-vi/guides/chapter-4-missables-and-items-gta-6/"
  - "https://www.u7buy.com/blog/gta-6-all-missable-content/"
  - "https://powerpyx.com/gta-6-drequans-gift-walkthrough"
tags: [gta6, gta6/item, gta6/vehicle, gta6/missable]
---

# KD's SFB 1000

## What

KD's motorbike, left for you in an alley after the Photo/Shoot chase. A standout with no spawn point.

## How

Play Dre'Quan's Gift when it opens a few in-game days after Photo/Shoot. Take the bike from the alley behind the La Perle Pay 'n' Spray, then register it in a free garage spot or sell it.

## Notes

Also called: Dre'Quan's Gift, KD's bike. The keep-or-sell choice is d-keep-or-sell-the-bike.

## Research

- game-checklists (standout #86): left in an alley behind a Pay 'n' Spray in La Perle a few in-game days after the Chapter 4 Photo/Shoot chase, once Dre'Quan's Gift unlocks.
- The vault's m-drequans-gift (PowerPyx) gives the same bike and place, so the facts agree, but only one source was opened for this note.
- No source said it can be missed, so it was `missable: false` until 2026-12-11. `garage: needs-slot` because a registered standout needs a free slot (KeenGamer, game-checklists).
- 2026-12-11: Missables audit: Beatcop's Chapter 4 list, gta6pocket and games.gg (Chapter 4) all list Dre'Quan's gift as missable, lost when free roam ends at the Y Hotel note (Sunset). u7buy lists it but says no permanent cutoff is confirmed. Three sites agree, so it's now shown: `missable: true`, closing at Sunset, `verified: true`, with u7buy's claim in `closes_alt`. Modelled on `ms-collect-felipes-gift`. `m-drequans-gift` stays `missable: false`: no source says the mission itself closes.
- 2026-12-11: The audit's window-order check flags this record: it opens after Photo/Shoot, and no source says Sunset needs Photo/Shoot (Photo/Shoot is one of the Chapter 4 story missions no later mission is known to require; ledger, C15 gating check). Left as is: Photo/Shoot is a story mission, so in practice it comes before Sunset. Open Question.
- 2026-12-15 (deep dive): PowerPyx's Dre'Quan's Gift walkthrough (published 2026-11-25) gives no deadline and no missable warning, and says nothing on collecting after Sunset. games.gg's Chapter 4 list (updated 2026-12-08, re-read) also gives no cutoff for the bike, only the pickup spot and a $3,150 registration or a sale for over $5,000. Beatcop's Chapter 4 table (re-read) marks it Locked, before Chapter 4 ends, without saying whether it can be claimed after Sunset. So the loss claim is firm only in Beatcop, with gta6pocket as the other listing; no mature source says the bike is ever available after Sunset. Unchanged. Recommend: keep closing at Sunset, but note games.gg may not belong in `closes_by`.
