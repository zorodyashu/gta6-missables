---
created: "2026-12-02T19:00"
type: gta-mission
id: m-gellhorns-missing-tourists
name: "Gellhorn's Missing Tourists"
chapter: ch02
order: 230
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: no
trigger: flyer
trigger_hint: "A Missing Persons poster, such as the one in the Starlet Motel office"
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
  - "https://holdtoreset.com/gta-6-gellhorns-missing-tourists-guide/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.gtabase.com/gta-6/strangers/gellhorns-missing-tourists"
  - "https://www.powerpyx.com/gta-6-gellhorns-missing-tourists-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Gellhorn's Missing Tourists

## Summary

Missing-person posters around Port Gellhorn start an investigation through a tip line.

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

- It's a Strangers & Freaks strand that counts toward the trophy. (Moved from the summary on 2026-12-02.)

The motel reception posters are the easiest start, but other starts exist, so moving out doesn't lock it.

## Research

- Hold to Reset: reading the posters adds the Kelly County Tip Line. The motel reception posters are reachable from the start of Chapter 2. Lucia can do about half alone. Finishing needs Jason back at full health, about halfway through the chapter. No cash reward, only Alvan's glasses. Follow-up is Missing Person.
- KS: read the posters in reception and search the warehouse near Moses's shop for three photos. Alternative start at the 24/7 south of Delights.
- PowerPyx lists Alvan's strand (Gellhorn's Missing Tourists, Missing Person) under Chapter 2 Strangers & Freaks and says it counts for the trophy.
- `requires: []` because the posters are available from the chapter start. Contains d-missing-tourists-warehouse.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. PowerPyx (https://www.powerpyx.com/gta-6-gellhorns-missing-tourists-walkthrough/): the start can be found in many places around Port Gellhorn, so it can't be driven past for good.
- 2026-12-07: PowerPyx's mission page agrees: inspect any Missing Persons poster (the Starlet Motel office, or others such as outside the 24/7 south of Delights); either protagonist; no reward of its own.
- Unlock: no mission. Inspect a Missing Persons poster, such as the one in the Starlet Motel office (GTABase, PowerPyx). Checked 2026-12-07.
