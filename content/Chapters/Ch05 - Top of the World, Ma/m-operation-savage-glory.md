---
created: "2026-12-02T18:00"
type: gta-mission
id: m-operation-savage-glory
name: "Operation Savage Glory"
chapter: ch05
order: 50
kind: story
requires: [m-doggie-bag, m-vc-baby]
protagonist: any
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
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/gta-6/missions/operation-savage-glory"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Operation Savage Glory

## Summary

Jason and Lucia go after a valuable shipment held by the Coast Guard.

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
- Chapter 5 pass (2026-12-02): PowerPyx lists the rewards as $50,000, the Pegassi Residences penthouse, returned weapons, gear and outfits, and the Snow Storm trophy (bronze, story, not missable). GTABase confirms $50,000 and that your pre-Chapter 5 gear is returned. Leaving the penthouse by elevator starts Honest Abe right away (both sources). No choices.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Doggie Bag and VC Baby, both (GTABase). Checked 2026-12-03. `requires` was [m-vc-baby], which came from list order.
- 2026-12-15: full free roam first returns after this mission, once you leave Abe's office (KS Gaming Media's Chapter 5 guide, NiaDB). The missions from Sunset up to here run one after another.
