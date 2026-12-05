---
created: "2026-12-02T18:00"
type: gta-mission
id: m-checking-out
name: "Checking Out"
chapter: ch02
order: 180
kind: story
requires: [m-afternoon-delight, m-prepare-for-vice-city]
protagonist: any
point_of_no_return: true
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
  - "https://www.magicgameworld.com/gta-6-checking-out-walkthrough-chapter-2-point-of-no-return/"
  - "https://finalboss.io/gta-6-missables"
  - "https://www.gtabase.com/gta-6/missions/checking-out"
  - "https://www.gtabase.com/gta-6/articles/everything-to-do-before-the-final-mission-of-chapter-2-in-gta-6"
  - "https://www.keengamer.com/articles/guides/gta-6-prepare-for-vice-city-walkthrough-how-to-get-15000-and-start-checking-out/"
  - "https://gta.wiki/wiki/Checking_Out"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Checking Out

## Summary

Jason and Lucia pack up and leave the motel to meet Dre'Quan in Vice City.

## Point of No Return

Starting it ends Chapter 2. The Starlet Motel stops being your home, and anything left there can no longer be reached. It needs the other Chapter 2 missions done and $15,000 on hand. No money reset is reported here.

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
- Marked CHAPTER 2 POINT OF NO RETURN on GTABase. Magic Game World and FinalBoss agree. KS Gaming Media says Port Gellhorn can still be visited later.
- Ch02 research pass (2026-12-02): motel pickups that close here are ms-vicki-card and ms-bryson-powers-card. Billy's two jobs (ms-thrillbillies, ms-twist-wrist-smash-grab) are recorded as closing here on FinalBoss's word only. ibtimes notes a shotgun on Jason's bed at the start of the mission (an in-mission tool, not a missable).
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-05 gating check: GTABase's before-Checking-Out article calls Moses' jobs optional and says to pay Linda first, but neither it nor the mission page names the main missions that must be done. `requires` unchanged.
- 2026-12-05: KeenGamer's Prepare for Vice City walkthrough says Hit Avery Pawn, Hit Kingpin Bowling, Impounded Vehicle, Veteran Hunted and Afternoon Delight must be done, and Billy's jobs don't block it. KeenGamer's own missables article names only Afternoon Delight, and gta.wiki says Afternoon Delight unlocks it. PowerPyx marks 4 tasks after Coffee Break without naming the others. Nothing says Moses, Daily Driver, New Look, How Do I Look?, Ambulance Chaser or Behind on Payments is required. `requires` unchanged.
- Unlock: $15,000 and all available main missions done, then your partner calls (GTABase). GamesFuze agrees on $15,000 and every Chapter 2 main mission, naming none (https://gamesfuze.com/gta-6-wiki/missions/checking-out/). KeenGamer's Prepare for Vice City guide (https://www.keengamer.com/articles/guides/gta-6-prepare-for-vice-city-walkthrough-how-to-get-15000-and-start-checking-out/) says it waits for Cal's text and lists the post-Coffee Break jobs that block it (Hit Avery Pawn, Hit Kingpin Bowling, Impounded Vehicle, Veteran Hunted, Afternoon Delight), while GTABase's Chapter 2 checklist calls Veteran Hunted and the robberies optional. No source names Moses, Daily Driver, New Look, How Do I Look?, Ambulance Chaser or Behind on Payments as required, so `requires` is unchanged (hub Open Questions). Checked 2026-12-05. `requires` was [m-afternoon-delight], which came from list order.
