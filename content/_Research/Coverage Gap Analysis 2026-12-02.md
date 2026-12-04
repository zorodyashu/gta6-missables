---
created: "2026-12-02T21:30"
type: note
tags: [gta6, research, coverage]
---

# Coverage Gap Analysis (2026-12-02)

The owner listed 20 things they expected to find in the guide. Nine were already there. Seven were missing, and four can't be pinned down yet. This note records what each one turned out to be, why the first research pass missed the missing ones, and what changes as a result. The fix itself is [[GTA 6 Coverage Protocol]], and the record of what has been checked is [[GTA 6 Coverage Ledger]].

## The items

| The owner's description | What it is in the guides | In the vault before? | Now |
| --- | --- | --- | --- |
| UFO alien mission | **UFO Abduction** (secret Strangers mission, Kelly County, night, Chapter 2+) | No | `ms-ufo-abduction` (NOTE) |
| Furry mission with the custom gun | **No Paws Clause** (Chase in a fox costume, Crosstown, night, Chapter 3+). Ends in a choice between the **Furry DW-9** and $15,000 | No | `m-no-paws-clause`, `d-no-paws-clause-reward`, `ms-furry-dw-9` |
| Girls break into a jewelry store, QTE, mask | Not identified. Candidates: Mall Rats (`m-mall-rats`), Yasmani's Jewelry Jobs (`m-yasmanis-jewelry-jobs`), Hit Avery Pawn (`ms-hit-avery-pawn`), Credit Check's mask choice (`d-credit-check-masks`), Steal the Gold Blammer (not in vault). None of them is described with a QTE or a mask reward | Partly | Ask the owner |
| Capri Cops, unique shotgun | **Capri Cops (By Invitation Only)**: surrender to the Capri police, break out of the cage. The **CPD Moreland 850** is in a police car trunk and isn't handed to you | No | `m-capri-cops`, `ms-cpd-moreland-850`, `d-capri-cops-trainee` (single source, unverified) |
| Wyman's mission (Ultimate Edition) | **Wyman's Classic Car Collection**: scan five wrecks with WAiNK, pay Wyman, get five restored cars | Mentioned in `ms-thrillbillies` only | `ms-wymans-classic-cars` |
| Vice City Pack missions | The **Vintage Vice City Pack** has no missions. It's a '55 Stanier, two outfits, and a weapon pattern | No | Ledger only. Ask the owner what they meant |
| Arthur Morgan's hat | **Genuine Cowboy Hat**, $35 at a yard sale on Orchard Avenue, south Port Gellhorn, Chapter 2+ | No | `ms-arthur-morgan-hat` (NOTE) |
| Satan hellhole party, max health | **Defeat Satan** / Circles of Hell (north Port Gellhorn, late night, Chapter 2+) | No | `ms-defeat-satan` (NOTE) |
| Parking garage missions | Not identified. Candidates: the No Paws Clause garage, `ms-del-rio-boulevard-garage`, `ms-no-flusher-garage` | Partly | Ask the owner |
| Steroid offer / Making Gainz | `d-nates-offer` in `m-making-gainz` | Yes | — |
| Valet supercar outside the Y Hotel | `ms-valet-dragon-gate-furia` | Yes | — |
| Hangar back room, Passing the Torch | `ms-petes-kz-59`, `ms-pilot-pete-escape` in `m-the-last-mile-passing-the-torch` (the airfield name "Sundown" isn't used in the notes) | Yes | — |
| Lucia's call in Hamlet with Shayna | `m-this-is-a-free-call-from`, `d-shayna-and-raph`, `d-shaynas-buyers` | Yes | — |
| Take the LMG before the van | `ms-franciscos-lmg-6` | Yes | — |
| Find Felipe before Power Play | `m-bad-driver`, `ms-collect-felipes-gift` | Yes | — |
| Shih Tzu Squalo | The Ultimate Edition boat (**Shitzu/Shizu Typhoon Squalo**). It's delivered automatically, so there's nothing to miss | No | Ledger: out of scope |
| Optional bank job | **That's Where the Money Is…** and **Tail the Security Van** (Yasmani). Both are repeatable, and the vaults stay open after the story | No (left out on purpose) | Ledger: out of scope, with the reason |
| "Statmatic posts" for the "Ultimation car" | Not identified. Candidates: the No Flushers graffiti tags (`ms-no-flusher-garage`), or Wyman's WAiNK scan spots for the Ultimate Edition cars (now in `ms-wymans-classic-cars`) | Maybe | Ask the owner |
| Choices in Missing Link, Safe Word, Bricked Up | `d-monty-fate`, `d-safe-word-pool-scene`, `d-bricked-up-escape-route` | Yes | — |
| "Before you meet the Dymas" | No match anywhere in the vault or the catalogues read | ? | Ask the owner |
| Dubious Provenance questline | `m-dubious-provenance` and the Halifax items (`ms-call-halifax-back`, `ms-halifax-storage-container-loot`, `ms-32-hustler`, `ms-bobby-ambrose-watch`, `d-trust-halifax`, `d-give-halifax-the-statue`, `d-shoot-or-spare-halifax`) | Yes | — |

## Why the first pass missed them

**1. It walked the story, not the world.** The pass ran one agent per chapter, each working from that chapter's mission list and its "missables before you leave Chapter N" articles. Those sources are organized around the story. Side content only made it in when a chapter source happened to mention it: Mall Rats came in through KS Gaming Media's checklist, Bad Driver! through FinalBoss. Strangers & Freaks, secret encounters, yard sales, easter eggs and edition content live on separate category indexes (GTABase's Strangers list, Dexerto's easter-egg wiki, the weapons index, edition reward pages). No agent was told to read those, so nothing on them was checked.

**2. Its inclusion test was "can it be missed?", not "is it a one-time thing worth getting?"** The chapter notes show agents leaving content out on purpose: Ch04's Research section has a "Not missable, so no record" list, and Ch03's says "not time-limited". But the Data Spec already has a place for that content, `severity: soft`, shown as a NOTE. The owner's list is mostly NOTE-type content: UFO, Satan, the hat, and Wyman all stay available, but they give a permanent upgrade or a unique item, and he wants to know they exist. Because NOTE items are hidden by default, recording them doesn't clutter the default view.

**3. The sources share the same blind spot.** Missables articles leave out non-missable content by definition, so cross-checking two missables lists can never find it. Only a catalogue source, one that lists everything of a kind (every stranger, every unique weapon, every easter egg), shows what's absent.

**4. Free-roam triggers had no owner.** The model ties an item to the missions that open and close it. UFO Abduction, Defeat Satan, No Paws Clause and Capri Cops are triggered by a time and a place, not by a mission. Each chapter agent assumed they were someone else's. The sources don't even agree on the chapter: GTABase files UFO and Satan under Chapter 1 strangers, Dexerto says Chapter 2+. Content like this falls between chapter-scoped workers.

**5. There's no edition concept.** Every source used assumes the standard edition. Wyman's collection is Ultimate Edition only, and nothing in the schema or the research brief asked about editions.

**6. Guide names don't match the names players use.** "The furry mission" is No Paws Clause, "Arthur Morgan's hat" is the Genuine Cowboy Hat, "the Satan hellhole party" is Defeat Satan. Checking a list by name only works when there's an alias list to check against.

**7. Index pages were cut short.** Every index read in this sweep was truncated at about 40,000 characters, so the rest of each page came back as a model summary. The Strangers list took two fetches to read in full. A single-pass agent reading the same pages would have silently lost the end of the list.

## What changes

- **Inclusion rule** (now in [[GTA 6 Coverage Protocol]] and the Data Spec): record anything that can be missed, **plus** any one-time optional reward that's unique, whether or not it expires. That means unique weapon variants, vehicles you can't buy, clothing you can't buy, permanent stat upgrades, tattoos, trophies, and choice-locked rewards. Content that doesn't expire is `severity: soft` (NOTE). Still left out: automatic story rewards, shop stock, repeatable cash jobs, and scenery-only easter eggs.
- **Sweep by category, not just by chapter.** There's now a fixed list of catalogues to walk, and every entry on each one gets a disposition in [[GTA 6 Coverage Ledger]].
- **Aliases.** New notes list the names players use in `## Notes`, so the vault can be searched by them.
- **Editions.** Ultimate Edition content is marked in the name ("(Ultimate Edition)") for now. Adding a proper `edition` field is a follow-up, logged in the ledger.
- **Truncation.** Research briefs must ask for index pages to be read in parts until the end, and the report has to name the last entry it saw.

## Sources for this note

- GTABase: Strangers & Freaks list and walkthroughs for By Invitation Only, Steal the Gold Blammer, No Paws Clause, Defeat Satan, UFO Abduction, Peach!, and Tail the Security Van; Wyman's Classic Car Collection; Furry DW-9; weapons index.
- Dexerto: easter-egg index, Satan and UFO pages, weapons index, Smuggler Gorse 425.
- GamerGuides: Ultimate Edition rewards.
- AllThings.How: editions and the Vintage Vice City Pack.
- VGC and Beebom: Arthur Morgan's hat.
