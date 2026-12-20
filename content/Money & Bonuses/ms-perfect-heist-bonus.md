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
hint: "Do all four prep steps, go for the biggest stacks first, and don't set off the alarm early."
trigger:
trigger_hint:
response:
time_limit: "All ten stacks bagged before the alarm"
completion: unknown
location: "The vault"
requires: [ms-company-property-all-crates, ms-hidden-charges-all-three-towers, ms-missing-link-full-questioning, ms-safe-word-perfect-practice]
reward: "$150,000 instead of $100,000, a much easier escape, and the whole crew gets out alive"
lost_on: fail
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/missions/the-cartel-heist"
  - "https://www.videogameschronicle.com/guide/gta-6-the-cartel-heist-walkthrough-save-nicole-perfect-ending/"
  - "https://www.keengamer.com/articles/guides/gta-6-cartel-heist-walkthrough-how-to-get-the-perfect-heist-and-save-nicole/"
  - "https://thetab.com/2026/12/09/people-are-realising-gta-6s-chapter-3-has-multiple-endings-and-nicole-doesnt-have-to-die"
tags: [gta6, gta6/item, gta6/economy, gta6/missable]
---

# Perfect run on the bank job

## What

A perfect run of the chapter's bank heist pays half again as much and gives you a clean getaway. A messy run means a long fight out, and a crew member doesn't survive it.

## How

Go in with all four prep steps done: every crate kept (ms-company-property-all-crates), every tower charge planted (ms-hidden-charges-all-three-towers), the full questioning (ms-missing-link-full-questioning) and a perfect safe practice (ms-safe-word-perfect-practice). In the vault, let the inside man disable security before you deal with him, and bag all ten big stacks before the alarm goes off.

## Notes

On a perfect run, Felipe brings the truck and there's no police fight. Otherwise Felipe never shows, you shoot your way out, and Nicole is killed during the escape. Shooting the lobby guard's gun out of his hand, rather than killing him, protects your Professional rating. See d-lex-takedown-timing.

In the vault, a metallic chime when you hook the failsafe means you have the full window (about 55 seconds, against roughly half a minute after a flawed prep). No chime: reload the checkpoint, and if it still doesn't play, go back to an older save and fix the missed prep.

Trade-off: none found. The perfect run pays more and is the easier route. Nicole surviving reportedly changes little after this mission, and the Break the Bank trophy unlocks either way. The only cost is the extra care in the four prep missions.

## Research

- Only GTABase gives this detail: $150,000 for a perfect heist or $100,000 otherwise, all 10 stacks before the alarm, Felipe's truck, and Nicole's death on the non-perfect path.
- Other payout figures seen: a search summary gave $120,000, and thegameswiki (via a search snippet, not opened) gave $120,000 at the chapter's end. These conflict with GTABase.
- FinalBoss lists the Break the Bank trophy for completing The Cartel Heist. Bloxodes says story trophies can't be missed. Nobody ties the perfect run to a trophy.
- Nicole's fate on the messy path is single-source and a major spoiler, hence `spoiler: full` and `verified: false`. Whether it changes anything later (Chapter 4 onward) isn't stated.
- 2026-12-04 second-source pass: VGC's Cartel Heist walkthrough matches GTABase: all 10 large bundles before the alarm for the Perfect Heist, $150,000 versus $100,000 for the emergency escape, and Nicole's death is scripted on the escape path. `verified: true`. MeowDB's choices page also says Nicole dies if the vault isn't cleared in time. GTA BOOM's walkthrough frames it differently (a timer bonus, and Nicole dies if the guards are alerted) and gives no dollar figures.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
- 2026-12-20 (owner asked for everything that matters to Nicole's survival): KeenGamer's Cartel Heist guide and The Tab both list four prep conditions: all crates in Company Property, all three towers in Hidden Charges, the full questioning in The Missing Link, and a perfect practice in Safe Word. Gamertag Mythras repeats them, citing Game8 and Game Rant. VGC names only the crates and charges as hard conditions and calls Safe Word practice. The two new records (ms-missing-link-full-questioning, ms-safe-word-perfect-practice) were added to `requires`.
- 2026-12-20: KeenGamer gives the vault chime and the 55-second window, and says Nicole's survival has little effect on the story after this mission. VGC and KeenGamer both say Break the Bank unlocks on either ending. None of The Tab, VGC or KeenGamer reports any later scene, mission or reward for her. The Tab relays a social-media claim of "at least eight" Chapter 3 outcomes and that two towers instead of three changes things; unsourced, not used.
