---
created: "2026-12-04T18:00"
type: gta-mission
id: m-join-a-street-race
name: "Join a Street Race"
chapter: ch03
order: 54
missable: false
kind: side
requires: [m-dealers-choice]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Manuel adds Jason to a racing group chat a few minutes after Dealer's Choice"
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
  - "https://www.gtabase.com/gta-6/strangers/join-a-street-race"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-join-a-street-race-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Join a Street Race

## Summary

Manuel adds Jason to a street-racing group chat, and the first race is in Salton.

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

- Also called: Yago's first race, Manuel's race.
- It leads to Bumper to Bumper and the timed Race Against Yago (`ms-race-against-yago`), so leaving it late shortens the time to reach the timed race before the Cartel Heist.

## Research

- Added 2026-12-04 (Backlog item 2). It was only context in `ms-race-against-yago` before.
- GTABase: Dealer's Choice, then a text from Manuel a few minutes later. Pick one of three cars ($600–$900) and race; up to $3,000. Counts toward Strangers & Freaks. Nothing said about missing it. Jason is the one added to the chat, so `protagonist: jason`.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: a few minutes after Dealer's Choice Manuel texts and adds you to a group chat, Jason, first race in Salton, rent one of three cars ($600 to $900), $3,000 for first place. No item or trophy; nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Dealer's Choice, then Manuel's text (GTABase; FinalBoss agrees, per `ms-race-against-yago`; PowerPyx agrees). Checked 2026-12-07.
