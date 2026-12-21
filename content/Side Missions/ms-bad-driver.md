---
created: "2026-12-04T12:00"
type: gta-missable
id: ms-bad-driver
name: "Play Bad Driver! before Power Play"
for_mission: m-bad-driver
clue:
missable: true
kind: side-mission
tracking: checklist
start: you
severity: permanent
protagonist: any
opens_mission: m-party-hard
opens_when: complete
opens_chapter: ch04
opens_note: "Andrea gets in touch after Party Hard and points you to a bar in Millport. Two guides say it only comes up after some Cartel Heist outcomes, not all"
closes_mission: m-power-play
closes_when: start
closes_chapter: ch04
closes_note:
closes_by: "MMOSO, FinalBoss, eGamers"
closes_alt: "later: Sunset (GamingBible lists Felipe's job as time-sensitive until the Y Hotel note)"
hint: "An old crew member is drinking in Millport. Don't put it off."
trigger: phone-call
trigger_hint: "Andrea gets in touch: Felipe has been seen in Millport"
response:
time_limit:
completion: none
location: "A bar in Millport"
requires: []
from_event:
reward: "Felipe's car or a $20,000 bounty, depending on your choice"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://powerpyx.com/gta-6-bad-driver-find-felipe-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/bad-driver"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://www.mmoso.com/news/gta-6-chapter-4-missables-guide"
  - "https://finalboss.io/grand-theft-auto-vi-missables-checklist-for-chapters-1-5"
  - "https://www.gtabase.com/gta-6/missions/bad-driver"
  - "https://egamers.io/gta-6-bad-driver-guide-tracking-down-felipe-and-deciding-his-fate/"
  - "https://conquestcapped.com/guides/gta-6/missables/"
  - "https://games.gg/grand-theft-auto-vi/guides/chapter-4-missables-and-items-gta-6/"
  - "https://insider-gaming.com/should-you-kill-or-spare-felipe-in-gta-6-bad-driver-side-mission-explained/"
  - "https://beatcopgame.com/gta-6-chapter-4-missables-and-items-to-get-before-it-ends/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Play Bad Driver! before Power Play

## What

The side mission Bad Driver! It opens after Party Hard and is gone for good once Power Play starts.

## How

Play Bad Driver! (Andrea's job about Felipe) any time after Party Hard, before you start Power Play.

## Notes

- Also called: Find Felipe.
- The mission itself is `m-bad-driver`. Its decision is `d-felipes-fate`, and one outcome gives `ms-collect-felipes-gift`.

## Research

- Added 2026-12-04 as the warning record for `m-bad-driver`. The site only warns through missable records, so the mission's own window wasn't shown. The window, sources and verification are carried over from that note, where five sources agree on it.
- Trigger: the mission note says Andrea gets in touch. Recorded as `phone-call`. Unconfirmed whether it's a call or a text.
- 2026-12-05 audit: the window opened at Party Hard, but nothing in the data put Party Hard before Power Play, so the app could close it before it opened. `m-childs-play` now requires Party Hard (GTABase). MMOSO's Chapter 4 list and FinalBoss's chapter checklist agree it's lost once Power Play starts.
- 2026-12-07 (call or text?): still only The Droid Guy names a call. eGamers says Andrea "will get in touch" after Party Hard; MagicGameWorld says her message opens it; xboxplay and Dexerto's Felipe page don't say. None says text either, so `trigger: phone-call` stays, unconfirmed. eGamers agrees on the window (after Party Hard, gone once Power Play is played), so it's added as a source. xboxplay.games (https://xboxplay.games/gta-6/gta-6-should-you-shoot-or-spare-felipe-choice-77630) claims Bad Driver! only appears if the Cartel Heist fell short of $10,000,000. No other site says so (MagicGameWorld, eGamers, PowerPyx and GTABase tie it only to Party Hard), so it's not recorded as a condition; flagged for a check.
- 2026-12-11: Missables audit: ConquestCapped and games.gg (Chapter 4) both say Bad Driver! is only offered if the Cartel Heist getaway didn't go perfectly (Felipe let the crew down). If the getaway went cleanly the mission never appears, so there's nothing to miss. Two sites agree, but the data can't express a condition on another mission's outcome, so it's in `opens_note` and Open Questions. A search result says another guide ties it to not taking the full $10,000,000; not read, so not cited.
- 2026-12-15 (deep dive): Condition: games.gg (updated 2026-12-08) says it is available only if you did not get a perfect getaway in The Cartel Heist; Insider Gaming (2026-12-04) says a bad outcome in the heist makes Felipe escape and starts the hunt; Beatcop's Chapter 4 list says it opens if the getaway driver never showed. ConquestCapped said the same earlier, so four sites agree. PowerPyx (published 2026-11-19, re-read) ties it only to Party Hard and doesn't mention the heist. Call or text: PowerPyx and Insider Gaming say only that Andrea gets in touch; Dexerto's Felipe page body didn't load. Still unconfirmed, `phone-call` stays. Sources added. Recommend: keep; the heist condition can't be modelled.
- 2026-12-20 (missables sweep): GamingBible's points-of-no-return article (https://www.gamingbible.com/news/gta-6-point-of-no-return-mission-guide-700757-20261209) lists Felipe's job, if he abandoned the heist, among things to finish before Sunset, without naming Power Play. Recorded as a later claim; the Power Play close stays. gtaculture, lootmapped, Gator Map and Spawning Point agree with Power Play or give no deadline.
