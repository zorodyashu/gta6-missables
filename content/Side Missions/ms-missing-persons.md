---
created: "2026-12-05T18:00"
type: gta-missable
id: ms-missing-persons
name: "Missing Persons"
clue: "A tip line job"
for_mission: m-missing-persons
missable: true
kind: side-mission
tracking: checklist
severity: permanent
protagonist: any
opens_mission: m-gellhorns-missing-tourists
opens_when: complete
opens_chapter: ch02
opens_note: "The tip line asks you to come back once Gellhorn's Missing Tourists is done"
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "One guide says finish it in Chapter 2, because starting it in Chapter 3 may soft-lock it. Others give no deadline, so it may stay open"
closes_by: "Gamerch (one source, hedged)"
closes_alt: "never: no deadline given (GTABase)"
hint: "If the tip line asks for a follow-up, do it before you leave Port Gellhorn."
trigger: other
trigger_hint: "The tip line asks you to come back alone to the warehouse across from Moses' shop"
response:
time_limit:
completion: unknown
location: "Warehouse across from Moses' shop, Port Gellhorn"
requires: []
reward:
spoiler: standard
verified: false
reviewed: 2026-12-05
sources:
  - "https://gamerch.com/gta6/1034369"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Missing Persons

## What

The follow-up to Gellhorn's Missing Tourists: the tip line asks you to return to a Port Gellhorn warehouse.

## How

Once the tip line calls you back, go to the warehouse across from Moses' shop before you start Checking Out.

## Notes

- The warning for [[m-missing-persons]]. Also called: Kelly County Missing Persons.

## Research

- 2026-12-05: Gamerch's missables list (Japanese) says to finish it in Chapter 2, and that starting it in Chapter 3 may soft-lock it. No other source gives a deadline (GTABase's mission page doesn't). Per the owner, the earliest claimed close is used as a placeholder, and the other claim is kept in `closes_alt`. One hedged source, so `verified: false`.
