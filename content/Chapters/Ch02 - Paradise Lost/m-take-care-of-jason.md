---
created: "2026-12-02T18:00"
type: gta-mission
id: m-take-care-of-jason
name: "Take Care of Jason"
chapter: ch02
order: 30
kind: story
requires: [m-whats-in-the-bag]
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
  - "https://www.gtabase.com/gta-6/missions/take-care-of-jason"
  - "https://www.powerpyx.com/?p=369754"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Take Care of Jason

## Summary

Keep checking in on Jason at the motel until he's back on his feet.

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
- Name conflict. GTABase calls it Play Nurse. PowerPyx shows Take Care of Jason with the objective Play Nurse. Tech Nerdiness and Beebom use Take Care of Jason. Not in the lean lists.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: PowerPyx's walkthrough (Take Care of Jason) agrees: opens after What's in the Bag?, Lucia checks on Jason at the Starlet Motel at the end of each day, and it completes by itself after Breakfast Run. The objective reads "Check in regularly"; Play Nurse is only the name shown when pausing during its cutscene. Reward: a relationship increase. It says the mission can't be missed, since the story sends you back to the motel. Verified on GTABase + PowerPyx.
- Unlock: no unlock of its own. It runs through all of Chapter 2 and ends after Breakfast Run (GTABase, page titled Play Nurse), so it's anchored at the chapter's first mission. PowerPyx agrees it opens after What's in the Bag? and ends after Breakfast Run. Checked 2026-12-07. `requires` was [m-ambulance-chaser], which came from list order.
