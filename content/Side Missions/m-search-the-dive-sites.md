---
created: "2026-12-04T18:00"
type: gta-mission
id: m-search-the-dive-sites
name: "Search the Dive Sites"
chapter: ch01
order: 95
missable: false
kind: side
requires: [m-island-dreams]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "After Island Dreams, Kenton marks shipwreck dive sites on the map a few at a time"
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
  - "https://www.gtabase.com/gta-6/strangers/search-the-dive-sites"
  - "https://www.powerpyx.com/?p=367985"
  - "https://finalboss.io/gta-6-kenton-underwater-discoveries"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Search the Dive Sites

## Summary

Kenton Rees, a dive shop owner in the Keys, marks shipwrecks for Jason to search with a metal detector.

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

- Also called: Kenton's dive sites, Check in with Kenton (the scene that adds more sites).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: unlocked by Island Dreams, Jason only. Dive to wrecks, dig up treasure and sell it to Kenton. After the first two sites a "Check in with Kenton" scene adds three more; Maritime Disputes adds the last two. GTABase says nothing in it is missable and it can be finished after the story.
- PowerPyx lists Search the Dive Sites, Check in with Kenton and Maritime Dispute under Kenton.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase says nothing here is missable and the dives can be finished in free roam.
- 2026-12-07: FinalBoss's Kenton diving guide agrees with GTABase: after Island Dreams, answer Kenton's call and visit his marker in Key Lento, which adds the dive sites; Jason; scuba down with the metal detector and turn the finds in to Kenton, whose next call or text opens more sites. It says nothing is missable and the dives stay open after the story (Kenton may vanish from the map for a while after Chapter 1, then return). It doesn't give GTABase's two-three-two batches. Two sources agree, so `verified: true`.
- Unlock: Island Dreams, then Kenton's call (GTABase, FinalBoss). Checked 2026-12-07.
