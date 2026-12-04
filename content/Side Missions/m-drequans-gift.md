---
created: "2026-12-02T19:00"
type: gta-mission
id: m-drequans-gift
name: "Dre'Quan's Gift"
chapter: ch04
order: 75
missable: false
kind: side
requires: [m-photo-shoot]
protagonist: any
point_of_no_return: false
replayable: no
trigger:
trigger_hint:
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
  - "https://www.powerpyx.com/gta-6-drequans-gift-walkthrough/"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Dre'Quan's Gift

## Summary

A few in-game days after the promo shoot, Dre'Quan tells you where he's left a race bike for you.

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

- Single source (PowerPyx): it opens a few in-game days after Photo/Shoot. The bike is KD's SFB 1000, left in the alley behind the Pay'n'Spray, and you can keep it or sell it.
- No source says whether it can be missed, so no window is set.
- The decision inside it is d-keep-or-sell-the-bike.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: not stated. Neither GTABase nor VGC has a page for it. Unconfirmed. Checked 2026-12-03. Re-checked 2026-12-04: not on GTABase's mission list either.
