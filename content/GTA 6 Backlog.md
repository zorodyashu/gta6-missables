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

The 2026-12-04 session cleared items 1–10 (hub History). What's left are its follow-ups.

1. **Second sources for this session's single-source changes.** The 7 `requires` that now rest on PowerPyx alone (hub Open Questions); most of the 52 new side-mission `m-` notes (GTABase only); the stunt-reward vehicles (Black Dragon Maverick and Mallard, Berserker Sanchez); Midlife Crisis VF5 and the Candy Suxxx Bat.
2. **Second sources for the rest of the old single-source records:** 20 of 85 missables and 24 of 79 decisions are unverified. About 40 already have a `## Research` line from the 2026-12-04 pass.
3. **Remaining pending ledger rows:** C2 Steal the Coquette D10 and Yasmani's Bank Jobs; C5 the Blazin' Phoenix (delivered to Brian, or tied to Cal's fishing rewards?). Log the three garage cars from C3 (Christine, the Eclipse, the Toretto car) under C5.
4. **Events still to check** (an `ev-` only if something in them can be lost, per the owner 2026-12-04): Ghost Ship (Cursed Knife) and the Iguana Bet. Check whether GTABase's "Satanic Lunatic" is Defeat Satan. The Arthur Morgan yard sale (its hat is `missable: false`) and the extra Wyman scenes need no `ev-` unless a source shows something lost.
5. **Single questions:**
   - Does the drug-plane event come back? If not, Midlife Crisis VF5 is a real missable.
   - Can the robot-doll warehouse card be left behind for good?
   - Can Donnie's Lost Drugs be missed?
   - Name the second Ultimate Edition robbery, and Sal's quest.
   - The portal bike's name: Biker Angel or Western Malibu Zombie Bobber (game-checklists backs the second).
   - The Crabshack VF5's source: the crab outpost boathouse or Illegal Operations?
   - A second source that Bad Driver! starts with a call; whether Dre'Quan's Gift starts with a text.
   - Registering cars with Moses before Checking Out (Gameriv): does it need its own record? It needs a deadline and a second source.

## Not research

- **Review the remaining records** against the current Data Spec and set `reviewed` (Data Spec, **Reviewing Records**): missables (96), decisions (79) and the one encounter. Missions and chapters were done 2026-12-04. `export-vault.ps1 -CheckOnly` prints what's left. For missables, also fill the blank `trigger_hint` on the warning `ms-` of side missions, from the matching `m-`.

- **Add `ev-` notes for events already in the vault whose item can be lost,** from what their notes already say, linked with `rewards` / `from_event`: Defeat Satan, the late-night roadside encounter, the valet stand (Dragon Gate Furia), and Wyman revving his car at the motel (Thrillbillies). UFO Abduction gets none, because its rewards can't be lost. The wounded hunters and No Paws Clause already have one.
- **Show the `garage` field in the app** (added 2026-12-04, exported but not displayed). For `needs-slot`, show something like "Free a garage spot before you start" on the item and on the mission that gives it; for `included`, "Comes with its own garage". Bump the JS `?v=` tag.
- Check on the live site that the side missions added 2026-12-04 (13, then 52 more) show in the right places in the mission flow, especially the 7 missions whose `requires` changed (hub Open Questions).
- **Fixes the 2026-12-04 research found, from sources already on the notes:**
  - Move `d-missing-tourists-warehouse` to `m-missing-persons` (it now has a mission note).
  - `ms-find-the-lost-drugs`: correct the research line that treats it as the same mission as Donnie's Lost Drugs.
  - `ms-delights-pool-game`: PowerPyx and KeenGamer both say the club reopens later. Re-rate it, likely `missable: false` (owner's call if it means retiring).
  - `ms-ganado-retro-build`: GTABase agrees it's Ultimate Edition and Chapter 1 only, so add "(Ultimate Edition)" to its name.
  - `m-collect-chemicals-for-kyle`: the strawberry's boost is permanent, not temporary.
  - `ms-race-against-yago`: its reward should say it unlocks Yago's Elegy.
  - Tyrone's W-10 has no item note.
