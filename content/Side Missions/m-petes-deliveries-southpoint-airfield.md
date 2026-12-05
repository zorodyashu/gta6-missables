---
created: "2026-12-04T18:00"
type: gta-mission
id: m-petes-deliveries-southpoint-airfield
name: "Pete's Deliveries: Southpoint Airfield"
chapter: ch04
order: 33
missable: false
kind: side
requires: [m-the-last-mile-backseat-pilot]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger:
trigger_hint: "Pete gets in touch after Backseat Pilot; marked at the same time as the Avery Allen run"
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
  - "https://www.gtabase.com/gta-6/strangers/petes-deliveries-southpoint-airfield"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pete's Deliveries: Southpoint Airfield

## Summary

A supply run from a field in Mariana County, with seven packages to deliver before 20:00.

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

- Either this or the Avery Allen & Co. run can come first.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Backseat Pilot, Pete gets in touch (method not stated, so `trigger` is blank). $20,000 only if all seven packages land by 20:00. Timed, but missing the time only lowers the pay.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Missing the time limit only costs the full $20,000; no stated loss of the mission.
- Unlock: The Last Mile: Backseat Pilot, then Pete's contact (GTABase). Checked 2026-12-04.
