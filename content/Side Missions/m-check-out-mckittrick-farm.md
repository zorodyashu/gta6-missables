---
created: "2026-12-02T19:00"
type: gta-mission
id: m-check-out-mckittrick-farm
name: "Check Out McKittrick Farm"
chapter: ch02
order: 200
missable: false
kind: side
requires: []
protagonist: any
point_of_no_return: false
replayable: no
trigger: flyer
trigger_hint: "Kyle's flyer outside the Starlet Motel reception"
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
  - "https://finalboss.io/gta-6-kyle-questline"
  - "https://www.powerpyx.com/?p=367985"
  - "https://ksgamingmedia.com/gta6/guides/chapter-2/"
  - "https://gamingpromax.com/gta-6-chapter-2-paradise-lost-walkthrough/"
  - "https://www.gtabase.com/gta-6/strangers/check-out-mckittrick-farm"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Check Out McKittrick Farm

## Summary

A pilot-wanted flyer at the motel leads to a crop-dusting job for a farmer named Kyle.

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

- It's the first of Kyle's Strangers & Freaks jobs. (Moved from the summary on 2026-12-02.)

Pays $400 and adds Kyle to your contacts.

- Make a separate save first. Players report that if Kyle dies or his plane crashes here, his later jobs may not show up. One guide says stealing the plane from the farm afterwards usually brings his next text.

## Research

- Recorded only as the prerequisite for m-collect-chemicals-for-kyle, which holds a decision. It has no decision or missable of its own.
- FinalBoss: read the flyer outside Starlet Motel reception, fly the crop duster, spray the fields, land, $400. KS: the Pilot Wanted flyer is beside the motel office door. GamingProMax lists it as a Chapter 2 side mission.
- `requires: []` because no source ties the flyer to a story mission. It may need a few story missions first. Not stated anywhere.
- PowerPyx counts Kyle's strand toward the Strangers & Freaks trophy. The strand continues into Chapter 3 (FinalBoss), so it isn't treated as missable.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-02 audit: Ofzen & Computing and Rosenberry Rooms both report (as player reports, not confirmed) that Kyle dying or the plane crashing during this job can break Collect Chemicals for Kyle and Buddy?, which puts Strangers & Freaks at risk. Rosenberry's fix: go back to McKittrick Farm and steal the plane to trigger Kyle's next text. Kept as a warning in Notes, not a tracker item, because it's unconfirmed and has a reported fix.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. PowerPyx's walkthrough (https://www.powerpyx.com/gta-6-check-out-mckittrick-farm-walkthrough/) is silent too. The player reports that Kyle dying may break his strand (Notes) are still unconfirmed.
- Unlock: no mission. Read Kyle's flyer outside the Starlet Motel reception (GTABase). Checked 2026-12-03.
