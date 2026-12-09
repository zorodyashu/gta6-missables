---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-perfect-heist-bonus
name: "Perfect run on the bank job"
clue: "A perfect run"
missable: true
kind: economy
tracking: checklist
start: mission
severity: permanent
protagonist: any
opens_mission: m-the-cartel-heist
opens_when: start
opens_chapter: ch03
opens_note:
closes_mission: m-the-cartel-heist
closes_when: complete
closes_chapter: ch03
closes_note:
hint: "Prep thoroughly, go for the biggest stacks first, and don't set off the alarm early."
trigger:
trigger_hint:
response:
time_limit: "All ten stacks bagged before the alarm"
completion: unknown
location: "The vault"
requires: [ms-company-property-all-crates, ms-hidden-charges-all-three-towers]
reward: "$150,000 instead of $100,000, and a much easier escape"
lost_on: fail
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/the-cartel-heist"
  - "https://www.videogameschronicle.com/guide/gta-6-the-cartel-heist-walkthrough-save-nicole-perfect-ending/"
tags: [gta6, gta6/item, gta6/economy, gta6/missable]
---

# Perfect run on the bank job

## What

A perfect run of the chapter's bank heist pays half again as much and gives you a clean getaway. A messy run means a long fight out, and a crew member doesn't survive it.

## How

Go in with all the prep done. In the vault, let the inside man disable security before you deal with him, and bag all ten big stacks before the alarm goes off.

## Notes

On a perfect run, Felipe brings the truck and there's no police fight. Otherwise Felipe never shows, you shoot your way out, and Nicole is killed during the escape. Shooting the lobby guard's gun out of his hand, rather than killing him, protects your Professional rating. See d-lex-takedown-timing.

## Research

- Only GTABase gives this detail: $150,000 for a perfect heist or $100,000 otherwise, all 10 stacks before the alarm, Felipe's truck, and Nicole's death on the non-perfect path.
- Other payout figures seen: a search summary gave $120,000, and thegameswiki (via a search snippet, not opened) gave $120,000 at the chapter's end. These conflict with GTABase.
- FinalBoss lists the Break the Bank trophy for completing The Cartel Heist. Bloxodes says story trophies can't be missed. Nobody ties the perfect run to a trophy.
- Nicole's fate on the messy path is single-source and a major spoiler, hence `spoiler: full` and `verified: false`. Whether it changes anything later (Chapter 4 onward) isn't stated.
- 2026-12-04 second-source pass: VGC's Cartel Heist walkthrough matches GTABase: all 10 large bundles before the alarm for the Perfect Heist, $150,000 versus $100,000 for the emergency escape, and Nicole's death is scripted on the escape path. `verified: true`. MeowDB's choices page also says Nicole dies if the vault isn't cleared in time. GTA BOOM's walkthrough frames it differently (a timer bonus, and Nicole dies if the guards are alerted) and gives no dollar figures.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
