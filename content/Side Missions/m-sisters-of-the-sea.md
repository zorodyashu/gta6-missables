---
created: "2026-12-04T18:00"
type: gta-mission
id: m-sisters-of-the-sea
name: "Sisters of the Sea"
chapter: ch03
order: 165
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Talk to the Dodos Rising protesters outside the Oceanarium; Rosebud texts a few days later"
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
  - "https://www.gtabase.com/gta-6/strangers/sisters-of-the-sea"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-sisters-of-the-sea-help-free-the-orca-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Sisters of the Sea

## Summary

Rosebud, an activist from the Dodos Rising protest at the Oceanarium, plans to free an orca.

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

- Also called: the orca mission, Dodos Rising part 1 or 2 (it and Bring Out the Chimp go in either order).

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: no mission needed. Meet the protesters outside the Vice City Oceanarium on Catalan Key, then Rosebud texts a few in-game days later. No cash; you keep her healing crystal ("1 unlock").
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Killing guards only affects the criminal profile (GTABase).
- 2026-12-07: PowerPyx's own walkthrough agrees with GTABase: talk to Rosebud at the protest outside the Oceanarium on Catalan Key, she gets in touch later (PowerPyx says within a day, GTABase a few days); either protagonist, solo; free the orca by night; no cash, but you keep her crystal if you fetch it. PowerPyx says any chapter. Nothing said about missing it. Two sources agree, so `verified: true`.
- Unlock: no mission. The Oceanarium protest, then Rosebud's message (GTABase, PowerPyx). Checked 2026-12-07.
