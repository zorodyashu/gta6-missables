---
created: "2026-12-02T18:00"
type: gta-mission
id: m-bricked-up
name: "Bricked Up"
chapter: ch03
order: 290
kind: story
requires: [m-hidden-charges, m-dubious-provenance, m-here-kitty-kitty, m-send-money-to-lorena, m-send-more-money-to-lorena, m-top-billing, m-yasmanis-jewelry-jobs, m-caught-slipping, m-clonin-keys-makin-gs, m-heist-planning, m-the-missing-link, m-safe-word, m-south-leonida-real-estate]
protagonist: any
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
  - "https://www.gtabase.com/gta-6/missions/bricked-up"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Bricked Up

## Summary

Boobie sends Jason and Lucia to pick up cocaine from the San4San gang in Rockridge.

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
- VGC and the lean lists put Bricked Up before Hidden Charges. FinalBoss says to finish Bricked Up before the heist.
- 2026-12-02 missables pass: GTABase says it unlocks after Hidden Charges and the other remaining Chapter 3 main missions, when Boobie contacts you at the Bayside apartment. That supports the current requires. In-mission missable: ms-bricked-up-red-bag. Decision: d-bricked-up-escape-route.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock: Hidden Charges and every other remaining Chapter 3 main mission, then Boobie gets in touch (GTABase). `requires` lists each Chapter 3 story mission that nothing else depends on. gta.wiki's infobox names only Hidden Charges (https://gta.wiki/wiki/Bricked_Up), and GamesFuze's Cartel Heist page repeats the every-main-mission condition; the full list rests on GTABase. Checked 2026-12-05. `requires` was [m-hidden-charges], which came from list order.
