---
created: "2026-12-04T12:00"
type: gta-mission
id: m-find-the-lost-drugs
name: "Find the Lost Drugs"
chapter: ch01
order: 165
kind: side
requires: [m-down-to-earth]
protagonist: jason
point_of_no_return: false
replayable: unknown
trigger: phone-call
trigger_hint: "A call after Down to Earth about drugs lost in the swamp; four search zones appear"
starts_from:
missable: true
opens_mission: m-down-to-earth
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission: m-swamped
closes_when: complete
closes_chapter: ch01
closes_note: "Sources disagree. One guide says the payout is gone once Swamped is done; others say the drops last until Tourist Trap. Sell before Clear Skies for Donnie's better price"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/find-the-lost-drugs"
  - "https://beebom.com/gta-6-chapter-1-missable-items-activities/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://gamesfuze.com/locations/gta-6-find-the-lost-drugs-all-package-locations/"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# Find the Lost Drugs

## Summary

Track down four lost drug packages around Mariana County and sell them on.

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

- The item record for this job is `ms-find-the-lost-drugs` (it carries the warning on the site).

## Research

- Added 2026-12-04, per the owner: every named side mission gets a mission note, including jobs first recorded only as `ms-`. The window, sources and verification are carried over from `ms-find-the-lost-drugs`. See that note for the evidence.
- Summary (2026-12-04): one spoiler-light sentence describing the setup, taken from `ms-find-the-lost-drugs`.
- 2026-12-04 (Backlog items 8 and 9): Donnie's Lost Drugs is a separate mission (`m-donnies-lost-drugs`, the dive off Key Lento after Swamped), so PowerPyx's placement of it after Don Gone doesn't apply here. PowerPyx's list puts Find the Lost Drugs after Save for the Future, so order moved from 145 to 165.
- 2026-12-05: close moved to the end of Swamped with `ms-find-the-lost-drugs` (earliest claimed close, as a placeholder).
- Unlock: Down to Earth: a phone call afterwards (GTABase; Beebom and KS Gaming Media agree on Down to Earth). Checked 2026-12-04.
- 2026-12-15 (deep dive): No new closing evidence. GamesFuze's package guide (https://gamesfuze.com/locations/gta-6-find-the-lost-drugs-all-package-locations/) confirms the Down to Earth phone-call unlock but ConquestCapped says Buck Me; the unlock stays as is. See `ms-find-the-lost-drugs` for the deadline dispute.
