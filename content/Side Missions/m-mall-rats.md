---
created: "2026-12-02T19:00"
type: gta-mission
id: m-mall-rats
name: "Mall Rats"
chapter: ch03
order: 175
missable: false
kind: side
requires: [m-twist-wrist-smash-grab]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Billy calls during Chapter 3"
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
  - "https://www.gtabase.com/gta-6/strangers/mall-rats"
  - "https://finalboss.io/gta-6-chapter-3-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://bloxodes.com/articles/gta-6-missable-trophies-and-missions"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Mall Rats

## Summary

Billy's first real job: a jewelry store robbery inside a mall.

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

- It pays $12,000, and it can only be started while playing solo. (Moved from the summary on 2026-12-02.)

Billy's text comes after his earlier job (ms-twist-wrist-smash-grab, Chapter 2) and can take a long time to arrive. The meet is behind the Malibu in Ocean Beach.

## Research

- GTABase: a Chapter 3 Strangers & Freaks mission given by Billy, solo only, $12,000 reward. It unlocks after Twist Wrist, Smash, Grab and often doesn't arrive until around Credit Check or the Zorrusso job. A commenter says they did it in Chapter 2. Not confirmed.
- KS Gaming Media's checklist: Billy's $12,000 job, from his text after Twist Wrist, Smash, Grab, behind the Malibu in Ocean Beach, solo.
- FinalBoss: Billy's job, solo. Take the case jewelry and loot the back safe. Let Billy get the code if you'd rather not use explosives.
- PowerPyx lists it as Billy Quest 3, solo only, in its Chapter 3 block.
- The unlock is the Chapter 2 side job Twist Wrist, Smash, Grab, which has had its own mission note (m-twist-wrist-smash-grab) since 2026-12-04. `order: 175` follows GTABase's "around Credit Check" timing.
- Not recorded as missable. Bloxodes says Billy's questline can still be done after the story, and no source gives a deadline.
- This record exists because the mission contains a decision: d-mall-rats-back-safe.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. Solo only (GTABase, PowerPyx https://www.powerpyx.com/gta-6-mall-rats-walkthrough/), with no stated loss for trying with your partner. Reached only through Twist Wrist, Smash, Grab; whether Billy's strand closes at Checking Out is disputed (`ms-thrillbillies`).
- Unlock: Billy's earlier jobs (Twist Wrist, Smash, Grab), then his call during Chapter 3 (GTABase). Checked 2026-12-04. `requires` was `[]` until Twist Wrist, Smash, Grab got a mission note (2026-12-04).
