---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-victor-maravilla-card
name: "Victor Maravilla card (Los Santos Corkers)"
kind: collectible
tracking: checklist
start: you
severity: soft
missable: false
grab: true
protagonist: any
opens_mission: m-whats-in-the-bag
opens_when: start
opens_chapter: ch02
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "The motel copy is lost at Checking Out, but a second copy is reported at a bench in Ambrosia."
hint: "Look in the motel's shared kitchen before you move out."
trigger:
trigger_hint:
response:
time_limit:
completion: none
location: "Starlet Motel kitchen fridge, Port Gellhorn (backup: Ambrosia, Kelly County)"
requires: []
reward: "A Los Santos Corkers set card"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://powerpyx.com/gta-6-los-santos-corkers-collectible-card-set-locations"
  - "https://finalboss.io/gta-6-missables"
  - "https://fandomwire.com/gta-6-important-things-before-finishing-chapter-2/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://beatcopgame.com/?p=76634"
  - "https://powerupgaming.co.uk/?p=110696"
  - "https://gamerch.com/gta6/1034369"
tags: [gta6, gta6/item, gta6/collectible]
---

# Victor Maravilla card (Los Santos Corkers)

## What

A Los Santos Corkers card stuck to the fridge in the Starlet Motel kitchen. Another copy is reported in Ambrosia, so losing the motel one isn't the end.

## How

Take the card off the fridge in the motel kitchen while you still live there. If you already left, check the bench outside the restrooms at the Ambrosia ball field.

## Notes

The motel copy is the easy one. Grab it while you're home.

## Research

- FandomWire, KS Gaming Media, FinalBoss, and GamingProMax all treat the motel copy as missable after Chapter 2. GamingProMax says it found no alternate location.
- Two sources give a fallback: FinalBoss's missables page says to check the dugout bench at the baseball field west of Ambrosia, and PowerPyx's Los Santos Corkers page now lists Victor Maravilla (card 2) at Ambrosia, on a bench outside the bathrooms. A search snippet of the same PowerPyx page described the motel fridge copy as missable, so that page appears to have been updated.
- Because two sources agree on a second copy, severity is `soft`. If the Ambrosia copy turns out to be a different variant, raise this to `permanent` and set `closes_mission: m-checking-out`, `closes_when: start`, `closes_chapter: ch02`.
- 2026-12-05: Beatcop, PowerUp and Gamerch say the motel copy is lost at Checking Out. PowerUp and Gamerch also give a second copy near Ambrosia, which fits `missable: false`.
- 2026-12-15: flagged as an easy grab (`grab: true`), per the owner: not missable (a second copy is reported in Ambrosia), but it's right there during the motel stay and cards sell. Window set to the motel stay (closes at Checking Out) so the site drops it afterwards.
