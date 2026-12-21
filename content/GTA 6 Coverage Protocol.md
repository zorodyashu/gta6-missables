---
created: "2026-12-02T21:45"
type: note
tags: [gta6, research, coverage, workflow]
---

# GTA 6 Coverage Protocol

How to find everything the guide should cover, and how to prove nothing was skipped. The first research pass walked the story chapter by chapter, and it missed a whole class of content: free-roam strangers, secret encounters, yard sales and edition content. The reasons are in [[Coverage Gap Analysis 2026-12-02]]. This protocol adds a second, independent pass that walks the game's **catalogues**, and it records a decision for every entry in [[GTA 6 Coverage Ledger]].

Two passes, crossing each other:

| Pass | Walks | Finds | Blind to |
| --- | --- | --- | --- |
| **Story pass** (done) | Each chapter's missions and missables articles | Things tied to missions: in-mission pickups, timed calls, chapter resets, decisions | Anything that lives in free roam |
| **Catalogue pass** (this note) | Every list of a kind of thing: strangers, weapons, vehicles, easter eggs, trophies… | Free-roam and optional content, unique rewards, edition content | When exactly something closes (the story pass settles that) |

---

## 1. Inclusion rule

**The tracker shows only what can be lost** (per the owner, 2026-12-02). **The vault logs everything unique** (per the owner, 2026-12-04): every story mission, every side mission, every event that gives something that can be lost (as `ev-`; narrowed per the owner, 2026-12-04), and every unique vehicle, weapon and other item. The missable ones come first when researching. The rest get logged in later sessions, or when they come up during a missable sweep. Records point at each other: items at missions, missions at missions (`requires`), and decisions at missions.

| The entry… | Record it? | How |
| --- | --- | --- |
| Is a named story or side mission | Yes, always, missable or not | An `m-` note with `requires` from its stated unlock, so the mission checklist flows. If it can close, also add a warning `ms-` (see the Data Spec's **Where does it go?**) |
| Can be missed: closes at a mission, a chapter change, a choice, a timer, or a random encounter you can drive past or fail. This includes a reward you can leave behind inside an encounter, a giver who can be killed, and jobs that disappear if done out of order | Yes, shown | `severity: permanent` or `hard`. A random encounter is `tracking: lookout` |
| Has a decision in it | Yes, shown | The mission gets a note so the decision has somewhere to live |
| Sources disagree on whether it can be missed | Yes, shown | Say which source claims what, in `closes_note` and `## Research` |
| Is an event: a random event, a world or secret encounter, a lead-in meeting | Only when it gives something that can be lost (per the owner, 2026-12-04). Otherwise no `ev-`: write the reason in the ledger, and log any unique item it gives as its own `ms-` with `missable: false` | An `ev-` note (vault only), plus an `ms-` for what can be lost |
| Is a single entry in a repeatable activity (one race, one pool opponent, one drone trial) | Only when a source says it can close, or it has a unique reward (per the owner, 2026-12-04) | An `ms-`. Otherwise it's counted in C13, and the activity type stays `out: repeatable activity` |
| Is a unique reward that never expires (weapon variant, vehicle, stat upgrade, yard-sale item) | Yes, hidden. Lower priority than missables | `missable: false`. It stays in the vault and is never exported. A side mission that stays open still gets its `m-` (row above) |
| Is an automatic story reward, shop stock, a repeatable job or Illegal Operation, or scenery | No | Write the reason in the ledger |

**Not done yet isn't lost.** A strand that stays open after the story (GTABase's rule for Strangers & Freaks) is only missable if something inside it can fail for good. Check each side mission for that: leaving without the reward, killing the giver, failing, or doing it out of order.

**Verifying:** `verified: true` needs two independent sites. Two pages on the same site (a walkthrough and a weapon page, say) count as one source.
## 2. The catalogues

Walk every one. A catalogue counts as covered only when **every entry** on it has a row in the ledger.

| # | Catalogue | Primary source | Second source |
| --- | --- | --- | --- |
| C1 | Story missions | GTABase `/gta-6/missions/` | PowerPyx all-missions index |
| C2 | Strangers & Freaks and other optional missions | GTABase `/gta-6/strangers-missions/` | Dexerto, Bloxodes |
| C3 | Secret encounters and easter eggs | Dexerto `/wikis/gta-6/easter-eggs/` | GTABase strangers "no giver" entries |
| C4 | Unique weapon variants | GTABase `/gta-6/weapons/` (rows tagged NEW) | Dexerto weapons "Unique Variant" filter |
| C5 | Unique and gift vehicles | GTABase vehicles index | Dexerto vehicles wiki |
| C6 | Clothing, masks, tattoos you can't buy | Dexerto clothing wiki | GTABase |
| C7 | Permanent stat upgrades | Search for "permanent health", "max stamina", "focus" upgrades | — |
| C8 | Collectibles and in-game Collections (Progress › Collections) | GTABase collectibles | PowerPyx |
| C9 | Trophies | PowerPyx trophy guide and roadmap | GTABase |
| C10 | Edition and pre-order content | GamerGuides Ultimate Edition rewards | AllThings.How, Rockstar's edition page |
| C11 | Properties, garages, businesses | GTABase | — |
| C12 | Random events | GTABase random events | Dexerto |
| C13 | The in-game 100% Completion checklist (Progress › Stats › 100% Completion, 35 requirements) | Red Bull 100% checklist | PowerPyx or GameLeap 100% guide |
| C14 | Robberies, crime jobs and fences: Gang Operations, bank jobs, payday loan jobs, Smash 'n' Grabs, stick-ups, bank vaults, and the fences and buyers who take the loot | GTABase robbery and Illegal Operations pages | PowerPyx |
| C15 | Missables articles: "everything you can miss", "points of no return" and chapter missables lists | The ledger's C15 article list (add new ones as they turn up) | Run through §7, not §3 |

If a new kind of list turns up (on a guide site's menu, or in a player's question the ledger can't answer), add a row here.

## 3. Running a sweep

For each catalogue:

1. **Read the whole index.** Fetches get cut at about 40,000 characters. Read the page in parts until you reach the end, and write down the **last entry seen**, so a cut-off list is obvious.
2. **Copy every entry into the ledger** under that catalogue: its name, chapter, and giver or location. Don't filter yet.
3. **Match each entry against the vault.** Search by name, by its aliases, and by the reward's name: `grep -ril "<term>" --exclude-dir=_Research .` (notes are filed by subject, so search the whole project).
4. **Give it a disposition:**

| Disposition | Meaning |
| --- | --- |
| `in vault` | Covered. Give the note id. |
| `added` | Covered by a note made in this sweep. Give the id. |
| `out: <reason>` | Left out on purpose under the inclusion rule, e.g. `out: repeatable`, `out: auto reward`, `out: scenery` |
| `pending` | Might qualify, but the index doesn't say enough. Its detail page needs reading. |
| `ask` | Can't settle without the owner (for example, which mission they mean). |

5. **Clear the `pending` rows** by reading detail pages, in batches of about 10 per research agent. The question for each: what does it give, is any of it unique, and can it close?
6. **Write notes** for every row that qualifies (`added`), following the templates and the Data Spec. Single-source entries get `verified: false`. In `## Notes`, list the names players use for it. A new **mission** note also gets its `- Unlock:` line and a `requires` taken from it (see §6). Never set `requires` from the order the catalogue lists it in.
7. **Run `export-vault.ps1 -CheckOnly`**, then add a changelog row for each change, marked `pending`.

### Research agent brief (copy and fill in)

> Read <index URL> **to the end**, in parts if it's truncated, and report the last entry you saw. For each of <entries>, open its detail page and report, in your own words: how it unlocks (chapter, prerequisite, place, time of day, protagonist, solo); what you do (briefly); **every** reward, with exact item names; any choice and what each option gives and loses; and anything said about it being missable, timed, repeatable, or available after the story. Give the URLs you read. Don't guess. Write "not stated" instead.

## 4. When to run it

- **Before calling a chapter "done".** C1, C2 and C3 for that chapter at minimum. Plus the prerequisite audit in §6.
- **When a guide site adds a new index**, or a big site publishes a "things you missed" article. Read it and run its entries through step 3.
- **When the owner names something the guide doesn't have.** Find out which catalogue should have caught it. If none would have, add a catalogue.
- **After a game update or DLC.** Re-run C10, and any catalogue the patch notes touch.

## 5. Name matching

Players and guides use different names. Every note made from now on lists its aliases in `## Notes` ("Also called: the furry mission, Chase, fox costume"). A ledger entry is never marked "not in vault" on a name search alone. Search the reward name and the location too.

## 6. Prerequisite audit

A mission's `requires` decides when it shows up in the tracker. The first pass filled it in from list order, and that hid missions that were really open (Dubious Provenance, found 2026-12-03). Every mission now records what unlocks it in an Unlock line (Data Spec, **Prerequisite Rules**). Run this audit whenever missions are added, and before publishing.

**1. Find missions with no Unlock line.** This must come back empty:

```
grep -L "^- Unlock:" Chapters/*/m-*.md "Side Missions"/m-*.md
```

**2. List the unconfirmed ones.** These are re-check candidates. Try them again when a new walkthrough is published, or ask the owner what they saw in game:

```
grep -l "^- Unlock: not stated" Chapters/*/m-*.md "Side Missions"/m-*.md
```

**3. For each mission found in step 1,** send a research agent this brief, about 10 missions per agent:

> For each mission, open its GTABase page (`/gta-6/missions/<slug>` or `/gta-6/strangers/<slug>`), and the page of the mission listed before it. Report in one line per mission: what unlocks it (exact mission names, or "chapter start", or "not stated"), any extra condition (a call or text to wait for, time of day, protagonist, place, money), which missions open at the same time, and the URLs you read. If GTABase says nothing, check the VGC guide linked from its walkthrough hub. Don't infer anything from list order or mission numbering. Own words only.

**4. Write the result** into `requires` and the Unlock line, following the Prerequisite Rules table. Add a changelog row for each `requires` change.

**5. When the owner reports a mission showing up early or late in game,** that's `"in-game"` evidence. It beats a source. Fix `requires`, say so in the Unlock line, and check the missions around it, because a list-order error usually affects its neighbours too.

Last full audit: 2026-12-03. All 130 missions have an Unlock line, 55 `requires` were fixed, and 19 are still `not stated`.

## 7. Missables audit

A cheaper, repeatable check on the tracker itself. It asks: does every missables article's entry have a record, and does every tracked record hold up (window, sources, linked missions)? Run it **when a new missables article appears, after a research session adds or moves missables, and before calling a chapter done.** Last run: 2026-12-20.

**1. Run the audit script** (read-only, a few seconds):

```
powershell -ExecutionPolicy Bypass -File tools\audit-missables.ps1
```

It prints five lists. Each is a work queue, and none needs the notes opened to build:

| Section | Means | What to do |
| --- | --- | --- |
| 1. Window order | A missable opens at a story mission that its closing mission doesn't require, so the app can close it before it opens | Find what really gates the closing mission (§6 brief). Fix `requires`, or add an Open Question |
| 2. Verified on one site | `verified: true` without two different sites | Find a second source, or set `verified: false` |
| 3. Tracked but unverified | The research queue, fewest sites first | Look for a second site in the next article sweep |
| 4. Linked missions with a weak Unlock | Missions that open, close or carry a missable, whose Unlock line names fewer than two sites | Use the §6 brief, about 10 missions per agent |
| 5. Disputed deadlines | Missables whose sources disagree on when they close: the placeholder close, its sources, and the other claim (`closes_alt`) | When a source on either side updates, re-read it. If the later claim wins, move the close and clear `closes_alt` |

**2. Find new articles.** Search for "GTA 6 missables", "points of no return" and "chapter N missables". Check each URL against the C15 list in [[GTA 6 Coverage Ledger]] (`grep -rlF "<domain/path>" content`). Only unread articles go on.

**3. Read them with agents, matched against the vault.** Get the id list with `tools\audit-missables.ps1 -AgentList` and paste it **into** the brief: web-fetch agents can't read files, and an unfilled placeholder wastes the agent. Three articles per agent. Tell the agent to skip Chapter 1 items already confirmed many times (list them), so reports stay short.

> Read <URLs> in full (in parts if cut off) and report the last entry on each. For every entry the article calls missable or lost, give one line: `article# | entry (exact names) | chapter | what closes it | condition (own words) | MATCH`. MATCH is the vault id it matches (by meaning), `NEW`, `CONFLICT <id>: <difference>` (a different deadline, condition or reward, or missable where the id is marked (nm)), or `DECISION` for a choice. Write "not stated" rather than guess. Own words. Report only the lines, the last entries, URLs read and failures. Vault ids: <paste -AgentList output>

**4. Triage.** For each `NEW` or `CONFLICT`, grep the vault by name, reward and place (§5): most turn out to be handled already in a note's `## Research` or a ledger row. What's left:
- A real gap goes through §1 and becomes a note.
- A second site that agrees with an unverified record: add the source and a Research line, and set `verified: true`.
- A conflict over a deadline: use the earliest claimed close as a placeholder, say in `closes_note` that it may stay open longer, and fill `closes_by` and `closes_alt` (per the owner, 2026-12-05). A missable-or-not dispute stays shown, with the "may not be lost" claim in `closes_alt`.
- An entry that agrees adds nothing; it gets no edit.

**5. Record it.** Add the articles to the C15 list with what each produced, a changelog row for each field change, and rerun steps 1 and 7 of §3 (`export-vault.ps1 -CheckOnly`).

**Sites that refuse fetches** (don't retry them): MetaForge (403), exitlag (403), Game8 (403), thegameswiki (429, try later), KeenGamer Chapter 4 (404), Beebom Chapter 5 (404), mobalytics (403), FandomWire (403). GTABase returned 403 on 2026-12-07, 2026-12-11 and 2026-12-20. Also refused on 2026-12-20: ggwtb (403), Retrobroker (403), ConquestCapped (403).

**Game updates.** When patch notes come out, read them (NiaDB keeps a list: https://meowdb.com/gta6/patch-notes) for fixes to calls, missions that don't appear, or items that don't spawn. Note the fix on the affected record, and list the patch in the ledger's C15 section.
