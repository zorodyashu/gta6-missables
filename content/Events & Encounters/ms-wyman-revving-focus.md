---
created: "2026-12-15T12:00"
type: gta-missable
id: ms-wyman-revving-focus
name: "Wyman's revving Focus boost"
clue: "Engine noise outside your motel room"
missable: true
kind: upgrade
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "During the Starlet Motel stay"
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "The scene can't be triggered after you leave the motel"
hint: "If a neighbour at the motel won't stop revving his engine, go and see what he wants."
trigger: encounter
trigger_hint: "If someone keeps revving a car in the Starlet Motel lot…"
response: "Go out and help Wyman with his car before Checking Out. It permanently raises max Focus."
time_limit:
completion: none
location: "Starlet Motel parking lot, Port Gellhorn"
region: [port-gellhorn]
requires: []
from_event: ev-wyman-revving
reward: "A permanent max-Focus increase (+3% per The Click and gta6pocket, +2% per Nerdschalk), and possibly $50 by BuckMe text"
garage:
lost_on:
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.theclick.gg/?p=126039"
  - "https://nerdschalk.com/focus-buff-helping-wyman-gta-6/"
  - "https://gta6pocket.com/en/missables/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-2-guide-all-missables-and-things-to-do-before-checking-out/"
  - "https://www.ofzenandcomputing.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://gta6briefing.com/guides/gta-6-missables"
tags: [gta6, gta6/item, gta6/upgrade, gta6/missable]
---

# Wyman's revving Focus boost

## What

A permanent max-Focus boost for helping Wyman with his revving car in the Starlet Motel lot. It can only be had during the motel stay.

## How

When you hear a car revving outside your motel room, go out and help Wyman. Do it before Checking Out.

## Notes

## Research

- 2026-12-15 (deep dive): two sites confirm the boost (The Click, Nerdschalk; gta6pocket also), disagreeing on its size (+3% or +2%); only The Click and gta6pocket mention $50. Three sites say the scene is gone once you leave the motel (Of Zen and Computing, KeenGamer, gta6briefing). Not stated whether the boost can be earned twice. Encounter: `ev-wyman-revving`.
