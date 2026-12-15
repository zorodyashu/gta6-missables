---
created: "2026-12-04T12:00"
type: gta-mission
id: m-race-against-yago
name: "Race Against Yago"
chapter: ch03
order: 225
kind: side
requires: [m-bumper-to-bumper]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: invitation
trigger_hint: "Yago messages about a race; a marker with an hourglass shows on the map"
starts_from:
missable: true
opens_mission: m-bumper-to-bumper
opens_when: complete
opens_chapter: ch03
opens_note: "A few in-game days after Yago's second job (Bumper to Bumper). His street-racing chain starts after Dealer's Choice."
closes_mission: m-the-cartel-heist
closes_when: start
closes_chapter: ch03
closes_note: "Also expires on its own when the hourglass runs out"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/?p=369805"
  - "https://www.gtabase.com/gta-6/strangers/race-against-yago"
  - "https://finalboss.io/gta-6-yago-questline"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/3/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3/"
  - "https://bloxodes.com/articles/gta-6-missable-trophies-and-missions"
  - "https://www.gtabase.com/gta-6/strangers/brother-to-brother"
  - "https://gameriv.com/gta-6-how-to-unlock-yagos-secret-race/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Race Against Yago

## Summary

Yago invites Jason to a street race meetup in Salton.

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

- The item record for this job is `ms-race-against-yago` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-race-against-yago`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-race-against-yago`.
- Order (2026-12-04, Backlog item 8): was 134, a guess. PowerPyx's mission list puts it after Ride or Die, so 225.
- Unlock: A few in-game days after Bumper to Bumper (PowerPyx, GTABase, FinalBoss). Checked 2026-12-04. `requires` was `[m-dealers-choice]` until Join a Street Race and Bumper to Bumper got mission notes (2026-12-04).
- 2026-12-15 (deep dive): gameriv's player reports say Brother to Brother can still unlock after the race is missed; GTABase says it needs it. Time limit not stated anywhere. See `ms-race-against-yago`.
