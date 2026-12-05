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
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/hometown-heroes"
  - "https://www.powerpyx.com/?p=367985"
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
- Unlock: The Impaler, then Billy's text (GTABase). Checked 2026-12-04.
