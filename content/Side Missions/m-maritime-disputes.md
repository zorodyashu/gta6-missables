---
created: "2026-12-04T18:00"
type: gta-mission
id: m-maritime-disputes
name: "Maritime Disputes"
chapter: ch03
order: 25
missable: false
kind: side
requires: [m-search-the-dive-sites]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Kenton calls Jason once three dive sites are cleared and you've checked in at his shop"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/maritime-disputes"
  - "https://www.gtabase.com/gta-6/strangers/search-the-dive-sites"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Maritime Disputes

## Summary

Kenton calls Jason about a dispute over sunken crates in Gambit Bay.

## Point of No Return

## Closes at This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_mission = this.id
SORT severity ASC
```

## Decisions in This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", moment, impact, timed, reversible
FROM -"_templates"
WHERE type = "gta-decision" AND mission = this.id
```

## Notes

- Also called: Maritime Dispute, Kenton's last mission.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Jason only. Needs Island Dreams, at least three of Kenton's dive sites and the "Check in with Kenton" scene, then Kenton calls in Chapter 3 (the dive sites page says between the end of Chapter 2 and early Chapter 3). Rewards: Kenton's last two dive sites and the hidden trophy This Was No Boat Accident. His shop stays open afterwards.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. PowerPyx (https://www.powerpyx.com/gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough/) is silent too; Kenton's shop stays open afterwards (GTABase).
- 2026-12-07: PowerPyx's walkthrough agrees: at least three dive sites and the Check in with Kenton scene, then Kenton gets back in touch with Jason in Chapter 3 (he's unavailable in Chapter 2), starts at Key Lento, a dive to crates near a cargo ship in Gambit Bay, and the bronze trophy This Was No Boat Accident. It names no cash and doesn't mention the last two dive sites or the shop staying open. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Search the Dive Sites (three sites and the check-in), then Kenton's call in Chapter 3 (GTABase; PowerPyx agrees). Only the first part of that strand is needed, but the dive sites have one note, so it's the anchor. Checked 2026-12-07.
