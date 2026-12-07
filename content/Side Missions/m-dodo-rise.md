---
created: "2026-12-04T18:00"
type: gta-mission
id: m-dodo-rise
name: "Dodo, Rise!"
chapter: ch03
order: 179
missable: false
kind: side
requires: [m-twin-flames]
protagonist: lucia
point_of_no_return: false
replayable: unknown
trigger: text
trigger_hint: "A text from an unknown number sets a marker in Emerald Springs"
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
  - "https://www.gtabase.com/gta-6/strangers/dodo-rise"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/gta-6-dodo-rise-meet-with-the-dodos-contact-walkthrough/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Dodo, Rise!

## Summary

An unknown number sends Lucia to Emerald Springs for the protest group's last and strangest plan.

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

- Also called: Dodo Rise, the dodo egg mission, Dodos Rising finale.

## Research

- Added 2026-12-04 (Backlog item 2): every named side mission gets a mission note, missable or not. Nothing in it can be lost unless said below, so it stays off the warnings.
- GTABase: after Twin Flames, a text from an unknown number. Lucia plays the main part and Jason joins later. $5,000 from Yvonne, sent some time after.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does.
- 2026-12-07: PowerPyx's walkthrough agrees: after Twin Flames a message sends Lucia to meet a contact in Emerald Springs park, Lucia starts it, $5,000. It credits the message to the Dodos leader rather than an unknown number, doesn't say who sends the pay, and doesn't mention Jason joining. Nothing on missing it. Verified on GTABase + PowerPyx.
- Unlock: Twin Flames, then the text (GTABase; PowerPyx agrees). Checked 2026-12-07.
