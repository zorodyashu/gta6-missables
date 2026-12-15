---
created: "2026-12-02T19:00"
type: gta-mission
id: m-bad-driver
name: "Bad Driver!"
chapter: ch04
order: 65
missable: true
kind: side
requires: [m-party-hard]
protagonist: any
point_of_no_return: false
replayable: no
trigger: phone-call
trigger_hint: "Andrea gets in touch: Felipe has been seen in Millport"
starts_from:
opens_mission: m-party-hard
opens_when: complete
opens_chapter: ch04
opens_note: "Andrea gets in touch after the mission and points you to a bar in Millport"
closes_mission: m-power-play
closes_when: start
closes_chapter: ch04
closes_note:
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/bad-driver"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.gtabase.com/gta-6/missions/bad-driver"
  - "https://thedroidguy.com/gta-6-bad-driver-mission-1294329"
  - "https://www.magicgameworld.com/?p=151502"
  - "https://insider-gaming.com/should-you-kill-or-spare-felipe-in-gta-6-bad-driver-side-mission-explained/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Bad Driver!

## Summary

Andrea asks you to track down Felipe, a former crew member, at a bar in Millport and deal with him.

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

- Optional. It's gone for good once Power Play starts. (Moved from the summary on 2026-12-02.)

Either protagonist can take it. It isn't needed for 100% completion, but both of its possible rewards are lost if you skip it.

## Research

- PowerPyx, GTABase, VICE, FinalBoss, and KS Gaming Media all say it opens after Party Hard and is lost once Power Play starts. PowerPyx and GTABase put the start in Millport.
- Order 65 places it right after Party Hard. It sits off the story chain, so no story mission requires it.
- The decision inside it is d-felipes-fate.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Lead-in (2026-12-04, Backlog item 9): The Droid Guy says Andrea calls you after Party Hard. GTABase only says she "tells you", PowerPyx that she will "contact you", and MagicGameWorld that her message opens the mission. One source names a call and none contradicts it, so `trigger: phone-call` stays. A second source naming the call would settle it.
- 2026-12-11: ConquestCapped (https://conquestcapped.com/guides/gta-6/missables/) and games.gg's Chapter 4 list (https://games.gg/grand-theft-auto-vi/guides/chapter-4-missables-and-items-gta-6/) say it's only offered when the Cartel Heist getaway went wrong. `requires` unchanged: the condition is an outcome, not a mission. See `ms-bad-driver`.
- Unlock: Party Hard: Andrea asks about Felipe (GTABase). Checked 2026-12-03.
- 2026-12-15 (deep dive): Insider Gaming, games.gg and Beatcop agree it is only offered after a poor Cartel Heist getaway; PowerPyx omits the condition. Call or text still not stated. See `ms-bad-driver`.
