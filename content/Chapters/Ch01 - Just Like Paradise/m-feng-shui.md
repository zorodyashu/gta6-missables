---
created: "2026-12-02T18:00"
type: gta-mission
id: m-feng-shui
name: "Feng Shui"
chapter: ch01
order: 100
kind: story
requires: [m-island-dreams, m-gear-up, m-just-a-scratch]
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
  - "https://www.gtabase.com/gta-6/missions/feng-shui"
  - "https://gamesfuze.com/gta-6-wiki/missions/feng-shui/"
  - "https://gamesfuze.com/gta-6-wiki/missions/gear-up/"
  - "https://gta.wiki/wiki/Feng_Shui"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Feng Shui

## Summary

Jason and Cal rearrange the furniture to get the house ready for Lucia.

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
- 2026-12-05: GamesFuze's Feng Shui page says it also needs a long gun and a repaired Ganado, and its Gear Up page says Feng Shui waits for a long gun. So Gear Up and Just a Scratch were added to `requires`. gta.wiki gives Island Dreams only, which doesn't rule the other two out. One site for the extra conditions.
- Unlock: Island Dreams, then a message (from Cal, per games.gg) and a marker at Jason's house (KeenGamer, https://www.keengamer.com/articles/guides/gta-6-feng-shui-walkthrough/; games.gg, https://games.gg/grand-theft-auto-vi/guides/gta-6-feng-shui-mission/; gta.wiki, https://gta.wiki/wiki/Feng_Shui; GamesFuze, https://gamesfuze.com/gta-6-wiki/missions/feng-shui/). GTABase alone says Cal texts after Hey Arnold! and that Island Dreams isn't needed: four sites against one. GamesFuze alone adds owning a long gun and a repaired Ganado. GamesFuze adds a long gun (Gear Up) and a repaired Ganado (Just a Scratch), both in `requires` since 2026-12-05. Checked 2026-12-05. `requires` was [m-hey-arnold] (GTABase), and before that [m-island-dreams] from list order.
