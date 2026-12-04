---
created: "2026-12-02T18:00"
type: gta-mission
id: m-the-end-of-the-road
name: "The End of the Road"
chapter: ch05
order: 90
kind: story
requires: [m-protective-custody]
protagonist: any
point_of_no_return: false
replayable: yes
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
spoiler: standard
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
  - "https://www.gtabase.com/gta-6/missions/protective-custody"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# The End of the Road

## Summary

The final story mission: one last push for the hard drive.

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
- Red Bull hides this name as the finale spoiler, so it's set to standard. KS Gaming Media says the finale offers a Postpone option and free roam returns after the credits. PowerPyx lists an Endings entry after it, which has no record.
- Chapter 5 pass (2026-12-02): Decisions recorded are `d-finale-tower-choice` (break-up route only), `d-finale-roadblock-choice` (Swim for It or No Surrender), and `d-finale-exit-prompt` (GTABase only). The ending also depends on the relationship level, both Criminal Profiles, and Family Savings ($500K and $2M thresholds).
- Trophy: You Gotta Know When to Get Off (hidden, gold) is awarded for finishing on any ending, per GTABase and the PowerPyx walkthrough. No trophy is ending-specific. The 100% checklist unlocks after the credits.
- Replay: after the credits you are returned to just before the finale (GTABase, Beebom, PowerPyx), which contradicts `replayable: no`. Left unchanged per the brief. Consider `replayable: yes`. GTABase says bridge endings have a short post-credits scene with Cal.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Protective Custody: the two play back to back (GTABase). Checked 2026-12-03.
