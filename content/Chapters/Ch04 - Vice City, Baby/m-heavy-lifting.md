---
created: "2026-12-02T18:00"
type: gta-mission
id: m-heavy-lifting
name: "Heavy Lifting"
chapter: ch04
order: 50
kind: story
requires: [m-lawyer-up]
protagonist: any
point_of_no_return: false
replayable: no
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
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gtabase.com/gta-6/missions/heavy-lifting"
  - "https://www.powerpyx.com/gta-6-heavy-lifting-bring-raul-the-hard-drive-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Heavy Lifting

## Summary

Jason and Lucia bring Raul the hard drive and scout Ajax Gym for his next job.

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

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- Position conflict. PowerPyx and FinalBoss put it before Party Hard. GTABase, Dexerto, Red Bull, and Gfinity put it after. Tech Nerdiness and Beebom leave it out. GTABase shows both protagonists. FinalBoss says it's mostly Jason.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-07: PowerPyx's walkthrough agrees with GTABase on the unlock: Raul gets in touch about the hard drive shortly after Lawyer Up (call or text not stated). Either protagonist starts it and both play parts: collect the drive from a Crosstown storage locker, take it to Raul's houseboat, scout Kordell Grant's crew at Ajax Gym, then tail the bodybuilders to a hotel roof. No reward, nothing missable or timed mentioned. Its walkthrough links It's a Date! as the next one. Verified on GTABase + PowerPyx.
- Unlock: Lawyer Up, then Raul asks for the hard drive (GTABase; PowerPyx agrees). Checked 2026-12-07.
