---
created: "2026-12-02T18:00"
type: gta-mission
id: m-unfinished-business
name: "Unfinished Business"
chapter: ch05
order: 70
kind: story
requires: [m-honest-abe]
protagonist: any
point_of_no_return: true
replayable: no
trigger:
trigger_hint:
starts_from:
missable:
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
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://beebom.com/gta-6-missions-list-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/unfinished-business"
  - "https://www.powerpyx.com/?p=369863"
tags: [gta6, gta6/mission, gta6/story-mission]
---

# Unfinished Business

## Summary

Jason and Lucia tie up loose ends before the hard drive deal with Abe goes through.

## Point of No Return

GTABase marks this as Chapter 5's point of no return. It settles the hard drive deal, and the ending turns on choices made in the missions after it. Keep a separate manual save from before it.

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

## Research

- Replay: Beebom says Rockstar confirmed completed story missions cannot be replayed from the menu. FinalBoss and Tech Nerdiness also report no mission replay at launch. That is the basis for `replayable: no`.
- Marked CHAPTER 5 POINT OF NO RETURN on GTABase only. GTABase says the deal is settled one of two ways, which is likely a decision for the per-chapter pass. Not in the Red Bull or Gfinity lists.
- Chapter 5 pass (2026-12-02): PowerPyx describes this as the "tie up loose ends" free-roam stretch. The law firm texts a hint about a $2M Family Savings target, and PowerPyx warns that pocket cash is lost when the ending starts (`ms-bank-cash-before-finale`, unverified). GTABase's "two ways" are Tie Up Loose Ends or Take Abe's Offer, which is the same commitment as the Proceed/Postpone prompt, recorded as `d-finale-confirmation`. GTABase lists the $150,000 fee as this mission's requirement.
- PNR conflict: GTABase puts the point of no return here (signing Abe's deal). PowerPyx labels both this page and Protective Custody as the Chapter 5 point of no return. Both describe the Postpone prompt as the real commitment.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-05: Pay Abe's Fee ($150,000) is part of this mission. The separate record `m-pay-abes-fee-ch5` was retired, per the owner.
- 2026-12-07: PowerPyx's mission page (https://www.powerpyx.com/?p=369863) agrees: it needs Honest Abe and joins the story list automatically afterwards. Its only objective is sending Abe's firm $150,000 through BuckMe, which matches GTABase putting the fee inside this mission. PowerPyx also calls it the last free roam before the ending.
- Unlock: Honest Abe: starts right after (GTABase, PowerPyx). Checked 2026-12-07.
- 2026-12-15: PowerPyx's page says that after the ending you're returned to this mission's start to free roam, and that carried money is lost when the ending starts (Family Savings is kept and returned). games.gg, NiaDB and Beebom also put the post-credits return before the finale.
