---
created: "2026-12-04T18:00"
type: gta-mission
id: m-collect-moses-gift
name: "Collect Moses' Gift"
chapter: ch02
order: 116
missable: false
kind: side
requires: [m-steal-vehicles-for-moses]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "Moses texts a couple of in-game days after the sixth car"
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
  - "https://www.gtabase.com/gta-6/strangers/collect-moses-gift"
  - "https://www.gtabase.com/gta-6/strangers/steal-vehicles-for-moses"
  - "https://www.powerpyx.com/gta-6-collect-moses-gift-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Collect Moses' Gift

## Summary

Moses texts that he's left a thank-you in the small garage beside his shop.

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

- The reward is `ms-moses-sultan` (vault only), Moses' Sultan.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after all six deliveries Moses texts about a gift at his Port Gellhorn shop, a couple of in-game days later (per the Steal Vehicles for Moses page). Either protagonist. Reward: Moses' Sultan, which you can register or sell. A reader comment says the last car needs the Delights robbery done first; not confirmed.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. A GTABase commenter says a story mission is needed before it triggers; no loss stated.
- 2026-12-07: PowerPyx's walkthrough agrees: after every Steal Vehicles for Moses delivery Moses texts that you can visit his Port Gellhorn shop, either protagonist, open the smaller garage beside it, and the reward is Moses' Sultan, which you can sell or register. It gives no delay and mentions no story mission needed. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Steal Vehicles for Moses, then Moses' text (GTABase; PowerPyx agrees). Checked 2026-12-07.
