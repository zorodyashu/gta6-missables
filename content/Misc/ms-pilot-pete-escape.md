---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-pilot-pete-escape
name: "Don't leave the pilot behind"
missable: true
kind: character
tracking: checklist
start: mission
severity: permanent
protagonist: jason
opens_mission: m-company-property
opens_when: start
opens_chapter: ch03
opens_note:
closes_mission: m-company-property
closes_when: complete
closes_chapter: ch03
closes_note:
hint: "On this job, make sure everyone who came with you leaves with you."
trigger:
trigger_hint:
response:
time_limit:
completion: unknown
location: "The airfield escape"
requires: []
reward: "Keeps a later optional storyline with the pilot available"
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/company-property"
  - "https://gta.wiki/wiki/Company_Property"
tags: [gta6, gta6/item, gta6/character, gta6/missable]
---

# Don't leave the pilot behind

## What

The pilot who helps you at the airfield has to get out with you. Abandoning him locks some later optional content.

## How

During the escape, stay with Pilot Pete and make sure he gets away safely instead of driving off without him.

## Notes

Pilot Pete's questline is one of those that count toward the Strangers & Freaks trophy. If his later content is what's lost, missing this could cost that trophy.

## Research

- Only GTABase says this: abandoning Pilot Pete permanently locks you out of "some optional content later". It doesn't say what.
- Bloxodes lists Pilot Pete's questline among those counting toward Strangers & Freaks, and says it's Jason-only. Whether the locked content is that questline is unconfirmed, so `completion: unknown`.
- FinalBoss's Chapter 3 walkthrough has Pete leading Jason through the hangar, which is why `protagonist: jason`.
- 2026-12-04 second-source pass: PowerPyx's Company Property walkthrough (https://www.powerpyx.com/gta-6-company-property-walkthrough/) has you follow Pete through the escape and into the plane, with no failure or alternate outcome described. A search summary mentioned a "Pete died" mission fail during the ambush (not confirmed on an opened page), which would make this a fail state rather than a missable. Still single-source.
- 2026-12-07: No second source. games.gg's Company Property walkthrough (https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-company-property-mission-walkthrough-cargo-tips/) only says to stay close to Pete in the hangar, and treats the cargo as the only thing that changes the outcome; it says there is no dialogue choice. NiaDB's mission page (https://meowdb.com/gta6/missions/company-property) and its missables list, plus FandomWire and eGamers, don't mention abandoning him. Still GTABase alone; `verified: false`. games.gg reads as mild evidence against, but it doesn't address leaving him.
- 2026-12-15 (deep dive): gta.wiki's Company Property page (https://gta.wiki/wiki/Company_Property) lists "Escape with Pete" as a mission objective and names no missable or failure tied to him; it says nothing about locked later content. Still GTABase alone for the lockout claim; `verified: false`.
