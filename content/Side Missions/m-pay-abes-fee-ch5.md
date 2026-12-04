---
created: "2026-12-02T18:00"
type: gta-mission
id: m-pay-abes-fee-ch5
name: "Pay Abe's Fee"
chapter: ch05
order: 75
missable: false
kind: other
requires: [m-unfinished-business]
protagonist: any
point_of_no_return: false
replayable: no
trigger: other
trigger_hint: "An objective to pay Abe through BuckMe"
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
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/unfinished-business"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pay Abe's Fee

## Summary

Pay Abe's second fee.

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
- A cash step. PowerPyx and Beebom put it after Unfinished Business. Tech Nerdiness says between Honest Abe and Protective Custody, and advises bringing cash into the final chapter. GTABase leaves it out. It's kept off the main chain until its exact gate is known.
- Chapter 5 pass (2026-12-02): PowerPyx says to send $150,000 to the Lucretia Law Group through BuckMe. It requires Honest Abe, is "needed to trigger the ending", and gives nothing back. PowerPyx's Protective Custody page lists Pay Abe's Fee as its requirement. That supports promoting this to a gate before Protective Custody. `requires` was left unchanged for the hub owner to decide.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: not stated. No source lists it as a mission; GTABase's Unfinished Business page has a $150,000 payment to Abe inside that mission. Unconfirmed. Checked 2026-12-03. Re-checked 2026-12-04: GTABase's Unfinished Business page has the $150,000 BuckMe payment as an objective inside that mission, which starts right after Honest Abe.
