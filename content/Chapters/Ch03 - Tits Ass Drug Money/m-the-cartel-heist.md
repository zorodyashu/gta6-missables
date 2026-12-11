---
created: "2026-12-02T18:00"
type: gta-mission
id: m-the-cartel-heist
name: "The Cartel Heist"
chapter: ch03
order: 300
kind: story
requires: [m-bricked-up]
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
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/3/"
  - "https://www.gtabase.com/gta-6/missions/the-cartel-heist"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# The Cartel Heist

## Summary

Raul's crew hits Sinfrontera National Bank.

## Point of No Return

FinalBoss names this as Chapter 3's point of no return. It ends the chapter, and the story moves to a new base in Ocean Beach. Finish open Chapter 3 jobs and make a separate save before starting it.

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
- GTABase doesn't mark a Chapter 3 point of no return. Only FinalBoss supports the PNR flag. KS Gaming Media's Chapter 3 hub recommends a backup save before the planning-room meeting, which might mean Hidden Charges or the heist start.
- 2026-12-02 missables pass: No heist approach or crew choice was found in any source (GTABase, PowerPyx, FinalBoss, KS Gaming Media). Payout per GTABase: $150,000 for a perfect run, $100,000 otherwise. Other sources (unopened search snippets) say $120,000. The perfect run depends on prep (ms-company-property-all-crates, ms-hidden-charges-all-three-towers) and on d-lex-takedown-timing. See ms-perfect-heist-bonus. FinalBoss lists the Break the Bank trophy for completing it. Bloxodes says story trophies can't be missed.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-11: Title update (Dec 8): fixes the explosive bags going missing from the van after you die mid-mission, which mattered for blowing all three towers (NiaDB patch notes, https://meowdb.com/gta6/patch-notes; Playday, https://playday.one/2026/12/08/new-gta-6-title-update-fixes-multiple-mission-progression-bugs/).
- Unlock: Hidden Charges and every other Chapter 3 main mission (GTABase). Bricked Up carries that list. GamesFuze agrees (https://gamesfuze.com/gta-6-wiki/missions/the-cartel-heist/). Checked 2026-12-05.
