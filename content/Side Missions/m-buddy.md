---
created: "2026-12-02T19:00"
type: gta-mission
id: m-buddy
name: "Buddy?"
chapter: ch02
order: 220
missable: false
kind: side
requires: [m-collect-chemicals-for-kyle]
protagonist: any
point_of_no_return: false
replayable: no
trigger: text
trigger_hint: "Kyle texts after the chemicals run; it can take until mid Chapter 3"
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
  - "https://www.powerpyx.com/?p=369792"
  - "https://finalboss.io/gta-6-kyle-questline"
  - "https://holdtoreset.com/gta-6-check-on-kyle-guide/"
  - "https://meowdb.com/gta6/choices"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.gtabase.com/gta-6/strangers/buddy"
  - "https://www.pushsquare.com/guides/gta-6-check-on-kyle-kyle-buddy-walkthrough"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Buddy?

## Summary

The last of Kyle's jobs: the authorities have his barn surrounded, and how it ends is up to you.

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

- It completes Kyle's strand for the Strangers & Freaks trophy either way. (Moved from the summary on 2026-12-02.)

The text that starts it can take several in-game weeks to arrive, so it often shows up in Chapter 3.

## Research

- Also called Check on Kyle.
- Chapter conflict: PowerPyx files it under Chapter 2 (start location McKittrick Farm, Kelly County) but says the author got it halfway through Chapter 3, and that it can trigger in Chapter 2 if you keep playing there. FinalBoss lists it as Chapter 3. Filed in ch02 so it follows its prerequisite. Its availability isn't tied to a story mission.
- Either protagonist can start it (PowerPyx). Contains d-kyle-buddy-ending.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- Fail state (2026-12-04): no loss found. Its GTABase page names no fail state, deadline or rule about harming the giver; GTABase's Strangers index (https://www.gtabase.com/gta-6/strangers-missions/) says a started strand stays open after the story, and PowerPyx's strand list (https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/) gives it no missable note. No source says what failing it does. The $5,000 is lost if Kyle beats the police first (PowerPyx, https://www.powerpyx.com/gta-6-buddy-check-on-kyle-walkthrough/; see `d-kyle-buddy-ending`). One GTABase commenter says dying while carrying Kyle's body cost them the mission and the reward; unconfirmed. GTABase says it can still trigger after the story.
- 2026-12-05: settled as a Chapter 2 job whose text often arrives in Chapter 3. GTABase and Push Square list it in Chapter 2; KeenGamer and games.gg see the text in Chapter 3. Stays in Ch02.
- Unlock: Collect Chemicals for Kyle, then Kyle's text, which can take until mid Chapter 3 (GTABase). Checked 2026-12-03.
