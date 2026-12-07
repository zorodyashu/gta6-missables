---
created: "2026-12-02T18:00"
type: gta-mission
id: m-painkiller-supplier
name: "Painkiller Supplier"
chapter: ch02
order: 100
kind: story
requires: [m-girls-trip]
protagonist: lucia
point_of_no_return: false
replayable: no
trigger:
trigger_hint:
starts_from:
missable:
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
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/painkiller-supplier"
  - "https://www.powerpyx.com/?p=369762"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Painkiller Supplier

## Summary

Lucia waits for Dunk to call with a lead on painkillers for Jason.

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

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- Name conflict. GTABase calls it Got Pills? PowerPyx, Beebom, and Tech Nerdiness call it Painkiller Supplier. Same position in GTABase and PowerPyx.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: PowerPyx's walkthrough (Painkiller Supplier) agrees: it follows Girls' Trip, Lucia, and you wait for Dunk's call, which comes after a few in-game days of other missions; there's no marker and no reward. The objective then becomes "Dunk Will Be in Touch" until a second call starts Slam Dunk. Nothing on missing it. Web results suggest Got Pills? may be a separate step (a Starlet Motel neighbour), not another name for this one; GTABase refused fetches today, so the name conflict above wasn't rechecked. Verified on GTABase + PowerPyx.
- Unlock: Girls' Trip: it joins the mission list after it (GTABase; PowerPyx agrees). Checked 2026-12-07. `requires` was [m-how-do-i-look], which came from list order.
