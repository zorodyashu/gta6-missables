---
created: "2026-12-04T18:00"
type: gta-mission
id: m-hometown-heroes
name: "Hometown Heroes"
chapter: ch03
order: 187
missable: false
kind: side
requires: [m-the-impaler]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Billy texts a few in-game days after The Impaler; marked at the Thrillbilly Mud Club"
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
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/hometown-heroes"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-hometown-heroes-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Hometown Heroes

## Summary

Billy's crew plans to hit the safe at a raceway, with both protagonists along.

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

- Also called: Billy's final job.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: a few in-game days after The Impaler, Billy texts. Both protagonists take part. You keep $10,000; The Lone Rider trophy. Ends Billy's strand.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. PowerPyx (https://www.powerpyx.com/gta-6-hometown-heroes-walkthrough/) is silent too. Reached only through Twist Wrist, Smash, Grab, and whether Billy's strand closes at Checking Out is disputed (`ms-thrillbillies`).
- 2026-12-07: PowerPyx's walkthrough agrees: a few in-game days after The Impaler Billy texts, starts at the Thrillbilly Mud Club, needs both protagonists (the partner is called in if you go alone), $10,000 and the bronze trophy The Lone Rider for finishing Billy's strand. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: The Impaler, then Billy's text (GTABase; PowerPyx agrees). Checked 2026-12-07.
