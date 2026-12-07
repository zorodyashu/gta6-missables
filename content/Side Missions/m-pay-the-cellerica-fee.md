---
created: "2026-12-04T18:00"
type: gta-mission
id: m-pay-the-cellerica-fee
name: "Pay the Cellerica Fee"
chapter: ch03
order: 192
missable: false
kind: side
requires: [m-climbing-the-cellerichain]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "Andy calls Lucia some time after Climbing the Cellerichain"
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
  - "https://www.gtabase.com/gta-6/strangers/pay-the-cellerica-fee"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-pay-the-cellerica-fee-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Pay the Cellerica Fee

## Summary

Andy asks Lucia to send the joining fee for his group through the BuckMe app.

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

- The fee comes back in Puff Puff Pass.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: Andy calls Lucia some time after Climbing the Cellerichain; it then shows in the Story list with no location. Pay $5,000 through BuckMe. No reward.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. It's a single payment with no fail condition (GTABase).
- 2026-12-07: PowerPyx's walkthrough agrees: a while after Climbing the Cellerichain Andy calls Lucia, the job shows under Story on the map with no location, pay $5,000 through BuckMe, no reward. Lucia only. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Climbing the Cellerichain, then Andy's call (GTABase; PowerPyx agrees). Checked 2026-12-07.
