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

1. **Second sources still missing** (the 2026-12-15 deep dive found none for these; most guides that cover them copy one site). Missables at 1–3 sites: Missing Persons, Pilot Pete, the bedroom watch, the Brainwasher, Cold War 556, the parrot stash, the valet Furia, the Candy Suxxx Bat, Kyle's strawberry, Sal's Chino. Missions: Tyrone's Robbery Tips, Collect Tyrone's Gift (only GTABase treats it as a step). Decision claims on one site: the finale exit prompt, the Security Expert loud route, the Bricked Up roof route, the autograph answers, the $250 bouncer bribe, Tyler surviving in Twin Flames, the Coming Home dance boost, the gatecrasher money, staying for the K17, the flamingo answers, Fresh Evidence's win branch, skipping the studio session.
2. **GTABase** (403 on 2026-12-07, 12-11 and 12-15). Retry it for Dale Mamba, Delivery Day, Sal's Chino, Impounded Vehicle, Twin Flames, Brother to Brother and Retest Freddie's Defenses ($5,000 or $10,000?).
3. **Player reports are out of reach.** WebFetch refuses old.reddit.com and the search tool refuses reddit.com (2026-12-15), so first-hand threads can't be read. The questions that only play can settle are in the hub's Open Questions.
4. **Open single questions:** does the drug-plane event come back (altchar describes a second drug-plane crash in the swamps; unread)? Can the robot-doll card or the Scarface motel gun be left behind? Name the second Ultimate Edition robbery. Bad Driver!: a call or a message? Which of Cal's challenges gives the Blazin' Phoenix? Does a refused hunters' rescue, or a ruined Satan party, come back? Can a second Mushroom Trip package be eaten after Give Up?
5. **Leads from 2026-12-07:** "Got Pills?" may be a separate step from Painkiller Supplier. The Dodos Rising missions may open in Chapter 1–2 (PowerPyx: any chapter; xboxplay puts Twin Flames in Chapter 2), not Chapter 3. Freddie's reward may include his Dubsta (Dexerto; not in the vault). Kitty Litter's lab count (13, 14, 15 or 20). GamesRadar's Wyman's cars page (a Dominator Buggy bug) is still unread.
6. **Retry** thegameswiki's missable-content page (429), Game8's missables page, mobalytics' points-of-no-return page and FandomWire's Chapter 5 page (403). Refused again or newly on 2026-12-20: GTABase's Chapter 3 checklist, ggwtb's Chapters 1–3 page, Retrobroker's Chapter 4 page, ConquestCapped's mission-choices page, mobalytics' polar bear page (all 403).
7. **Pass/fail and choice events (2026-12-15 deep dive).** Polar bear: done 2026-12-20 (`ev-polar-bear-truck`, `d-polar-bear-truck`); the payout is still disputed ($10,000 per games.gg vs up to $17,250 per TechWiser and Beatcop). Backyard wrestling (Luchador Mask) and Tractor Revenge (Stanley Engine Cap): no source says whether a loss or a failure comes back. Jason's Dancer card ($350, only if you helped in Afternoon Delight; patchcrazy, unconfirmed). "Lethal by Design", lost when Jason's house goes (gta6fg only). The golf "$10,000 for three golds" wasn't found anywhere; dropped.
8. **Randy's Mamba and Thrax after Sunset:** Beebom's table says "before Chapter 4 ends"; Beatcop says the wish-list entry locks but the Mamba itself can be claimed later. gta.wiki's Wish List page and PowerPyx give no deadline. Settle with GTABase or in game.
9. Identify the Chapter 4 mission Dexerto France calls "Trafic Aérien" (a long run with no free roam). Probably the Sunset run.

10. **Cards that come up in missions** (per the owner, 2026-12-15: flag them as easy grabs, `grab: true`). One site each so far: Tracy (Delights Dancers) in the Water Department rooftop room during Power Play (TheClick; it says Chapter 2, but the vault has Power Play in Chapter 4), Marquise Bernard on the Island Dreams Boat Charters porch (gtaboom), Remy Herbert Silver during the Steal the Acid robbery (gtaboom), Ichiro Yamada in the Terminal E baggage room in Doggie Bag (search snippet only), and Amie in the Rusty Anchor (gta.wiki; found before and after the mission, so probably open world). No source names a card in the Bayside apartment or the Y Hotel suite. Read the rest of gta.wiki's Collectible Card Sets page (cut off at 100k) and PowerPyx's set pages.

11. **Life-or-death leads (2026-12-20).** Gamertag Mythras says Charles can't be saved in Here, Kitty Kitty (talking him down changes nothing) and that Kirk dies in all three endings of Help Kirk Find Mr. Mangrove; only one site each, so no decision records yet. Kirk's ending choice now has `d-kirk-mangrove-shot` (2026-12-20); whether Kirk survives any ending is still one site. Hometown Heroes has deaths but no choice reported. Safe Word: find out whether a non-perfect safe practice can be redone before The Cartel Heist (`ms-safe-word-perfect-practice` is unverified). Insider Gaming (403) and ConquestCapped (403) weren't readable.

12. **One-site choice leads (2026-12-20 sweep).** TechWiser alone lists: giving Lorena $5,000 in Mami Knows Best (relationship up; probably `m-send-money-to-lorena`), relationship actions in Taking Care of Jason and Thrillbillies, a Valentina call-back after VCIA Takedown, and a stay-together-or-split talk in Starting from Zero (hub Open Questions). GamerBlurb alone names a "Lucia's Initiation" truth choice (mission unidentified). Look for a second site before recording any of them.

## Not research

- **Place the random-event rule** (2026-12-07, three sites): an event you drive past comes back after a cooldown, one you watch then leave may not, and a finished one never repeats. Decide whether it belongs in the Data Spec's Encounter `recurs` guidance or the Coverage Protocol.
- **Review the remaining records** against the current Data Spec and set `reviewed` (Data Spec, **Reviewing Records**): missables (96), decisions (79) and the one encounter. Missions and chapters were done 2026-12-04. `export-vault.ps1 -CheckOnly` prints what's left. For missables, also fill the blank `trigger_hint` on the warning `ms-` of side missions, from the matching `m-`.

- **Show the `garage` field in the app** (added 2026-12-04, exported but not displayed). For `needs-slot`, show something like "Free a garage spot before you start" on the item and on the mission that gives it; for `included`, "Comes with its own garage". Bump the JS `?v=` tag.
- Check on the live site that the side missions added 2026-12-04 (13, then 52 more) show in the right places in the mission flow, especially the 7 missions whose `requires` changed (hub Open Questions).
- **Fixes the 2026-12-04 research found, from sources already on the notes:**
  - Move `d-missing-tourists-warehouse` to `m-missing-persons` (it now has a mission note).
  - `ms-find-the-lost-drugs`: correct the research line that treats it as the same mission as Donnie's Lost Drugs.
  - `ms-delights-pool-game`: PowerPyx and KeenGamer both say the club reopens later. Re-rate it, likely `missable: false` (owner's call if it means retiring).
  - `m-collect-chemicals-for-kyle`: the strawberry's boost is permanent, not temporary.
  - `ms-race-against-yago`: its reward should say it unlocks Yago's Elegy.
  - Tyrone's W-10 has no item note.
  - Manhunt (Hyde Island) has an `ev-` and a warning but no `m-` note. Add one if it's a named Stranger.
