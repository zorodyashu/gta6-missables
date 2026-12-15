---
created: "2026-12-04T18:00"
type: gta-mission
id: m-peach
name: "Peach!"
chapter: ch03
order: 193
missable: false
kind: side
requires: [m-pay-the-cellerica-fee]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Andy texts Lucia that she's ready; use the bench at the Belville marker"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/peach"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-peach-join-the-cellerica-initiation-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Peach!

## Summary

Andy shows Lucia around the Cellerica compound for her initiation.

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

- Accepting or refusing the vape sticks doesn't change the strand (GTABase), so there's no decision record.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Pay the Cellerica Fee, Andy texts Lucia. Reward: a Cloud Manifestick (the ledger had "no reward"). The choices only change Cecilia's comment at the end.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. GTABase: your choices in the initiation don't change the strand.
- 2026-12-07: PowerPyx's walkthrough agrees on the start (after the fee and some other missions, Andy texts Lucia, who must be the one playing; a bench in Belville), the compound tour and initiation, and that the vape and defusing choices don't change the strand (doing both every time earns Cecilia's approval at the end). It disagrees on the reward: PowerPyx gives none beyond Cellerica membership, and says the Cloud Manifestick Cecilia leaves is handed to Andy. GTABase (per the line above) lists the Cloud Manifestick as the reward. GTABase refused fetches today, so it couldn't be re-checked. Left unverified until it's clear whether Lucia keeps the Manifestick.
- Unlock: Pay the Cellerica Fee, then Andy's text (GTABase; PowerPyx agrees). Checked 2026-12-07.
- 2026-12-15 (deep dive): settled. games.gg, eGamers and KeenGamer all say the Cloud Manifestick is handed to Andy, not kept by Lucia. KeenGamer says the only Manifestick the player keeps across the questline is the Pure Manifestick, from Climbing the Cellerichain.
