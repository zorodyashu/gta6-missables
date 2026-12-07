---
created: "2026-12-04T18:00"
type: gta-mission
id: m-thats-where-the-money-is
name: "That's Where the Money Is…"
chapter: ch04
order: 245
missable: false
kind: side
requires: [m-vcia-takedown]
protagonist: any
point_of_no_return: false
replayable: unknown
trigger: other
trigger_hint: "Yasmani gets in touch after VCIA Takedown with a tip about a security van"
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
  - "https://www.gtabase.com/gta-6/missions/thats-where-the-money-is"
  - "https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.magicgameworld.com/gta-6-thats-where-the-money-is-walkthrough-how-to-unlock-bank-vault-robberies/"
tags: [gta6, gta6/mission, gta6/side-mission]
---

# That's Where the Money Is…

## Summary

Yasmani tips you off about a security van, and the plan is to follow it all the way into a bank vault.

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

- Also called: Wait at the Cafe, Yasmani's vault job, the first vault.
- Finishing it first can make Yasmani skip Steal the Gold Blammer (`ms-gold-blammer`).

## Research

- Added 2026-12-04 (Backlog item 2). The ledger had it out as repeatable, but it's a named optional mission, so it gets a note. Nothing in it can be lost.
- GTABase: Chapter 4, after VCIA Takedown Yasmani gets in touch with a van tip. Tail the van, rob the vault, escape a four-star wanted level and sell the bills to Yasmani (about $80,000). Trophy: A Classic Blitz Play. Afterwards his van tips let you rob vaults whenever you like.
- GTABase's 100% guide: the 8 vaults unlock with this mission. PowerPyx lists it after Tie Up Loose Ends.
- Fail state (2026-12-04): no loss found. The vaults stay open after it (VICE, GTABase, see above). Doing it first can skip Steal the Gold Blammer, already in `ms-gold-blammer`. No source says what failing it does.
- 2026-12-07: Magic Game World's walkthrough agrees: after VCIA Takedown, wait for Yasmani's message, then meet at Cafe Orquidea in Ocean Beach; either protagonist; a full haul of marked bills is about $80,000; it leads to A Classic Blitz Play and the repeat van tips. Unlock and content agree across two sites, so `verified: true`.
- Unlock: VCIA Takedown, then Yasmani's tip (GTABase, Magic Game World). Checked 2026-12-07.
