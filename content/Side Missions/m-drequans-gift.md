---
created: "2026-12-02T19:00"
type: gta-mission
id: m-drequans-gift
name: "Dre'Quan's Gift"
chapter: ch04
order: 75
missable: false
kind: side
requires: [m-photo-shoot]
protagonist: any
point_of_no_return: false
replayable: no
trigger: text
trigger_hint: "A few in-game days after the photo shoot, Dre'Quan messages you and marks a spot in La Perle"
starts_from:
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
reviewed: 2026-12-07
sources:
  - "https://www.powerpyx.com/gta-6-drequans-gift-walkthrough/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.magicgameworld.com/gta-6-drequans-gift-bike-location/"
  - "https://allthings.how/?p=381899"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Dre'Quan's Gift

## Summary

A few in-game days after the promo shoot, Dre'Quan tells you where he's left a race bike for you.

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

- Single source (PowerPyx): it opens a few in-game days after Photo/Shoot. The bike is KD's SFB 1000, left in the alley behind the Pay'n'Spray, and you can keep it or sell it.
- No source says whether it can be missed, so no window is set.
- The decision inside it is d-keep-or-sell-the-bike.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Lead-in (2026-12-04, Backlog item 9): MagicGameWorld says Dre'Quan's "message" points to the gift and adds the map marker, a few in-game days after Photo/Shoot. PowerPyx says he reaches out and marks it on the map. Neither says text or call outright, so `trigger: text` (a message) is the best fit, not confirmed.
- Fail state (2026-12-04): sources silent. PowerPyx's walkthrough names no fail state or closing point, and neither GTABase nor VGC has a page. No source says what failing it does.
- 2026-12-07: AllThings.How says Dre'Quan texts Jason after Photo/Shoot, and the map card says he left a gift in La Perle; the bike sits in the fenced back yard of the La Perle body shop (the Pay 'n' Spray). That's the first site to say text outright, and MagicGameWorld's "message" fits, so `trigger: text` is now backed. PowerPyx, MagicGameWorld and AllThings.How agree on the unlock and the bike's spot, so `verified: true`. AllThings.How doesn't say whether it can be missed.
- Unlock: a few in-game days after Photo/Shoot, Dre'Quan gets in touch and marks it on the map (PowerPyx mission page, https://www.powerpyx.com/gta-6-drequans-gift-walkthrough/); AllThings.How agrees it follows Photo/Shoot, by text. Neither GTABase nor VGC has a page for it. Checked 2026-12-07.
