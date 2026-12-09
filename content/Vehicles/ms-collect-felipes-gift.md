---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-collect-felipes-gift
name: "Collect Felipe's Gift"
clue: "A gift"
missable: true
kind: vehicle
tracking: lookout
start: contact
severity: permanent
protagonist: any
opens_mission: m-bad-driver
opens_when: complete
opens_chapter: ch04
opens_note: "Only on the path where Felipe walks away. He texts some time later."
closes_mission:
closes_when:
closes_chapter: ch04
closes_note: "No source gives a cutoff. Treated as closing with the chapter to be safe."
hint: "Mercy sometimes pays off later."
trigger: text
trigger_hint: "If someone you let off the hook texts about something he left for you..."
response: "Follow the new marker and pick up the car"
time_limit:
completion: none
location: "Lost Heaven Cemetery (single source)"
requires: []
reward: "Felipe's car, reportedly an '80 Declasse Impaler"
garage: needs-slot
spoiler: standard
verified: true
reviewed:
sources:
  - "https://powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/bad-driver"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
tags: [gta6, gta6/item, gta6/vehicle, gta6/missable]
---

# Collect Felipe's Gift

## What

An optional follow-up that hands you Felipe's own car. It only exists if you spare him in Bad Driver!.

## How

Spare Felipe, then wait for his text. Go to the marker it adds and take the car.

## Notes

Only reachable through the spare path of d-felipes-fate.

## Research

- PowerPyx, GTABase, VICE, and FinalBoss all say sparing Felipe leads to a later text and an optional "Collect Felipe's Gift" mission for his vehicle.
- Vehicle and location come from games.gg only: "80 Impaler Declasse at Lost Heaven Cemetery". Not confirmed elsewhere.
- Closing point: no source says when the offer ends. `closes_chapter: ch04` is a cautious assumption, not a sourced fact. If it turns out the car can be collected later, change this to `severity: soft` and clear the close.
- `completion: none`: PowerPyx and GTABase say Bad Driver! isn't required for completion.
