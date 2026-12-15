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

The 2026-12-07 session ran items 1–6 of the old list with eight parallel agents (hub History). Their progress logs aren't kept; what's left is below.

**Running research in parallel:** give each agent a fixed set of notes it alone edits, have it save each note as soon as it's done and append its changelog row with a single `printf ... >>`, and keep the hub, backlog and ledger for one owner. Agents can stall on a hung fetch; the saved work survives, and a resume message picks up from the agent's log.

1. **Second sources still missing.** Missables at 1–3 sites (audit section 3): Missing Persons, DWNPLY's K17, Pilot Pete, the bedroom watch, the Brainwasher, Cold War 556, the parrot stash, the dye pack jammer, the valet Furia, the Candy Suxxx Bat, Kyle's strawberry. Missions: Tyrone's Robbery Tips, Collect Tyrone's Gift (only GTABase treats it as a step), Peach (who gets the Cloud Manifestick), Dale Mamba (does it need Chapter 4?). Decision claims on one site: the finale exit prompt, the Security Expert loud route, the Bricked Up roof route, the autograph answers, the $250 bouncer bribe, Tyler surviving in Twin Flames, the Coming Home dance boost, the gatecrasher money, staying for the K17, the flamingo answers, Fresh Evidence's win branch, skipping the studio session.
2. **GTABase returned 403 on 2026-12-07.** Retry it for Dale Mamba, Delivery Day, Sal's Chino, Impounded Vehicle, Twin Flames and Retest Freddie's Defenses ($5,000 or $10,000?).
3. **Open single questions:** does the drug-plane event come back? Can the robot-doll card or the Scarface motel gun be left behind? Name the second Ultimate Edition robbery and Sal's job. Bad Driver!: a call or a message? Which of Cal's challenges gives the Blazin' Phoenix? Does a refused hunters' rescue, or a ruined Satan party, come back?
4. **Leads from 2026-12-07 to check:** "Got Pills?" may be a separate step from Painkiller Supplier. The Dodos Rising missions may open in Chapter 1–2 (PowerPyx: any chapter; xboxplay puts Twin Flames in Chapter 2), not Chapter 3. Dexerto: Freddie's reward includes his Dubsta (not in the vault), and dropping Monty during the questioning in The Missing Link loses the lockbox codes. Kitty Litter's lab count (13, 14, 15 or 20). Wyman's Deviant pays $1,000 (PowerPyx) or $1,500 (GTABase), and PowerPyx reports a bug when the job starts in Chapter 4 or later.
5. Retry thegameswiki's missable-content page (429 again on 2026-12-07 and 2026-12-11). Game8's missables page and GTABase's Chapter 3 checklist returned 403 on 2026-12-11.
6. **Pass/fail leads (2026-12-09).** The owner found the iguana bet's Focus boost is lost if you lose, and no guide said so. Guides rarely say what losing does, so read silence as unknown, not safe. Check what a loss or a failure does for: the backyard wrestling match in Hamlet (the Gentrifier's Luchador Mask; one guide says a missed QTE kills you), the Tractor Revenge roadside event (Stanley Engines Cap; gta6ops says the driver can be lost after a crash), the $10,000 for three golds on one course (gta6ops calls it Jackson Strap), the bear-container event, and whether Pilot Pete can die in the escape. Any that can be lost gets an `ms-` with `lost_on`. Also look for any source on whether a lost, declined or failed event comes back.
7. **Sal's Chino (2026-12-09):** what are the courtyard dialogue options, which one gets the car, and does a failed job (Sal dies) come back? Mushroom Trip: can a second package be eaten after Give Up (only BeatCop says it's one-shot)?
8. **Leads from the 2026-12-11 missables audit** (details in the ledger's C15 second pass):
   - Wyman's revving scene at the Starlet Motel: gta6pocket says it pays +3% Focus and $50. If a second site agrees, it's a lost stat boost and needs an `ms-` (closes at Checking Out).
   - A Moreland 850 shotgun on the motel bed during Checking Out (gta6briefing, u7buy call it the Gutterball Moreland 850). Is it a separate pickup from the Capri Cops trunk gun, and is it lost?
   - Brian's mailbox payments must be emptied before Recalibration (ConquestCapped only). Is that the same cash as `ms-bank-pocket-cash`?
   - Bad Driver!: what exactly decides whether it's offered (a messy getaway, or not taking the full $10,000,000)? Read Dexerto's and Insider Gaming's Felipe pages.
   - GamesRadar's Wyman's cars page (seen only in search results) reports a possible bug: leaving the Dominator Buggy too long may stop Wyman's quest. Read it against `ms-wymans-classic-cars`.
   - Monty's pistol: 1922 or 1992? Sites split three and three.
   - The club bass/DJ scene (`ms-top-billing-club-set`, hidden 2026-12-11): which mission has it (Headliners per gta.wiki and the owner, Top Billing per KS Gaming), is it optional, and is anything lost by skipping it? Read a Headliners walkthrough (PowerPyx and GTABase failed). If it is in Headliners, link it to `ms-dwnplys-k17`'s club notes.

9. **Leads from the 2026-12-15 update check** (details in the ledger's C15 third pass):
   - Hidden Charges: Dexerto France says to collect the hidden rewards in the apartment Boobie provides, including a laptop puzzle, before the mission ends. No vault note. Find a second site and what the puzzle gives.
   - Randy's Mamba and Thrax after Sunset: Beebom's table says "before Chapter 4 ends", Beatcop says locked (and contradicts itself). Retry GTABase's Dale Mamba and Mansion Thrax pages, or settle in game.
   - Identify the Chapter 4 mission Dexerto France calls "Trafic Aérien" (a long run with no free roam). Probably the Sunset run.
   - Retry mobalytics' points-of-no-return page and FandomWire's "things before finishing Chapter 5" page (both 403 on 2026-12-15).

## Not research

- **Place the random-event rule** (2026-12-07, three sites): an event you drive past comes back after a cooldown, one you watch then leave may not, and a finished one never repeats. Decide whether it belongs in the Data Spec's Encounter `recurs` guidance or the Coverage Protocol.
- **Review the remaining records** against the current Data Spec and set `reviewed` (Data Spec, **Reviewing Records**): missables (96), decisions (79) and the one encounter. Missions and chapters were done 2026-12-04. `export-vault.ps1 -CheckOnly` prints what's left. For missables, also fill the blank `trigger_hint` on the warning `ms-` of side missions, from the matching `m-`.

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
  - Manhunt (Hyde Island) has an `ev-` and a warning but no `m-` note. Add one if it's a named Stranger.
