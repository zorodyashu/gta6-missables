---
created: "2026-12-02T19:00"
type: gta-mission
id: m-attend-eddie-acostas-party
name: "Attend Eddie Acosta's Party"
chapter: ch04
order: 27
missable: true
kind: side
requires: [m-pool-day]
protagonist: any
point_of_no_return: false
replayable: no
trigger: invitation
trigger_hint: "Eddie texts an invitation a few days after Pool Day"
starts_from:
opens_mission:
opens_when:
opens_chapter:
opens_note:
closes_mission: m-sunset
closes_when: start
closes_chapter: ch04
closes_note: "Time-sensitive per GTABase, close not named. Sunset is the latest point; it may go sooner"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.powerpyx.com/?p=369830"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.powerpyx.com/gta-6-pool-day-walkthrough/"
  - "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"
  - "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/"
  - "https://www.gtabase.com/gta-6/missions/attend-eddie-acostas-party"
  - "https://www.powerpyx.com/gta-6-attend-eddie-acostas-party-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Attend Eddie Acosta's Party

## Summary

A man you meet at the hotel invites you to his party in Heathcliff Heights.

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

- Optional. Go alone, as either protagonist. (Moved from the summary on 2026-12-02.)

It's a one-off and doesn't count toward the Strangers & Freaks trophy.

## Research

- PowerPyx: the invite comes during Pool Day, and the text follows a few days later. You must go solo. After it ends, "you will never hear of Eddie again."
- No source gives a deadline, so no window is set. GTABase's page timed out when fetched.
- The decision inside it is d-eddies-pitch.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-02 fail-state check: Game Rant calls the party missable but gives no trigger. Outputlag says it isn't. Recorded here; no window set.
- 2026-12-03 Strangers & Freaks sweep: GameSpot lists Eddie Acosta among its missable Strangers questlines: met at the Y Hotel pool bar in Chapter 4, and the party only happens if you agree to go. It gives no closing point. Sides with Game Rant against Outputlag.
- Fail state (2026-12-04): can be lost. GTABase's page (now loading) calls it time-sensitive, playable only at one point in the story, without naming the close. PowerPyx's walkthrough (https://www.powerpyx.com/gta-6-attend-eddie-acostas-party-walkthrough/) is silent. Warning added: `ms-attend-eddie-acostas-party`, closing at Sunset as the latest point.
- 2026-12-07: PowerPyx's mission page agrees on the unlock: it starts during Pool Day, then Eddie texts a few days later; solo, either protagonist. It also gives the optional $50,000 payment and no reward.
- Unlock: Pool Day: Eddie texts an invitation a few days later (GTABase, PowerPyx). Checked 2026-12-07.
