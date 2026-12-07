---
created: "2026-12-02T18:00"
type: gta-mission
id: m-pool-day
name: "Pool Day"
chapter: ch04
order: 25
missable: false
kind: story
requires: [m-another-life]
protagonist: jason
point_of_no_return: false
replayable: no
trigger: story
trigger_hint: "Starts right after Another Life"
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
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.gtabase.com/gta-6/missions/pool-day"
  - "https://gta.wiki/wiki/Pool_Day"
  - "https://www.powerpyx.com/?p=369822"
  - "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-pool-day-walkthrough/"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Pool Day

## Summary

A lazy day at the hotel pool.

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

A story mission that can't be declined (promoted from `kind: other` on 2026-12-07). Company Cars and Lawyer Up require it.

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- PowerPyx, Tech Nerdiness, Beebom, and FinalBoss list it in the main chain. GTABase calls it optional. It's kept off the main story chain (Company Cars doesn't require it) until that's settled. Protagonist per FinalBoss. GTABase also lists an optional Attend Eddie Acosta's Party here.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): conflict. GTABase now calls it a missable, time-sensitive optional mission that can only be played at this point, but it also starts right after Another Life and Company Cars and Lawyer Up need it (Unlock line), so in practice it can't be skipped. One GTABase commenter says after a save and quit the pool option never came; unconfirmed. No warning added; listed in the report.
- 2026-12-05: gta.wiki lists it as a story mission that unlocks Company Cars and Lawyer Up. No source says it can be declined. One unmoderated comment on GTABase says the pool never came up after a save and reload.
- 2026-12-07: PowerPyx's own walkthrough and games.gg agree: it starts on its own after Another Life, back as Jason at the Y Hotel; fetch Lucia a Tequila Sunrise, people-watch, walk to the beach; Eddie's party invite comes up on the way; no reward. Neither lets you turn it down: refusing just leaves Lucia waiting on the balcony until you agree (both say so). games.gg calls it a mandatory story mission and says Valentina's call at the end marks Company Cars and Lawyer Up; PowerPyx says the next two missions are marked. Against GTABase's "optional, time-sensitive" label, that's four guides plus gta.wiki, so it's promoted to `kind: story` (tag changed, note moved to the Chapter 4 folder), as the Notes planned once the gate was confirmed. Company Cars and Lawyer Up already require it. The GTABase comment about the pool never coming after a reload is still unconfirmed. `verified: true`.
- Unlock: Another Life: starts right after (GTABase, PowerPyx, games.gg). It in turn unlocks Company Cars and Lawyer Up (GTABase, VGC, games.gg). Checked 2026-12-07.
