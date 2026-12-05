---
created: "2026-12-04T18:00"
type: gta-mission
id: m-donnies-lost-drugs
name: "Donnie's Lost Drugs"
chapter: ch01
order: 215
missable: false
kind: side
requires: [m-swamped]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: story
trigger_hint: "After Swamped, Brian offers a job; a search circle appears in the sea off Key Lento"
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
  - "https://www.gtabase.com/gta-6/missions/donnies-lost-drugs"
  - "https://powerpyx.com/gta-6-donnies-lost-drugs-walkthrough"
  - "https://www.ofzenandcomputing.com/gta-6-donnies-lost-drugs-side-mission/"
  - "https://www.powerpyx.com/?p=367985"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# Donnie's Lost Drugs

## Summary

Brian sends Jason to dive on a sunken boat off Key Lento for a bag of drugs Donnie lost.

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

- Also called: the underwater drugs, the sunken boat job.
- Not the same job as Find the Lost Drugs (`m-find-the-lost-drugs`), the land search across four zones. Both are Chapter 1 and both involve Donnie, which is why they were once merged.

## Research

- Added 2026-12-04 (Backlog item 9): a mission of its own, not another name for Find the Lost Drugs. GTABase gives the two separate pages with different tasks (a dive to one wreck off Key Lento, versus four land search zones), and Of Zen and Computing calls this "the underwater job" and Find the Lost Drugs the land run. The 2026-12-03 ledger merge was based on game-checklists using both names.
- GTABase: Chapter 1, Jason, giver Brian Heder. Take a boat, dive in the south-east part of the search circle, open the compartment on the wreck, and sell the bag at Brian's Lockup for $1,200. Prerequisite not stated there.
- PowerPyx: starts automatically right after Swamped, Jason, $1,200 at Brian's Lockup. Of Zen and Computing: Brian offers it after Swamped. Two sources agree, so `verified: true`.
- Can it be missed? No source says so. Of Zen and Computing advises clearing it before Chapter 2, and PowerPyx's fence guide says Brian's Lockup closes after Chapter 1, but nobody says the job itself goes. Left `missable: false`; open question in the Backlog.
- Order 215 follows PowerPyx's list, which puts it between Don Gone and Recalibration.
- Fail state (2026-12-04): sources silent. Its GTABase page names no fail state or closing point and doesn't say whether it stays open after the story. No source says what failing it does. PowerPyx's walkthrough (https://www.powerpyx.com/gta-6-donnies-lost-drugs-walkthrough) is silent too. Risk: the bag is sold at Brian's Lockup, which PowerPyx's fence guide says closes after Chapter 1, so the sale may not be possible later. game-checklists says a job it calls Clean Up After Donnie reportedly can't start after Chapter 1's point of no return (unverified, and it may not be this job). Listed in the report.
- Unlock: Swamped: Brian offers the job straight after (PowerPyx, Of Zen and Computing). Checked 2026-12-04.
