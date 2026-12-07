---
created: "2026-12-04T18:00"
type: gta-mission
id: m-bring-out-the-chimp
name: "Bring Out the Chimp"
chapter: ch03
order: 166
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Talk to the Dodos Rising protesters by the freeway south of the airport; Noah texts later"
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
  - "https://www.gtabase.com/gta-6/strangers/bring-out-the-chimp"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-bring-out-the-chimp-help-save-the-chimps-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Bring Out the Chimp

## Summary

Noah, a Dodos Rising protester, wants to sneak into an animal lab and photograph what's inside.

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

- Also called: the chimp mission, the monkey lab. GameSpot calls the start "Check out the protest".

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: no mission needed. Talk to the protesters by the freeway in south VCIA, then Noah texts. No reward stated. Can be done before or after Sisters of the Sea; both lead to Twin Flames.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: give your details to the protesters on the road south of VCIA, Noah gets in touch within a day, either protagonist, sneak into the chimp sanctuary and take photos, no reward. PowerPyx lists it first in the Dodos Rising strand. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: no mission. The freeway protest, then Noah's text (GTABase; PowerPyx agrees, contact within a day). Checked 2026-12-07.
