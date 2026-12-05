---
created: "2026-12-02T19:00"
type: gta-mission
id: m-brother-to-brother
name: "Brother to Brother"
chapter: ch03
order: 255
missable: false
kind: side
requires: [m-race-against-yago]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Yago messages Jason after his races"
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
  - "https://www.gtabase.com/gta-6/strangers/brother-to-brother"
  - "https://finalboss.io/gta-6-yago-questline"
  - "https://www.powerpyx.com/?p=367985"
  - "https://gameriv.com/gta-6-how-to-unlock-yagos-secret-race/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Brother to Brother

## Summary

The last job in Yago's street-racing questline: Jason drives Yago to a deal in Little Cuba.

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

- The deal goes wrong and it ends in a chase. (Moved from the summary on 2026-12-02.)

Only reachable if you completed the timed race in ms-race-against-yago. It counts toward the Strangers & Freaks trophy. Afterward you can keep Yago's Elegy.

## Research

- GTABase: a Chapter 3 Strangers & Freaks mission for Jason. It needs Bumper to Bumper and Race Against Yago done, then a few in-game days' wait for Yago's message. It starts at the back door of El Rincon Notorio in Little Cuba. You keep Yago's Elegy.
- FinalBoss: same chain and the same Save or Leave Yago choice. Completing it counts toward Strangers & Freaks.
- PowerPyx's all-missions index lists it in the Chapter 3 Yago block.
- `requires: [m-dealers-choice]` because the chain starts after Dealer's Choice (FinalBoss), and the earlier Yago jobs have no mission records. The real gate is the missable ms-race-against-yago. `requires` can only list missions, so that's noted here instead.
- `order: 135` is a rough placement. The chain needs several waits of a few in-game days, so it usually finishes mid-chapter.
- No source says whether Brother to Brother itself expires at the chapter end.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Order (2026-12-04): was 135. Moved to 255 so it sorts after Race Against Yago (225); PowerPyx's list puts it after Mall Rats, before Cooties.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. It's only reached through Race Against Yago, which can expire (`ms-race-against-yago`); game-checklists says Yago's later missions lock if that race runs out.
- 2026-12-05: GTABase's Strangers page lists Race Against Yago as a requirement, and PowerPyx implies it. GameRiv reports (secondhand, from Reddit) that players who missed the race still got Brother to Brother. `requires` unchanged (Open Questions).
- Unlock: Bumper to Bumper and Race Against Yago, then Yago's message (GTABase). Checked 2026-12-04. `requires` was `[m-dealers-choice]` until Race Against Yago got a mission note (2026-12-04).
