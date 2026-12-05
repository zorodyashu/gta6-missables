---
created: "2026-12-02T18:00"
type: gta-mission
id: m-pipework
name: "Pipework"
chapter: ch01
order: 70
kind: story
requires: [m-gear-up, m-lab-fees, m-just-a-scratch, m-unwanted-attention]
protagonist: jason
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
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://www.gtabase.com/gta-6/missions/pipework"
  - "https://www.videogameschronicle.com/guide/gta-6-pipework-mission-walkthrough/"
  - "https://www.powerpyx.com/gta-6-get-shirleys-rum-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Pipework

## Summary

Jason collects rent from Brian's tenant Mandy and ends up doing repairs around her place.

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
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-03 game-checklists sweep: game-checklists.com repeats an unverified player claim that if you wait too long, Brian texts that he already got the rent from Mandy and the job is gone; others got it as one of Brian's first jobs. Every mission list here has Pipework as a story mission, so it isn't recorded as missable.
- Unlock: Gear Up, Lab Fees, Just a Scratch and Unwanted Attention: Pipework appears once all four are done (PowerPyx, Get Shirley's Rum walkthrough). GamesFuze names the same four (https://gamesfuze.com/gta-6-wiki/missions/pipework/). Checked 2026-12-05. `requires` was [m-gone-fishing], the "open in any order after Gone Fishing" anchor (VGC), and before that [m-unwanted-attention] from list order.
