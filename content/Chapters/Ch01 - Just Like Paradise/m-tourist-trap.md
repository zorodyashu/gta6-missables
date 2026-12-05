---
created: "2026-12-02T18:00"
type: gta-mission
id: m-tourist-trap
name: "Tourist Trap"
chapter: ch01
order: 230
kind: story
requires: [m-recalibration]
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
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://www.videogameschronicle.com/guide/gta-6-chapter-1-warning-read-this-before-finishing-chapter-1-of-gta-6/"
  - "https://www.gtabase.com/gta-6/articles/how-to-keep-your-money-safe-in-gta-6"
  - "https://gurugamer.com/pc-console/how-to-keep-your-money-when-chapter-1-ends-in-gta-6-27606"
  - "https://www.gtabase.com/gta-6/missions/tourist-trap"
  - "https://www.videogameschronicle.com/guide/gta-6-tourist-trap-mission-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/pipework"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Tourist Trap

## Summary

Jason and Lucia take Mattia's job, posing as Mattia and Kat to collect a bag from a locker at the Grassrivers Visitor Center.

## Point of No Return

Starting it locks you into the last three missions of Chapter 1, and free roam doesn't come back until Chapter 2. Pocket cash, the BuckMe checking balance, the floor stash in Jason's house, the Key Lento house, and personal vehicles (including Ultimate Edition cars) are all lost. Family Savings, weapons, clothing, and the Jason and Lucia relationship level carry over.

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
- Marked CHAPTER 1 POINT OF NO RETURN on GTABase. KeenGamer, VGC, and GuruGamer agree. VGC says starting it (not accepting it) is the trigger. FinalBoss says accepting it. GuruGamer says a $5,000 lockbox can be recovered from Jason's old house after Chapter 2 starts.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-05 gating check: neither GTABase (Tourist Trap and Pipework pages) nor VGC says Tourist Trap needs Pipework, Gear Up, Lab Fees, Just a Scratch, Unwanted Attention or Island Dreams, or whether those are lost if undone. GTABase calls it Chapter 1's last free roam, and VGC says you're locked into the following missions. `requires` unchanged (Open Questions).
- 2026-12-05: Hey Arnold! now requires Unwanted Attention (gta.wiki, GamesFuze), and Feng Shui requires Gear Up and Just a Scratch (GamesFuze), so those three now come before Tourist Trap in the data. Lab Fees and Pipework still don't: only GamesFuze puts Pipework on the main path. No page says what happens to an unfinished job at Tourist Trap.
- Unlock: marked right after Recalibration; talk to Lucia on the beach in south Key Lento (PowerPyx mission page, https://www.powerpyx.com/gta-6-tourist-trap-take-up-mattias-offer-walkthrough/). GTABase adds that Kat and Mattia call Lucia first. gta.wiki's infobox (https://gta.wiki/wiki/Tourist_Trap) and KeenGamer's Chapter 1 guide (https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/) agree on Recalibration. No source says whether Pipework, Gear Up, Lab Fees, Just a Scratch or Unwanted Attention must be done first (hub Open Questions). Checked 2026-12-05.
