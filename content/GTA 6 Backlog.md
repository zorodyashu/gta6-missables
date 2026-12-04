---
created: "2026-12-04T13:00"
type: note
tags: [gta6, backlog]
---

# GTA 6 Backlog

Work still to do, in priority order. Questions only the owner can answer stay in the hub's Open Questions ([[GTA 6 Missables]]), and catalogue entries still to check stay in [[GTA 6 Coverage Ledger]].

**Research waits for a research session** (per the owner, 2026-12-04). A session that changes the data model, the app or the tooling works only from what's already in the vault. When it finds something that needs a source, it adds a line here instead of researching. A research session takes items from the top. When an item is done, delete its line and note it in the hub's History.

## Sessions

- **Start a new session** for each item below, and whenever the kind of work changes (research, data model, app). Also start one when a session gets long: every turn re-sends the whole history, so a long session costs more per step and starts summarizing what it knew. A new session starts cheaply from `CLAUDE.md`, this note and the hub.
- **Stay in the current session** for follow-ups on what it just did: fixes, publishing it, questions about it, the next small step that builds on it.
- **End every session** by updating this note and the hub (Status, Open Questions, Key Decisions, History). Then publish, unless a change is major and needs the owner's confirmation (see `CLAUDE.md`).

## Research

1. **Category check.** Skim a few quick "all missables" guides and list the kinds of content they treat as missable. Compare them against the catalogues C1–C12 in [[GTA 6 Coverage Protocol]] §2, and add a catalogue row for any major kind that's missing. Do this first, because it decides what the later sweeps cover.
2. **Log every side mission.** About 28 C2 entries are `out: not missable`, plus others ruled out as repeatable or as story steps. Under the 2026-12-04 rule every named side mission gets an `m-`. Check each `out:` row, then add notes with Unlock lines. This includes the steps that are only anchors today: Join a Street Race and Bumper to Bumper (Yago), and Yasmani's payday loan jobs.
3. **Log every event.** Every random event, world encounter and secret encounter gets an `ev-` (the 2026-12-04 rule), missable or not. That means C3 (27 pending, of which about 19 are likely scenery, which stays out) and C12 random events (3 pending). Still no random-events catalogue on 2026-12-04 (GTABase's page is a placeholder, Dexerto's a 404), so search for other lists.
4. **Clear the other pending ledger rows:** C4 weapons (6), C6 clothing (2), C10 editions (2).
5. **Finish the remaining catalogues.** All were counted on 2026-12-04 (ledger, **Category counts**). C9 trophies and C11 garages are done except Domestic Timbers (Randy's garage and Tempesta, log as `missable: false`). C8 collectibles: the counts rest on GameLeap alone; get a second source (PowerPyx), and log the categories. C5 vehicles: GTABase counts 281 standout vehicles in 25 sets but no page says how each is obtained; find a list, and for every reward vehicle set `garage`. Finish C7 stat upgrades.
6. **Second sources** for the single-source records (25 of 81 missables and 36 of 79 decisions unverified), and for the single-source items in the hub's Open Questions.
7. **Unlocks not stated:** 18 missions have `- Unlock: not stated` (`grep -rl "^- Unlock: not stated" Chapters "Side Missions"`). On 2026-12-04 the 15 story ones were re-checked against their own GTABase pages and the PowerPyx and VGC hubs with no luck. Next try the per-mission walkthroughs on VGC and PowerPyx (for example VGC's Lab Fees page), not the hubs.
8. **Side missions added 2026-12-04:** confirm the guessed `order` values, and the anchored unlock of Steal the Gold Blammer (at Yasmani's Jewelry Jobs). Get Shirley's Rum is settled: it opens with Pipework (PowerPyx).
9. **Side mission lead-ins still unknown:** Dre'Quan's Gift has no `trigger` (no source found; not on GTABase's list). Bad Driver! is recorded as a call, but GTABase only says Andrea "tells you". GTABase has separate pages for Find the Lost Drugs and Donnie's Lost Drugs: is the second a mission of its own?
10. **No Paws Clause** is a random night encounter, so it needs an `ev-` under the every-event rule.

## Not research

- **Review the remaining records** against the current Data Spec and set `reviewed` (Data Spec, **Reviewing Records**): missables (96), decisions (79) and the one encounter. Missions and chapters were done 2026-12-04. `export-vault.ps1 -CheckOnly` prints what's left. For missables, also fill the blank `trigger_hint` on the warning `ms-` of side missions, from the matching `m-`.

- **Add `ev-` notes for events already in the vault,** from what their notes already say, linked with `rewards` / `from_event`: UFO Abduction, Defeat Satan, the late-night roadside encounter, the police chase that gives the Furry DW-9, the valet stand (Dragon Gate Furia), and Wyman revving his car at the motel (Thrillbillies). Only the wounded hunters have one so far.
- **Show the `garage` field in the app** (added 2026-12-04, exported but not displayed). For `needs-slot`, show something like "Free a garage spot before you start" on the item and on the mission that gives it; for `included`, "Comes with its own garage". Bump the JS `?v=` tag.
- Check on the live site that the 13 side missions added 2026-12-04 show in the right places in the mission flow.
