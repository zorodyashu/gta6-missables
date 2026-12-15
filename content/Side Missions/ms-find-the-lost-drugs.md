---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-find-the-lost-drugs
name: "Lost packages in the county"
for_mission: m-find-the-lost-drugs
missable: true
kind: side-mission
tracking: checklist
start: you
severity: permanent
protagonist: jason
opens_mission: m-down-to-earth
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission: m-swamped
closes_when: complete
closes_chapter: ch01
closes_note: "Sources disagree. One guide says the payout is gone once Swamped is done; others say the drops last until Tourist Trap. Sell before Clear Skies for Donnie's better price"
closes_by: "Of Zen and Computing (player reports)"
closes_alt: "later: Tourist Trap, after which the drops can't be collected (game-checklists player reports, Beatcop, KeenGamer, gta6pocket, ConquestCapped, u7buy; gta6briefing says the chapter's end)"
hint: "Some packages went missing north of town. Search the marked areas."
trigger:
trigger_hint: "A call after Down to Earth about drugs lost in the swamp; four search zones appear"
response:
time_limit:
completion: unknown
location: "Four search areas in Mariana County, north of Key Lento"
requires: []
reward: "Cash when the packages are sold to a fence"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://beebom.com/gta-6-chapter-1-missable-items-activities/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-1-guide-all-missables-and-things-to-do-before-tourist-trap/"
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://www.ofzenandcomputing.com/all-missable-things-to-do-before-gta-6-chapter-1-ends/"
  - "https://beatcopgame.com/?p=76634"
  - "https://skycoach.gg/blog/gta-6/articles/all-missables"
  - "https://gta6pocket.com/en/missables/"
  - "https://conquestcapped.com/guides/gta-6/missables/"
  - "https://www.u7buy.com/blog/gta-6-all-missable-content/"
  - "https://gta6briefing.com/guides/gta-6-missables"
  - "https://gamesfuze.com/locations/gta-6-find-the-lost-drugs-all-package-locations/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Lost packages in the county

## What

Find the Lost Drugs: track down four lost drug packages scattered around Mariana County and sell them on.

## How

Check all four search markers (Recreation Area, Burned Houses, Pelican Valley, and Thorpe Adventures), then sell the haul. Donnie pays more than Brian's fence while he's still buying.

## Notes

See ms-donnies-fence for the better-paying buyer, who has an earlier deadline.

## Research

- Opens after Down to Earth: Beebom and KS Gaming Media agree. KeenGamer lists it among Chapter 1 missables without an opening point.
- No source gives an exact closing mission, only that it's Chapter 1 content, so just `closes_chapter` is set.
- The chapter note records that PowerPyx's mission list shows "Donnie's Lost Drugs" after Don Gone. That conflicts with the "after Down to Earth" opening here and wasn't re-checked.
- 2026-12-03 game-checklists sweep: game-checklists.com: clear all four zones and sell before Clear Skies (Donnie stops paying after it); Brian's Lockup also buys the bag for $1,200; players report the drops can't be collected once Chapter 1 ends. Close moved from chapter-only to the start of Tourist Trap on that report. The same page calls it Donnie's lost drugs, so PowerPyx's Donnie's Lost Drugs is this job, not a separate one.
- 2026-12-05 article sweep: Of Zen and Computing reports the payout is lost once Swamped is done; Beatcop says before Tourist Trap; Skycoach names no closer. Unchanged: the closes_note already says to sell before Clear Skies.
- 2026-12-05: sources disagree on the deadline. Per the owner, the earliest claimed close is used as a placeholder, `closes_note` says it may stay open longer, and the other claim is kept in `closes_alt` with its sources so later research knows what to re-check. The close moved from Tourist Trap to the end of Swamped.
- 2026-12-11: Missables audit: gta6pocket, ConquestCapped and u7buy put the deadline at Tourist Trap, and gta6briefing at the chapter's end. gta6pocket also says to sell before Swamped, which fits the Donnie's-price advice. The package count differs (ConquestCapped: four, gta6pocket: nine). Placeholder unchanged.
- 2026-12-15 (deep dive): GamesFuze's package guide (https://gamesfuze.com/locations/gta-6-find-the-lost-drugs-all-package-locations/) gives no closing mission, only that the job is optional, starts from a call after Down to Earth, and is Chapter 1. It counts seven regular packages (not four or nine), with Thorpe Adventures holding a half brick of cocaine instead, and says Donnie's better price needs delivery before Clear Skies, after which Brian is the only buyer. ConquestCapped's page says it unlocks after Buck Me, not Down to Earth. gta.wiki's Tourist Trap and Swamped pages say nothing about this job. Deadline still unsettled; no field changed.
