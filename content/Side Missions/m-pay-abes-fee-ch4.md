---
created: "2026-12-02T18:00"
type: gta-mission
id: m-pay-abes-fee-ch4
name: "Pay Abe's Fee"
chapter: ch04
order: 45
missable: false
kind: other
requires: [m-party-hard]
protagonist: any
point_of_no_return: false
replayable: no
trigger: other
trigger_hint: "Abe asks for his fee after Party Hard"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission:
closes_when:
closes_chapter:
closes_note:
retired: true
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gtabase.com/gta-6/missions/lawyer-up"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pay Abe's Fee

## Summary

Pay Abe his fee.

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
- A cash step. FinalBoss and Tech Nerdiness put it right after Lawyer Up. PowerPyx and Beebom put it after Party Hard. GTABase leaves it out. It's kept off the main chain until its exact gate is known. Tech Nerdiness advises having cash ready before Chapter 4. The id has a chapter suffix because Chapter 5 has a step with the same name.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. GTABase lists the payment as a Lawyer Up objective needed to move on, so the story can't pass it. No source says what failing it does.
- 2026-12-05, per the owner: retired. No source lists the fee as a mission of its own; GTABase treats the $75,000 payment as part of `m-lawyer-up`, so it's folded into that mission.
- Unlock: Party Hard: Abe then asks for $75,000. GTABase treats it as the last objective of Lawyer Up, not a mission of its own. Checked 2026-12-03. `requires` was [m-lawyer-up], which came from list order. Re-checked 2026-12-04: GTABase's Party Hard page doesn't mention the fee.
