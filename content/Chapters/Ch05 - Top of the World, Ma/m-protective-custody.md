---
created: "2026-12-02T18:00"
type: gta-mission
id: m-protective-custody
name: "Protective Custody"
chapter: ch05
order: 80
kind: story
requires: [m-unfinished-business]
protagonist: any
point_of_no_return: false
replayable: yes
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
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.redbull.com/au-en/gta-6-complete-mission-list"
  - "https://www.gtabase.com/gta-6/missions/protective-custody"
  - "https://gta.wiki/wiki/Protective_Custody"
  - "https://www.powerpyx.com/?p=370021"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Protective Custody

## Summary

Jason and Lucia go to meet Abe about their deal.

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
- GTABase says the endings depend on choices in Protective Custody and The End of the Road.
- Chapter 5 pass (2026-12-02): Decisions recorded are `d-finale-confirmation` (Proceed/Postpone, before entering Abe's office) and `d-finale-standoff` (Shoot or Take Deal). PowerPyx labels this mission the CHAPTER 5 POINT OF NO RETURN, while GTABase attaches it to Unfinished Business. Once started, this mission and The End of the Road play back to back.
- Replay: GTABase, Beebom, and PowerPyx all say that after the credits the game returns you to just before this mission, so the finale (this mission plus The End of the Road) can be replayed for other endings. That contradicts `replayable: no` for these two missions. It was left unchanged per the agent brief. Consider `replayable: yes`.
- GTABase: the opening conversation can end in a break-up if the relationship is bad, which sends the finale to the tower endings. This is driven by the relationship level, not a button choice.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Unlock check (2026-12-05): gta.wiki's infobox (https://gta.wiki/wiki/Protective_Custody) gives Honest Abe, not Unfinished Business. Unfinished Business starts right after Honest Abe, so `requires` stays as GTABase states it.
- 2026-12-05: no conflict. The order is Honest Abe, Unfinished Business, Protective Custody; gta.wiki names Honest Abe, the step before (GTABase, gta.wiki).
- 2026-12-07: PowerPyx's mission page (https://www.powerpyx.com/?p=370021) names Pay Abe's Fee as the requirement: return to Abe after sending $150,000. That payment is the only objective of Unfinished Business on both PowerPyx and GTABase (the separate fee record is retired), so the two sites agree and `requires` stays.
- 2026-12-20 (missables sweep): TechWiser's choices guide lists a last talk before the lawyer's office with stay-together and split options (staying keeps the bridge ending possible; splitting leaves the tower or swamp endings), and Beatcop lists a Break Up entry in this mission; gta6heists also mentions a talk that can end in a break-up. GTABase (above) says the break-up comes from the relationship level, not a button. No decision record until it's clear whether the player picks it; hub Open Questions.
- Unlock: Unfinished Business, once Abe's $150,000 fee is paid (GTABase; PowerPyx names the fee step). Pay Abe's Fee isn't a separate gate in the tracker. Checked 2026-12-07.
