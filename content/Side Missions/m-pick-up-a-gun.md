---
created: "2026-12-04T18:00"
type: gta-mission
id: m-pick-up-a-gun
name: "Pick Up a Gun"
chapter: ch02
order: 65
missable: false
kind: side
requires: [m-girls-trip]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "Marked after Girls' Trip: get a gun from the Port Gellhorn gun store"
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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/pick-up-a-gun"
  - "https://www.powerpyx.com/?p=367985"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-pick-up-a-gun-mission/"
  - "https://www.ofzenandcomputing.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pick Up a Gun

## Summary

Lucia heads to the Port Gellhorn gun store to buy a weapon or take one out of her locker.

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

- Also called: buy a gun, the Ammu-Nation errand.

## Research

- Added 2026-12-04 (Backlog item 2). It was ruled out in the ledger as a story step, but GTABase calls it a standalone optional mission that counts toward the 100 optional tasks, so it gets a note like every named side mission. Nothing in it can be lost.
- GTABase: marked after Girls' Trip, Lucia. Buy a gun or use the weapon locker. Ultimate Edition owners can swap some guns for a gold variant there. PowerPyx lists it straight after Girls' Trip.
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. PowerPyx's walkthrough (https://www.powerpyx.com/gta-6-pick-up-a-gun-walkthrough/) is silent too.
- 2026-12-07 (fail-state check): still no clear close. Of Zen and Computing's Chapter 2 missables table puts Pick Up a Gun in an "optional motel tasks" row that locks when Checking Out starts, marked as player reports; but the loss that row names is outfits and the motel bill, not the gun job, so it's a weak claim. games.gg's mission page calls it optional and gives no deadline. PowerPyx's 100% guide says nothing needed for 100% is missable and everything can be done after the story in free roam; GTABase counts this job toward the optional tasks. No source describes a fail state: it ends as soon as you hold a gun. Left `missable: false`. To be safe, do it before Checking Out.
- Unlock: Girls' Trip (GTABase). Checked 2026-12-04.
