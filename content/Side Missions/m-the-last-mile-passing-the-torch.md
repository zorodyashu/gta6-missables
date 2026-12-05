---
created: "2026-12-02T19:00"
type: gta-mission
id: m-the-last-mile-passing-the-torch
name: "The Last Mile: Passing the Torch"
chapter: ch04
order: 28
missable: false
kind: side
requires: [m-pool-day]
protagonist: jason
point_of_no_return: false
replayable: no
trigger: phone-call
trigger_hint: "Pilot Pete calls shortly after Pool Day"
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
  - "https://www.powerpyx.com/?p=372374"
  - "https://finalboss.io/gta-6-pilot-pete-the-last-mile"
  - "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.gtabase.com/gta-6/strangers/the-last-mile-passing-the-torch"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# The Last Mile: Passing the Torch

## Summary

Jason's first job for Pilot Pete: search his hangar, then fly his plane on a drop run and bring it back.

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

- It pays $12,000 and starts a run of delivery jobs. (Moved from the summary on 2026-12-02.)

The questline counts toward the Strangers & Freaks trophy and isn't missable itself. Only the weapon in the hangar is at risk (ms-petes-kz-59).

## Research

- FinalBoss: Pete's message reaches Jason "around Pool Day". A search summary of GTABase said a call shortly after Pool Day. `requires: [m-pool-day]` follows that.
- PowerPyx's Strangers & Freaks list counts the Pete quests toward the trophy and says non-missable quests stay available after the story. KS says the delivery jobs can wait.
- The follow-up runs (Backseat Pilot, Southpoint Airfield, Avery Allen & Co., and the final Deliver Packages) have deadlines inside each job but no missables or decisions, so they get no records.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The KZ-59 in the hangar is the loss, already in `ms-petes-kz-59` (PowerPyx https://www.powerpyx.com/gta-6-the-last-mile-passing-the-torch-recover-petes-plane-walkthrough/ says to grab it, without a stated cutoff).
- Unlock: Pilot Pete calls shortly after Pool Day (GTABase). gta.wiki's infobox agrees on Pool Day (https://gta.wiki/wiki/The_Last_Mile:_Passing_the_Torch). Checked 2026-12-05.
