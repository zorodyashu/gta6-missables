---
created: "2026-12-04T12:00"
type: gta-missable
id: ms-bad-driver
name: "Play Bad Driver! before Power Play"
for_mission: m-bad-driver
clue:
missable: true
kind: side-mission
tracking: checklist
severity: permanent
protagonist: any
opens_mission: m-party-hard
opens_when: complete
opens_chapter: ch04
opens_note: "Andrea gets in touch after Party Hard and points you to a bar in Millport"
closes_mission: m-power-play
closes_when: start
closes_chapter: ch04
closes_note:
hint: "An old crew member is drinking in Millport. Don't put it off."
trigger: phone-call
trigger_hint: "Andrea gets in touch: Felipe has been seen in Millport"
response:
time_limit:
completion: none
location: "A bar in Millport"
requires: []
from_event:
reward: "Felipe's car or a $20,000 bounty, depending on your choice"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/bad-driver"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.mmoso.com/news/gta-6-chapter-4-missables-guide"
  - "https://finalboss.io/grand-theft-auto-vi-missables-checklist-for-chapters-1-5"
  - "https://www.gtabase.com/gta-6/missions/bad-driver"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Play Bad Driver! before Power Play

## What

The side mission Bad Driver! It opens after Party Hard and is gone for good once Power Play starts.

## How

Play Bad Driver! (Andrea's job about Felipe) any time after Party Hard, before you start Power Play.

## Notes

- Also called: Find Felipe.
- The mission itself is `m-bad-driver`. Its decision is `d-felipes-fate`, and one outcome gives `ms-collect-felipes-gift`.

## Research

- Added 2026-12-04 as the warning record for `m-bad-driver`. The site only warns through missable records, so the mission's own window wasn't shown. The window, sources and verification are carried over from that note, where five sources agree on it.
- Trigger: the mission note says Andrea gets in touch. Recorded as `phone-call`. Unconfirmed whether it's a call or a text.
- 2026-12-05 audit: the window opened at Party Hard, but nothing in the data put Party Hard before Power Play, so the app could close it before it opened. `m-childs-play` now requires Party Hard (GTABase). MMOSO's Chapter 4 list and FinalBoss's chapter checklist agree it's lost once Power Play starts.
