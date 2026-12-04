---
created: "{{date:YYYY-MM-DD}}T{{time:HH:mm}}"
type: gta-mission
id: m-
name:
chapter: chNN
order:
kind: story
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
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
verified: false
reviewed:
sources: []
tags: [gta6, gta6/mission, gta6/story-mission]
---

# <Mission Name>

## Summary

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

- Unlock: <what unlocks it, per the source; "not stated … Unconfirmed" if no source says> (<source>). Checked YYYY-MM-DD. `requires` comes from this line, never from list order.
