---
created: "2026-12-02T18:00"
type: gta-mission
id: m-pool-day
name: "Pool Day"
chapter: ch04
order: 25
missable: false
kind: other
requires: [m-another-life]
protagonist: jason
point_of_no_return: false
replayable: no
trigger: story
trigger_hint: "Starts right after Another Life"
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
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.gtabase.com/gta-6/missions/pool-day"
  - "https://gta.wiki/wiki/Pool_Day"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pool Day

## Summary

A lazy day at the hotel pool.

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

Recorded as `kind: other` and kept off the main story chain, so no story mission requires it. Promote it to `story` and wire it into `requires` once its gate is confirmed.

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- PowerPyx, Tech Nerdiness, Beebom, and FinalBoss list it in the main chain. GTABase calls it optional. It's kept off the main story chain (Company Cars doesn't require it) until that's settled. Protagonist per FinalBoss. GTABase also lists an optional Attend Eddie Acosta's Party here.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): conflict. GTABase now calls it a missable, time-sensitive optional mission that can only be played at this point, but it also starts right after Another Life and Company Cars and Lawyer Up need it (Unlock line), so in practice it can't be skipped. One GTABase commenter says after a save and quit the pool option never came; unconfirmed. No warning added; listed in the report.
- 2026-12-05: gta.wiki lists it as a story mission that unlocks Company Cars and Lawyer Up. No source says it can be declined. One unmoderated comment on GTABase says the pool never came up after a save and reload.
- Unlock: Another Life: starts right after (GTABase). GTABase calls it optional, yet Company Cars and Lawyer Up both need it (GTABase, VGC). Checked 2026-12-03.
