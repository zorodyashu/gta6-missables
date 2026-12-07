---
created: "2026-12-02T18:00"
type: gta-mission
id: m-south-leonida-real-estate
name: "South Leonida Real Estate"
chapter: ch03
order: 270
kind: story
requires: [m-mami-knows-best]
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
  - "https://www.videogameschronicle.com/guide/grand-theft-auto-6-complete-walkthrough-hub/"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://www.gtabase.com/gta-6/missions/south-leonida-real-estate"
  - "https://www.powerpyx.com/?p=369818"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# South Leonida Real Estate

## Summary

Lucia meets up with Mia again and has another run-in with the M7 gang, this time with its boss, Terro.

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
- Big position conflict. GTABase, PowerPyx, Beebom, and Tech Nerdiness put it near the end of the chapter. VGC, Dexerto, Red Bull, and Gfinity put it sixth. Red Bull calls it South Leonida Estate. VGC has no walkthrough for it.
- 2026-12-02 missables pass: GTABase's mission page says it unlocks after Mami Knows Best, once Mia contacts Lucia again (can take several in-game days). It starts from the note on Mia's office door in Hamlet. That supports the early position in the lean lists. Mia sends $2,000 many in-game days later. No missables or choices.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: PowerPyx's walkthrough (South Leonida Real Estate (Meet Mia)) agrees: needs Mami Knows Best, Mia gets back in touch with Lucia, which can take many in-game days but should come in Chapter 3, starts from the note on Mia's office door in Hamlet, Lucia only, and Mia sends $2,000 many in-game days after. No missables, choices or timers mentioned. Verified on GTABase + PowerPyx.
- Unlock: Mami Knows Best, then Mia gets back in touch, which can take several in-game days (GTABase; PowerPyx agrees). Checked 2026-12-07. `requires` was [m-cooties], which came from list order.
