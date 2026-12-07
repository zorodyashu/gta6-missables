---
created: "2026-12-04T18:00"
type: gta-mission
id: m-petes-deliveries-avery-allen-co
name: "Pete's Deliveries: Avery Allen & Co."
chapter: ch04
order: 34
missable: false
kind: side
requires: [m-the-last-mile-backseat-pilot]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Pete calls after Backseat Pilot; marked at the same time as the Southpoint run"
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
  - "https://www.gtabase.com/gta-6/strangers/petes-deliveries-avery-allen-co"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-petes-deliveries-southpoint-airfield-avery-allen-co-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pete's Deliveries: Avery Allen & Co.

## Summary

A seaplane run from the Kelly County airstrip, with seven packages to deliver before 14:00.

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

- Either this or the Southpoint Airfield run can come first.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Backseat Pilot, Pete gets in touch (method not stated). $20,000 only if all seven packages land by 14:00. GTABase calls it Pete's fourth mission but also says either run can come first.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Missing the 14:00 limit only costs the full $20,000; no stated loss of the mission.
- 2026-12-07: PowerPyx's walkthrough agrees: after Backseat Pilot, Pete phones and both delivery runs are marked together, either order, Jason only, seaplane from the Kelly County airstrip, seven packages before 14:00, $20,000 only if all arrive in time. It says Pete calls, so `trigger` is now `phone-call` (was blank). Nothing on missing it or on what being late does beyond the pay. Verified on GTABase + PowerPyx.
- Unlock: The Last Mile: Backseat Pilot, then Pete's call (GTABase; PowerPyx agrees and says it's a call). Checked 2026-12-07.
