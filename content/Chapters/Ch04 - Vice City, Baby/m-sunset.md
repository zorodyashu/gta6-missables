---
created: "2026-12-02T18:00"
type: gta-mission
id: m-sunset
name: "Sunset"
chapter: ch04
order: 260
kind: story
requires: [m-tie-up-loose-ends]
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
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/4/"
  - "https://www.gtabase.com/gta-6/missions/sunset"
  - "https://www.gtabase.com/gta-6/missions/tie-up-loose-ends"
  - "https://powerpyx.com/gta-6-sunset-stop-by-the-front-desk-walkthrough"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Sunset

## Summary

A message left at the Y Hotel front desk sends Jason and Lucia looking for answers.

## Point of No Return

Picking up the front desk message starts the run to the end of Chapter 4, and free roam pauses until Chapter 5. Finish suite extras and any time-limited pickups before collecting it.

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
- Marked CHAPTER 4 POINT OF NO RETURN on GTABase. KS Gaming Media's Chapter 4 hub says the front desk message starts the chapter transition and free roam pauses. FinalBoss says to leave the front desk note until other extras are done.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock check (2026-12-05): gta.wiki (https://gta.wiki/wiki/Sunset) gives VCIA Takedown as the unlock, with Santino calling about a note at the hotel desk, and doesn't name Tie Up Loose Ends (which itself opens right after VCIA Takedown). `requires` stays at Tie Up Loose Ends, which GTABase states; hub Open Questions.
- 2026-12-05: no conflict. Tie Up Loose Ends is the wait right after VCIA Takedown, and picking up the note at the front desk ends it and starts Sunset (GTABase). gta.wiki and PowerPyx give VCIA Takedown, the step before.
- 2026-12-07: PowerPyx's mission page (https://powerpyx.com/gta-6-sunset-stop-by-the-front-desk-walkthrough) agrees on the trigger: after VCIA Takedown time has to pass (calling Valentina back speeds it up), then a message at the Y Hotel front desk, not Santino's desk, starts it. That wait is Tie Up Loose Ends, so the two sites agree.
- Unlock: Tie Up Loose Ends: the note at the Y Hotel front desk starts it (GTABase, PowerPyx). Checked 2026-12-07.
