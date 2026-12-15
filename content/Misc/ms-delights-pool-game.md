---
created: "2026-12-02T23:55"
type: gta-missable
id: ms-delights-pool-game
name: "Pool game at Delights"
clue: "A pool table"
missable: true
kind: activity
tracking: checklist
start: you
severity: hard
protagonist: any
opens_mission: m-afternoon-delight
opens_when: complete
opens_chapter: ch02
opens_note:
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "Three guides say it closes when you leave Port Gellhorn. One says the club reopens in Chapter 3"
closes_by: "Beebom, Of Zen and Computing, Rosenberry Rooms"
closes_alt: "never: the club reopens in Chapter 3 (KeenGamer, eGamers, Beatcop)"
hint: "Someone at the club is looking for a game."
trigger:
trigger_hint:
response:
time_limit:
completion: unknown
location: "Delights Cabaret, Port Gellhorn: the center pool table"
requires: []
reward: "Not reported"
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://beebom.com/gta-6-chapter-2-missables-items/"
  - "https://www.ofzenandcomputing.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://www.rosenberryrooms.com/gta-6-chapter-2-missables-and-items-to-get-before-it-ends/"
  - "https://www.keengamer.com/articles/guides/gta-6-chapter-2-guide-all-missables-and-things-to-do-before-checking-out/"
  - "https://game-checklists.com/gta6/guides/missables/"
  - "https://egamers.io/gta-6-missables-guide-what-disappears-in-each-chapter-and-when-to-save/"
  - "https://beatcopgame.com/?p=76634"
tags: [gta6, gta6/item, gta6/activity, gta6/missable]
---

# Pool game at Delights

## What

A pool opponent at Delights Cabaret after Afternoon Delight. Guides disagree on whether you can come back for it later.

## How

After Afternoon Delight, go back to Delights and play the opponent at the center pool table before Checking Out.

## Notes

Also called: the Delights pool side mission, the strip club pool game.

## Research

- Beebom (Chapter 2 missables): closes at Checking Out.
- Ofzen & Computing: closes at Checking Out, labelled "reported by players", not confirmed in game.
- Rosenberry Rooms: unavailable once you move to Vice City, but also calls it "time-sensitive rather than permanent".
- KeenGamer: the club reopens, and you can come back in Chapter 3 for the pool opponent at the center table. It files Delights under side activities that can wait.
- The sources disagree, so it stays visible (inclusion rule) with `severity: hard` and `verified: false`.
- The Harley card on a booth seat in Delights is not recorded: KeenGamer and Rosenberry both say it can still be picked up later.
- Found in the 2026-12-02 chapter-coverage audit. See [[GTA 6 Coverage Ledger]].
- 2026-12-03 game-checklists sweep: game-checklists.com says to beat the Delights pool player before Checking Out because the club closes for a while, and that the opponent is gone until the club reopens. That sides with KeenGamer: lost for a stretch, not for good.
- 2026-12-05: eGamers and Beatcop both say the pool opponent comes back when the club reopens. That supports re-rating it as not missable (Backlog, owner's call).
- 2026-12-05: sources disagree on the deadline. Per the owner, the earliest claimed close is used as a placeholder, `closes_note` says it may stay open longer, and the other claim is kept in `closes_alt` with its sources so later research knows what to re-check.
- 2026-12-15 (deep dive): Re-read KeenGamer's Chapter 2 guide: it says the club reopens later and the center-table opponent can be faced in Chapter 3. games.gg's Delights page has nothing on the pool game. No new site on the other side; still disputed, `verified: false`. Recommend leaving it as is until a third site says the opponent returns.
