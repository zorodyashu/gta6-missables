---
created: "2026-12-02T22:00"
type: note
tags: [gta6, research, coverage]
---

# GTA 6 Coverage Ledger

Every entry on every catalogue in [[GTA 6 Coverage Protocol]], with what was decided about it. A catalogue is covered when it has no `pending` rows. Dispositions: `in vault`, `added` (in this sweep), `out: <reason>`, `pending` (needs its detail page read), `ask` (needs the owner).

**Only content that can be lost reaches the tracker** (the owner, 2026-12-02). `added (vault only)` means the note exists with `tracker: false`: it's kept for reference but never shown.

## Status

| # | Catalogue | Index read to the end? | Entries | Pending | Last swept |
| --- | --- | --- | --- | --- | --- |
| C1 | Story missions | Yes (GTABase, 2026-12-04) | 109 | 0 | 2026-12-04 |
| C2 | Strangers & Freaks and other optional missions | Yes (GTABase, two parts, plus the Strangers index), plus GameSpot's 11 givers and a PowerPyx cross-check | 93 + 15 activities | 2 | 2026-12-04 |
| C3 | Secret encounters and easter eggs | Yes (Dexerto, 35, every entry page read 2026-12-04) | 35 | 0 | 2026-12-04 |
| C4 | Unique weapon variants | Yes, across 7 guides plus 24 GTABase weapon pages | ~130 | 0 | 2026-12-04 |
| C5 | Unique and gift vehicles | Yes (game-checklists standouts list, KeenGamer) | 281 standouts (GTABase) | 1 | 2026-12-04 |
| C6 | Clothing, masks, tattoos | Chapter 1–4 missables lists and meowdb (Chapter 5: no missables reported) | 9 | 0 (2 ask) | 2026-12-04 |
| C7 | Permanent stat upgrades | Yes (GTABase stat-boost article, gtaboss, Dexerto) | 15 | 0 | 2026-12-04 |
| C8 | Collectibles and Collections | Counts (GameLeap and PowerPyx) | 11 categories | 0 | 2026-12-04 |
| C9 | Trophies | Yes (GTABase, all 55; Neon Lights Media) | 55 | 0 | 2026-12-04 |
| C10 | Edition and pre-order content | Yes (GamerGuides, AllThings.How) | 20 | 0 | 2026-12-04 |
| C11 | Properties, garages, businesses | Yes (GTABase properties page) | 23 | 0 | 2026-12-04 |
| C12 | Random events | Yes (GTABase's random-events map, 560 locations, read to the end 2026-12-04; many are repeat sightings). Only rewarded or named events are logged so far | 5 | 0 | 2026-12-04 |
| C13 | 100% Completion checklist | Yes (Red Bull, all 35 requirements, 2026-12-04) | 35 | 0 | 2026-12-04 |
| C14 | Robberies, crime jobs and fences | Yes (GTABase Strangers and fence pages, PowerPyx, KeenGamer) | ~202 jobs in 6 types, plus ATM tips and 7 fences | 0 | 2026-12-04 |
| C15 | Missables articles | 46 of 58 new articles read (2026-12-05, 2026-12-11, 2026-12-15, 2026-12-20); 12 refused | ~650 entries | 0 | 2026-12-20 |

**Strangers & Freaks trophy** (8 strands needed). The strands that count are Kirk, Kyle, Yago, Pilot Pete, Papa Audacity, Alvan, Dr Merle and Freddie. Billy, Andy, Yasmani, Tyrone, Eddie Acosta and Shirley don't count. Strands stay open after the story once started, so the trophy itself isn't missable. Only a strand with a timed link (Yago's race) puts it at risk.

**Strand trophies:** Fair Game (Bret Vogel), The Lone Rider (Billy), Road to Rehabilitation (Andy), Supply & Demand (Randy), Spin On This! (Tyrone).

---

## C2 — Strangers & Freaks and other optional missions

Source: GTABase Strangers list, read in full in two parts. The last entry seen was "That's Where the Money Is…". Re-read in full on 2026-12-04: 93 entries (66 Strangers & Freaks, 27 other optional missions), the same last entry. Two entries are new since 2026-12-03 (Collect Tyrone's Gift, Tyrone's Robbery Tips).

**Backlog item 2 (2026-12-04):** every named side mission now has an `m-` note, whatever its disposition was. Each was checked against its own GTABase page for its unlock, rewards and anything that can close. Rows that said `out:` now say `added` with the reason kept in Notes. The no-giver entries (UFO Abduction, Defeat Satan, Manhunt, Mushroom Trip) are left to C3 as encounters (`ev-`), since they have no giver and no lead-in; see the hub's Open Questions.

### Strangers & Freaks

| Ch | Entry | Giver | Disposition | Notes |
| --- | --- | --- | --- | --- |
| 1 | Skunk Apeology 101 | Kirk | added: `m-skunk-apeology-101` | GTABase: night only, $1,000. No fail state; Kirk's strand stays open |
| 1 | Search for Tree Effigies | Kirk | added: `m-search-for-tree-effigies` | GTABase: find 3 effigies, no reward named, no fail state (2026-12-03) |
| 1 | Help Kirk Find Mr. Mangrove | Kirk | added: `m-help-kirk-find-mr-mangrove` | Reward is the Mister Mangrove Laird 350 (GTABase). Kirk's strand stays open. The ending choice changes the cash ($10,000 or nothing), not what you keep |
| 1 | Search the Dive Sites | Kenton Rees | added: `m-search-the-dive-sites` | GTABase: "nothing here is missable", finishable after the story. Outputlag agrees. Opens after Island Dreams, Jason only |
| 1 | The Final Flush | Dr Merle | added: `m-the-final-flush`, `d-final-flush-chamber` (impact none) | GTABase: QR poster start, night only; permanent max Stamina for one protagonist. Nothing missable; recorded for its decision |
| 1 | Retest Freddie's Defenses | Freddie | added: `m-retest-freddies-defenses`, `d-freddie-hurricane` (minor) | GTABase: $5,000 and hurricane weather either way; Stay costs relationship. No loss |
| 1 | Manhunt (Hyde Island) | — | added: `ms-island-poacher-ff-50` | GTABase: pick up the FF-50 before you leave the island, or you lose it. Single source. No giver: an encounter (C3), not an `m-` |
| 1 | Mushroom Trip | — | out of C2: encounter, see C3 | GTABase: permanent max Stamina and a tattoo, only for whoever eats the package. No giver and no lead-in, so it's an `ev-` under the every-event rule, not an `m-` |
| 2 | Scarlet Sun (Aura Reading) | Scarlet Sun | added: `m-scarlet-sun` | GTABase: nothing beyond about $30 from her tip jar. GTABase files it in Chapter 2 (this row said 1) |
| 2 | UFO Abduction | — | added (vault only): `ms-ufo-abduction` | Permanent Health/Stamina/Focus upgrade. Trophy The Truth Is Out There. Dexerto says Chapter 2+. No giver: an encounter (C3) |
| 2 | Defeat Satan | — | in vault: `ms-defeat-satan`, back on the tracker (`hard`, unverified) | The Comshot has to be picked up before you leave, and provoking the metalheads ruins it (GTABase). No giver: an encounter (C3) |
| 2 | Check Out McKittrick Farm | Kyle | in vault: `m-check-out-mckittrick-farm` | |
| 2 | Collect Chemicals for Kyle | Kyle | in vault: `m-collect-chemicals-for-kyle` | |
| 2 | Buddy? | Kyle | in vault: `m-buddy` | |
| 2 | Veteran Hunted | Bret Vogel | in vault: `m-veteran-hunted`, `ms-veteran-hunted` | |
| 2 | Bret's Hunting Decks | Bret Vogel | added: `m-brets-hunting-decks` | GTABase: decks stay available after the story. Rewards: camo outfit, SMS-01, a shirt, Bret's Rebel truck, Fair Game trophy |
| 2 | Steal Vehicles for Moses | Moses | added: `m-steal-vehicles-for-moses`; reward in `ms-moses-sultan` | After Daily Driver; six cars, $18,610. No deadline stated |
| 2 | Collect Moses' Gift | Moses | added: `m-collect-moses-gift`; reward in `ms-moses-sultan` | Moses texts a couple of days after the sixth car |
| 2 | Gellhorn's Missing Tourists | Alvan West | in vault: `m-gellhorns-missing-tourists` | |
| 2 | Missing Persons | Alvan West | added: `m-missing-persons`; decision `d-missing-tourists-warehouse` | GTABase: arriving together ends it at once; the relationship boost is solo only. The decision note still points at `m-gellhorns-missing-tourists` |
| 2 | Wyman's Classic Car Collection (Ultimate Edition) | Wyman | added: `m-wymans-classic-car-collection` (missable), warning `ms-wymans-classic-cars` | Reported close from about Chapter 4, unconfirmed |
| 3 | Join a Street Race | Yago | added: `m-join-a-street-race` | After Dealer's Choice, Manuel's text. Up to $3,000. Leads to the timed Race Against Yago |
| 3 | Bumper to Bumper | Yago | added: `m-bumper-to-bumper` | A few days after the first race. $500. `m-race-against-yago` now requires it |
| 3 | Brother to Brother | Yago | in vault: `m-brother-to-brother` | |
| 3 | Mall Rats | Billy | in vault: `m-mall-rats` | |
| 3 | The Impaler | Billy | added: `m-the-impaler` | GTABase: no reward, no fail state |
| 3 | Hometown Heroes | Billy | added: `m-hometown-heroes` | GTABase: $10,000 and The Lone Rider trophy; ends Billy's strand |
| 3 | Climbing the Cellerichain | Andy | added: `m-climbing-the-cellerichain`, `d-cellerichain-package` (impact none) | GTABase: Pure Manifestick, Cellerica Cap. Nothing missable; recorded for its decision |
| 3 | Pay the Cellerica Fee | Andy | added: `m-pay-the-cellerica-fee` | GTABase: a $5,000 payment, refunded in Puff Puff Pass |
| 3 | Peach! | Andy | added: `m-peach` | GTABase: a Cloud Manifestick from Cecilia (this row said no reward). The vape-stick choices don't change the strand |
| 3 | Read the Label | Andy | added: `m-read-the-label` | GTABase: $1,800 |
| 3 | Puff Puff Pass | Andy | added: `m-puff-puff-pass` | GTABase: $10,000 plus the $5,000 fee back, Road to Rehabilitation trophy. Lucia's refusal is scripted, not a choice |
| 3 | Yasmani's ATM Jobs | Yasmani | added: `m-yasmanis-atm-jobs` (missable), warning `ms-yasmanis-atm-jobs` | Was out as a repeatable cash job. GTABase and PowerPyx: the three marked ATMs are only full for one in-game day. Needs Jewelry Jobs and Credit Check |
| 3 | Yasmani's Payday Loans Jobs | Yasmani | added: `m-yasmanis-payday-loans-jobs` | Was out as a repeatable cash job. Two of the 7 payday loan stores (C14). No deadline (GTABase, KeenGamer) |
| 3 | Steal the Gold Blammer | Yasmani | in vault: `m-steal-the-gold-blammer`, `ms-gold-blammer` | $15,000, lost if That's Where the Money Is… comes first. `requires` now includes Credit Check, and the close points at `m-thats-where-the-money-is` |
| 4 | Tail the Security Van | Yasmani | added: `m-tail-the-security-van` | Needs That's Where the Money Is…, so it's Chapter 4 (GTABase lists Chapter 3). Vault tips are rebought, so not missable. Trophies A Classic Blitz Play and Maximum Withdrawal aren't missable |
| 3 | Randy's Wish List | Randy | added: `m-randys-wish-list` | GTABase: 15 cars for cash, Capital Offense trophy tip. One Furia only appears in Chapter 4. No deadline stated |
| 3 | Dale Mamba | Randy | added: `m-dale-mamba` | GTABase: $12,110, unlocks registering and selling cars. No Chapter 4 deadline stated |
| 3 | Mansion Thrax | Randy | added: `m-mansion-thrax` | GTABase: $31,510. No Chapter 4 deadline stated |
| 3 | Delivery Day | Randy | added: `m-delivery-day` | GTABase: $25,000, Supply & Demand trophy. You pick the Mamba or the Thrax to drive; no effect stated, so no decision record |
| 3 | Collect the Tempesta | Randy | added: `m-collect-the-tempesta` | GTABase: Raul's Tempesta and the Domestic Timbers garage, collected after Delivery Day. Strand stays open |
| 3 | Capri Cops (By Invitation Only) | — | added: `m-capri-cops`, `ms-cpd-moreland-850`, `d-capri-cops-trainee` | Single source |
| 3 | Take Out Kitty Litter | Tyrone | added: `m-take-out-kitty-litter` | GTABase: 13 labs at $2,000–$2,500, can be done after the story |
| 3 | Spin On This | Tyrone | added: `m-spin-on-this` | GTABase: $10,000 and the Spin On This! trophy. Ends Tyrone's strand |
| 3 | Collect Tyrone's Gift | Tyrone | added: `m-collect-tyrones-gift` | New on GTABase's list. Jason collects Tyrone's W-10 (gold SMG) after Spin On This. No item note yet (C4) |
| 3 | Tyrone's Robbery Tips | Tyrone | added: `m-tyrones-robbery-tips` | New on GTABase's list. Four drug-stash targets after the gift. No deadline stated |
| 3 | Dunk's Robbery Tips | Dunk | added: `m-dunks-robbery-tips` | GTABase: three stashes sold to Dunk (~$2,160 for two). No deadline stated |
| 3 | Bring Out the Chimp | Noah | added: `m-bring-out-the-chimp` | GTABase: starts at the Dodos Rising protest south of VCIA (GameSpot: "Check out the protest"). No reward stated. `m-twin-flames` now requires it |
| 3 | Sisters of the Sea | Rosebud | added: `m-sisters-of-the-sea` | GTABase: you keep a healing crystal, no cash. No fail state. `m-twin-flames` now requires it |
| 3 | Twin Flames | Tyler | added: `m-twin-flames`, `d-twin-flames-steve` (major) | GTABase: Help Steve or Follow Tyler decides who dies. No reward stated |
| 3 | Dodo, Rise! | Yvonne | added: `m-dodo-rise` | GTABase: $5,000 sent afterwards. Lucia leads, Jason joins later |
| 3 | President Russo's Bunkers | Jose Bermudez | added: `m-president-russos-bunkers`; `ms-cold-war-556` (disputed, unverified) | GTABase lists the Cold War 556, Russo's 1922 and the Ridgway tank and says "don't forget" the rifle, without calling it missable; Rosenberry Rooms says it can't be got again. Shown under the disagreement rule. `m-project-rumba` now requires it |
| 3 | Project Rumba (Brainwashing) | Jose Bermudez | added: `m-project-rumba`, `ms-brainwasher-1922` | The pistol by the TV is flagged Missable (GTABase, single source) |
| 3 | Maritime Disputes | Kenton Rees | added: `m-maritime-disputes` | GTABase: unlocks Kenton's last two dive sites, trophy This Was No Boat Accident. Jason only |
| 3 | No Paws Clause | Chase | added: `m-no-paws-clause`, `d-no-paws-clause-reward`, `ms-furry-dw-9` | |
| 3 | The Unknown Stuntman | Papa Audacity | added: `m-the-unknown-stuntman` | GTABase: no reward. Starts from the stunt poster in the Bayside lobby. The strand counts toward Strangers & Freaks and can't be split between Jason and Lucia |
| 3 | Trial by Tire | Papa Audacity | added: `m-trial-by-tire` | GTABase: no reward |
| 3 | Quit Your Job, Sell Your House | Papa Audacity | added: `m-quit-your-job-sell-your-house` | GTABase: the AudaCity Sandking (keep it or sell it for over $10,000). Both protagonists needed |
| 3 | AudaCity Stunts | Papa Audacity | added: `m-audacity-stunts` | GTABase: seven stunts, no reward. Separate from the 250 Cunning Stunts |
| 3 | Catching a Whale | Papa Audacity | added: `m-catching-a-whale` | GTABase: no cash reward |
| 3 | The Audacity | Papa Audacity | added: `m-the-audacity`, `ms-dacitycoin-sale` (unverified) | GTABase: about $25,000 in DacityCoin, worthless if not sold before the final jump |
| 4 | The Last Mile: Passing the Torch | Pilot Pete | in vault: `m-the-last-mile-passing-the-torch` | |
| 4 | The Last Mile: Backseat Pilot | Pilot Pete | added: `m-the-last-mile-backseat-pilot` | GTABase: $20,000 for all seven drops within two in-game hours; skipped drops just pay less. No Chapter 4 deadline stated |
| 4 | Pete's Deliveries: Southpoint Airfield | Pilot Pete | added: `m-petes-deliveries-southpoint-airfield` | GTABase: $20,000 if all seven drops are made by 20:00 |
| 4 | Pete's Deliveries: Avery Allen & Co. | Pilot Pete | added: `m-petes-deliveries-avery-allen-co` | GTABase: $20,000 if all seven drops are made by 14:00 |
| 4 | Deliver Packages | Pilot Pete | added: `m-deliver-packages` | GTABase: $20,000 if all seven drops are made by 08:00; completes Pete's strand for Strangers & Freaks |

### GameSpot's 11 Strangers & Freaks givers (2026-12-03)

Source: GameSpot, "All Missable Missions In GTA 6 And How To Start Them" (25 November 2026), read to the end. It lists givers, not missions, and says that in "some cases" you miss a questline if you don't find its giver within the right chapter. It names only Shirley as definitely lost (after Chapter 1). Its strand list leaves out Dr Merle and Freddie.

| Giver | Disposition |
| --- | --- |
| Shirley | in vault: `ms-shirleys-rum`, `ms-steal-the-scooter`. GameSpot added as a source |
| Kirk | out: not missable (C2). Starts from a flyer or his roadside truck in Grassrivers (GameSpot); GTABase says the flyer at Skeeter's bar |
| Billy | in vault: `ms-thrillbillies`, `m-mall-rats`. Starts via Wyman at the motel in Chapter 2, ends in Chapter 3. GameSpot added as a source |
| Kyle McKittrick | in vault: `m-check-out-mckittrick-farm`, `m-collect-chemicals-for-kyle`, `m-buddy` |
| Bret Vogel | in vault: `ms-veteran-hunted` (vault only); decks out (C2) |
| Andy | added: `m-climbing-the-cellerichain`, `d-cellerichain-package`; the rest out (C2) |
| Papa Audacity | added: `ms-dacitycoin-sale`; the rest out (C2) |
| Yago | in vault: `ms-race-against-yago`, `m-brother-to-brother` |
| Protesters (Dodos Rising) | added: `m-twin-flames`, `d-twin-flames-steve`; the rest out (C2) |
| Pilot Pete | in vault: `m-the-last-mile-passing-the-torch`; delivery jobs out: performance pay (C2) |
| Eddie Acosta | in vault: `m-attend-eddie-acostas-party`. GameSpot added as a source (sides with Game Rant that it's missable) |

### Other optional missions

| Ch | Entry | Disposition | Notes |
| --- | --- | --- | --- |
| 1 | Get Shirley's Rum | in vault: `m-get-shirleys-rum`, `ms-shirleys-rum` | Order 75 confirmed: PowerPyx lists it right after Pipework |
| 1 | Steal the Scooter | in vault: `m-steal-the-scooter`, `ms-steal-the-scooter` | Order 76 confirmed (PowerPyx) |
| 1 | Pick Up Groceries | in vault: `ms-homecoming-groceries` | An errand inside Coming Home, so `ms-` only (Data Spec, Where does it go?). See the hub's Open Questions |
| 1 | Buy Flowers | in vault: `ms-flowers-for-lucia` | Errand, as above |
| 1 | Buy Lucia a Necklace | in vault: `ms-lucias-necklace` | Errand, as above |
| 1 | Get The Chop | in vault: `ms-homecoming-haircut` | Errand, as above |
| 1 | Get Lucia's Clothes | in vault: `ms-lucias-clothes` | Errand, as above |
| 1 | Catch a Bigger Fish | added: `m-catch-a-bigger-fish` | GTABase: Cal's challenge stays active after Chapter 1 (Jason only, after Feng Shui). Not missable |
| 1 | Meditate with Lucia | in vault: `ms-balcony-meditation` | Errand, as above |
| 1 | Find the Lost Drugs | in vault: `m-find-the-lost-drugs`, `ms-find-the-lost-drugs` | Order moved 145 → 165 (PowerPyx lists it after Save for the Future) |
| 1 | Clock Out | in vault: `m-clock-out`, `ms-clock-out` | Order 175 confirmed (PowerPyx: after Day Release) |
| 1 | Ring the Bell! | in vault: `m-ring-the-bell`, `ms-ring-the-bell` | Not on PowerPyx's list; order 176 kept |
| 1 | Donnie's Lost Drugs | added: `m-donnies-lost-drugs` | **A separate mission** (2026-12-04): a dive to a sunken boat off Key Lento after Swamped, $1,200 at Brian's Lockup (GTABase, PowerPyx, Of Zen and Computing). The 2026-12-03 merge with Find the Lost Drugs was wrong. No source says it can be missed |
| 2 | Pick Up a Gun | added: `m-pick-up-a-gun` | Was out as a story step. GTABase: a standalone optional mission after Girls' Trip that counts toward the 100 optional tasks |
| 2 | Thrillbillies | in vault: `m-thrillbillies`, `ms-thrillbillies` | Order 155 confirmed (PowerPyx: first job after Coffee Break) |
| 2 | Twist Wrist, Smash, Grab | in vault: `m-twist-wrist-smash-grab`, `ms-twist-wrist-smash-grab` | Order 156 confirmed (PowerPyx) |
| 2 | Hit Avery Pawn | in vault: `m-hit-avery-pawn`, `ms-hit-avery-pawn` | Order 157 confirmed (PowerPyx) |
| 2 | Hit Kingpin Bowling | added: `m-hit-kingpin-bowling`; `ms-lets-go-bowling` (vault only) | Respawns in Chapter 3, so not missable |
| 2 | Impounded Vehicle | in vault: `m-impounded-vehicle`, `ms-impounded-vehicle` | Order 158 → 159 to fit Hit Kingpin Bowling before it (PowerPyx's order) |
| 2 | Veteran Hunted | see Strangers & Freaks | Order 159 → 165: PowerPyx lists it after Prepare for Vice City |
| 3 | Get Your Wheels | added: `m-get-your-wheels` | Was out as a story step. GTABase: a standalone optional mission, added on moving into Bayside after Dealer's Choice |
| 3 | Race Against Yago | in vault: `m-race-against-yago`, `ms-race-against-yago` | `requires` now `[m-bumper-to-bumper]`. Order 134 → 225 (PowerPyx: after Ride or Die); Brother to Brother 135 → 255 to stay after it |
| 3 | Pick Up Shayna | in vault: `m-this-is-a-free-call-from` | |
| 4 | Pool Day | in vault: `m-pool-day` | Fail-state check (2026-12-04): GTABase now calls it missable and time-sensitive, but story missions need it, so it can't be skipped. No warning; flagged for the owner |
| 4 | Attend Eddie Acosta's Party | in vault: `m-attend-eddie-acostas-party`, warning added: `ms-attend-eddie-acostas-party` | Fail-state check (2026-12-04): GTABase (page now loads) says time-sensitive, playable at one point only, close not named. Window set to close at Sunset as the latest point; unverified |
| 4 | It's a Date! | in vault: `m-its-a-date`, `ms-its-a-date` | Order 55 confirmed (PowerPyx: after Heavy Lifting) |
| 4 | Bad Driver! | in vault: `m-bad-driver`, `ms-bad-driver` | Lead-in: The Droid Guy says Andrea calls; GTABase, PowerPyx and MagicGameWorld don't say call or text. `trigger: phone-call` kept |
| 4 | That's Where the Money Is… | added: `m-thats-where-the-money-is` | Was out as repeatable. A named mission after VCIA Takedown; the vaults stay open after it (VICE, GTABase). Not missable itself, but finishing it first can skip Steal the Gold Blammer |

**PowerPyx-only names (2026-12-04).** PowerPyx's all-missions index (https://www.powerpyx.com/?p=367985, read to the end, last entry "Scarlet Sun") lists a few side entries GTABase doesn't:

| Entry | Disposition | Notes |
| --- | --- | --- |
| Check in with Kenton | in vault: part of `m-search-the-dive-sites` | GTABase treats it as a scene in that strand |
| Steal the Coquette D10 (Randy) | in vault: part of `m-randys-wish-list` (2026-12-07) | A guarded Wish List pickup: the gold Coquette D10 at Chatfield Storage & Logistics on Waxman Island, delivered to Randy for about $8,500 plus a condition bonus. games.gg and gtaboom call it a Wish List entry (its map card is named "Steal the Coquette D10"); PowerPyx's walkthrough calls it a Chapter 4 Randy job after some deliveries. Cash only, the car goes to Randy, and no site says it can close, so no note of its own. The Chapter 4 timing is for the Wish List note |
| Yasmani's Bank Jobs | added: `m-yasmanis-bank-jobs`, `ms-yasmanis-bank-jobs` (2026-12-07) | A paid Chapter 4 tip from Yasmani for small banks, safe codes included (PowerPyx walkthrough, games.gg). Not Tail the Security Van (a later job in the strand) and not the free-roam bank jobs (C14). Both sites say finishing That's Where the Money Is… first may skip it, like the Gold Blammer, so it gets a warning; nothing completion-related is lost |

Both PowerPyx walkthroughs were read on 2026-12-07: https://www.powerpyx.com/gta-6-steal-the-coquette-d10-walkthrough/ and https://www.powerpyx.com/gta-6-yasmanis-bank-jobs-walkthrough/.

### Side-mission fail-state check (2026-12-04)

Every side-mission `m-` without its own warning `ms-` was checked (73 notes) for the owner's six ways to lose one: failing it, killing or angering the giver, ignoring or driving past the start, steps out of order, a wrong action inside it, or a story point. Each note's `## Research` now has a `- Fail state (2026-12-04):` line. Sources: each mission's GTABase page (all 73 where one exists), PowerPyx walkthroughs for 20, PowerPyx's strand list, GTABase's Strangers index, and the missables guides from game-checklists, FandomWire, XboxPlay, Gameriv and meowdb (none of their comment sections had reports).

- **The general rule holds:** GTABase's Strangers index says a started strand stays open after the story; PowerPyx's strand list says the same for every strand it doesn't mark missable. No page says killing a giver outside a mission ends a strand, and no page says what failing a side mission does (the GTA convention is a retry, but no source states it).
- **New warning:** `ms-attend-eddie-acostas-party` (time-sensitive per GTABase).
- **Losses already warned elsewhere, no new record:** No Paws Clause (`ms-furry-dw-9`), Missing Persons (`d-missing-tourists-warehouse`), Buddy? (`d-kyle-buddy-ending`), and the left-behind items in Capri Cops, Collect Chemicals for Kyle, President Russo's Bunkers, Project Rumba, The Audacity and Passing the Torch. Brother to Brother and Billy's Chapter 3 missions hang on `ms-race-against-yago` and the disputed `ms-thrillbillies` close.
- **Sources silent** (no page says whether they stay open after the story): Donnie's Lost Drugs (its sale point, Brian's Lockup, closes after Chapter 1), Pick Up a Gun, Get Your Wheels, Hit Avery Pawn, Impounded Vehicle, Dre'Quan's Gift.

### Activities (GTABase Activities guide)

Base jumping, basketball, boxing, fishing, gym, hunting, kayaking, mini golf, off-road races, pool, scuba diving, sea races, shooting range, street races, and wrestling: **out: repeatable activity**. Check any activity trophies under C9. A single entry (one race, one pool opponent) gets an `ms-` only if a source says it can close or it has a unique reward (per the owner, 2026-12-04); the rest are counted in C13.

---

## C3 — Secret encounters and easter eggs

Source: Dexerto easter-egg index (35 entries). The index gives names only, with no rewards. On 2026-12-04 every pending entry's own Dexerto page was read. Interactive scenes became `ev-` notes; things you only look at are `out: scenery`.

| Entry | Disposition | Notes |
| --- | --- | --- |
| Arthur Morgan's hat | added (vault only): `ms-arthur-morgan-hat` | |
| Satan | added (vault only): `ev-defeat-satan`, `ms-defeat-satan` (lookout) | 2026-12-04: the shotgun can be left behind and provoking the hosts "ruins" it (GTABase). Sources silent on repeats. GTABase's "Satanic Lunatic" is a different event (C12) |
| UFO | added (vault only): `ms-ufo-abduction` | 2026-12-04: can't be lost (try another night; egg-room failures restart). No `ev-` |
| UFO house | added (vault only): `ev-ufo-house` | Rooftop chair after 2 AM in Ambrosia. No items. Dexerto says it gives The Truth Is Out There, which the vault credits to UFO Abduction (2026-12-04) |
| Hyde Island hunt | added: `ev-manhunt-hyde-island`, `ms-island-poacher-ff-50` (lookout, permanent) | Same as Manhunt (C2). The rifle is lost if you leave without it (GTABase, game-checklists) |
| Mushroom | out: not missable | Same as Mushroom Trip (C2). Rechecked 2026-12-04: no loss stated (GTABase list). Item: `ms-mushroom-trip-stamina` |
| Skunk Ape | out: not missable | Kirk's strand (C2). GTABase: starts from a flyer at Skeeter's bar in Hamlet; night only; $1,000 |
| "Don't Flush" QR code | in vault: `m-the-final-flush` | The QR poster starts Dr Merle's mission (C2, 2026-12-03) |
| Tommy Vercetti | added (vault only): `ev-vice-city-portal`, `ms-tommy-vercetti-shirt`, `ms-vice-city-portal-bike` | Substation puzzle to a portal at Turtle Head (Dexerto, KeenGamer). Failing only resets it. Bike name differs between the two |
| Final Fantasy 7 shoes | out: scenery | A Snapmatic ad that turns up at random. No item to get (Dexerto) |
| Super Mario Bros | added (vault only): `ev-super-mario-block`, `ms-j-and-l-baseball-caps` | Paper mill block drops J and L caps, plus $400 (Dexerto, KeenGamer) |
| Haunted Car | added (vault only): `ev-haunted-car` | Night ghost encounter. No item; the car later explodes (Dexerto) |
| Christine | out: not an event | A Standout car (Albany Driveshaft Devanity) parked in a farmhouse garage, North Leonard County (Dexerto). Logged under C5 (2026-12-07) |
| Paul Walker's Mitsubishi Eclipse | out: not an event | A Maibatsu '97 Penumbra FF locked in a Vespucci Island villa garage; steal it and register it for $6,750 (Dexerto). Logged under C5 (2026-12-07) |
| Dominic Toretto / Fast and Furious | out: not an event | A Declasse '74 Vamos in a west Capri garage; break in and register it (Dexerto). Logged under C5 (2026-12-07) |
| Ghost Ship | out: not missable | Gives the Cursed Knife (GTABase, Dexerto). The only condition is time of day (dive at 1:30 AM). 2026-12-04: holdtoreset says a missed ship "sails by again" the next night, from Chapter 1. Knife logged as `ms-cursed-knife` (`missable: false`) |
| Braithwaite Manor | out: scenery | A dog house in Capri. The Collectible Card on its roof is a C8 collectible |
| Dexter | out: scenery | Set dressing in Washington Island and Key Lento. The knife and $68 are loose pickups |
| Driscoll Tower | out: scenery | An open tower to climb. The parachute and card on the roof are pickups |
| Easter egg nest | added (vault only): `ev-easter-egg-nest` | Throw an egg off a Bluegrass radio tower for a hidden scene. No reward |
| Giant Crab | added (vault only): `ev-giant-crab`, `ms-crabshack-vf5` | Scripted ambush at the Gullet Marsh outpost. The Crabshack VF5 is a pickup in the outpost's locked boathouse (Dexerto, KeenGamer, GamesFuze, 2026-12-07), not Illegal Operations stock |
| Immortal Man | added (vault only): `ev-immortal-man` | Hostile man on a Key Lento deck. No reward |
| Jet Ski Dog | added (vault only): `ev-jet-ski-dog` | Cool Dog drops a wallet (about $1,218). No item. 2026-12-04: Dexerto's NPC page says the ride happens once, but only cash is at stake; the Cool Glasses are at the dogs' night camp |
| Kraken | out: scenery | Static model on a sunken ship. No interaction or reward |
| Looney Tunes | out: scenery | A painted wall in the Vice Decor District. No reward |
| Marbelle Hotel / Silent Hill | added (vault only): `ev-marbelle-hotel` | Scripted horror scene. The safe gives cash, a watch and a comic card. No unique item |
| Merman | added (vault only): `ev-merman` | Shoeless Keys island encounter. No reward |
| Pennywise | added (vault only): `ev-pennywise-elevator` | Elevator jump scare in the Haymarket. No reward |
| Pet Sematary | out: scenery | A hidden cemetery. Scanning it gives a C8 Curiosity collectible |
| Red Hulk | in vault: Kyle's strand (`m-buddy` and later missions, C2) | Dexerto ties it to Kyle McKittrick's last Strangers mission. Not a separate event |
| Robot doll warehouse | added (vault only): `ev-robot-doll-warehouse` | Night fight with animatronic dolls, as Jason. Gives a collectible card. 2026-12-04: Dexerto's NPC page is also silent on leaving it, so `missable: false` and no `ms-` (open question) |
| Scarface | added (vault only): `ev-scarface-motel`, `ms-little-friend-w-10` | Sunlite Motel scene, 12 PM to 1 PM. Little Friend W-10 plus cash and drugs. 2026-12-04: holdtoreset agrees and is silent on leaving the gun, so `missable: false` stands |
| Self-aware NPC | out: scenery | A conspiracy board in a Belville garage. No trigger or reward |
| SpongeBob's house | out: scenery | A pineapple bus stop. No interaction |
| Teenage Mutant Ninja Turtles | out: scenery | A night-time view at a Millport water plant. The scan is a C8 Curiosity, plus a card |

**Scenery check (2026-12-04 events sweep):** the ten `out: scenery` rows give nothing unique. The only things at them are loose pickups that stay put (a knife and $68, a parachute, collectible cards) or C8 Curiosity scans, none tied to a scene that can fail. **Under the owner's event rule, 14 existing `ev-` notes hold nothing that can be lost:** nine with no item (`ev-easter-egg-nest`, `ev-giant-crab`, `ev-haunted-car`, `ev-immortal-man`, `ev-jet-ski-dog`, `ev-marbelle-hotel`, `ev-merman`, `ev-pennywise-elevator`, `ev-ufo-house`) and five whose items stay or recur (`ev-dumpster-lawyer`, `ev-super-mario-block`, `ev-vice-city-portal`, `ev-scarface-motel`, `ev-robot-doll-warehouse`; the last two hang on open questions). They were kept, not retired; retiring them is the owner's call.

---

## C4 — Unique weapon variants

Sources: meowdb (87 listed), Stealthy Gaming, Rosenberry Rooms (74, with a missable column), AltChar (102), games.gg, The Game Haus, FinalBoss, Beebom (legendary weapons, and Chapter 2–4 missables), Ofzen & Computing (Chapter 1 and 3 missables), and 24 individual GTABase weapon pages. The guides count 102 to 130 variants. FinalBoss says unique variants have their own collection. No source says they count toward 100% or a trophy.

### Tied to a one-time moment (shown in the tracker)

| Weapon | Where | Closes | Record | Sources |
| --- | --- | --- | --- | --- |
| Donnie's H&L .38 | Donnie's trunk, Don Gone (Ch1) | When the car is destroyed | `ms-donnies-hl-38` | Stealthy, Rosenberry, KS, Beebom, FinalBoss |
| Monty's 1992 | Photo room floor, The Missing Link (Ch3) | Leaving the room | `ms-montys-1992-pistol` | Beebom, Ofzen, GTABase |
| Gil's Kalinga .50 | Practice safe, Safe Word (Ch3) | End of the practice | `ms-gils-kalinga-50` | Beebom, Ofzen, The Game Haus |
| Francisco's LMG 6 | By the crashed truck, VCIA Takedown (Ch4) | Getting in the van | `ms-franciscos-lmg-6` | Beebom, The Game Haus |
| Pete's KZ-59 | Hangar back room, Passing the Torch (Ch4) | Boarding the plane | `ms-petes-kz-59` | Beebom, The Game Haus |
| Furry DW-9 | No Paws Clause (Ch3+): random encounter, then a gun-or-cash choice | Chase shot, or taking the cash | `ms-furry-dw-9` | GTABase (two pages) |
| CPD Moreland 850 | Police car trunk, Capri Cops (Ch3+) | Leaving without it | `ms-cpd-moreland-850` (unverified) | GTABase only (two pages, flagged Missable) |
| DWNPLY's K17 | Club storage room, Headliners (Ch4) | Leaving the club. A replay reportedly works | `ms-dwnplys-k17` (unverified) | GTABase only (flagged Missable) |
| Brainwasher 1922 | Next to the TV, Project Rumba (Ch3) | Leaving the room | `ms-brainwasher-1922` (unverified) | GTABase only (flagged Missable) |

### Contested or unresolved (all settled)

| Weapon | Question |
| --- | --- |
| Cold War 556 | Settled 2026-12-03: added as `ms-cold-war-556`, disputed and unverified (see C2 President Russo's Bunkers) |
| Killtelligence SM-69 | Settled 2026-12-04: out, strand reward. Given by Bret in Veteran Hunted. Beebom and Ofzen list it among Chapter 3 missables, but Ofzen calls it a "soft loss" that only matters if the job wasn't done earlier. GTABase (weapon page) gives no deadline, and PowerPyx's 100% guide says Bret's questline stays available after the story. `ms-veteran-hunted` stays vault-only |
| EJ's K17 | Settled 2026-12-04: in vault, noted on `ms-twist-wrist-smash-grab`. GTABase (weapon page, reread) says it lies by EJ's body in Manifest Canyon once that job is done, and doesn't call it missable. It's lost only if the job is, so the job's record carries the warning |
| Island Poacher FF-50 | Settled: lost if you leave the island without it (GTABase). Added: `ms-island-poacher-ff-50` |
| Hunter's Laird 350 | Settled 2026-12-04: added as `ms-hunters-laird-350` (lookout, unverified). The owner got it in-game; holdtoreset says refusing to help lets the injured hunter bleed out. No site says whether the event comes back |
| Midlife Crisis VF5 | Settled 2026-12-04: added as `ms-midlife-crisis-vf5` (lookout, unverified), logged like the Hunter's Laird 350. GTABase (reread): a weapon case in the bikers' van during a night-time drug-plane landing at a Kelly County airstrip. No source says whether it recurs. The drug plane event needs an `ev-` (events sweep) |
| Raul's Heist 556 | Settled 2026-12-04: out, probably another name for Raul's CQB 556 (automatic story reward, below). GTABase's Heist 556 page (reread) still gives no way to get it, only that it came from Raul's yacht armory; GameTrek's weapons index lists only the CQB 556. Reopen if a source shows a separate pickup |
| Candy Suxxx Bat | Settled 2026-12-04: added as `ms-candy-suxxx-bat` (unverified). GTABase and gtaboss: a world pickup at Gil Reynolds's mansion in Peacock Estates. allthings.how's Safe Word walkthrough: that mansion, behind a guarded gate, is where Safe Word goes. No source says it can be entered later, so it's shown with Safe Word as the deadline |

### Not missable (out)

| Group | Weapons | Reason |
| --- | --- | --- |
| Automatic story rewards | Bae-Luxe's Bat (Cooties), Bae-Luxe's W-10 and Roxy's W-10 (Photo/Shoot), Raul's CQB 556 (given from Raul's locker in Sunset) | Can't be missed |
| Strand rewards (strands stay open) | Mister Mangrove Laird 350 (Kirk), Tyrone's W-10 (all of Tyrone's missions), and formerly the Hellspawn Comshot 12 | Not missable. The Comshot moved to `ms-defeat-satan`, back on the tracker |
| Available after the story | Raul's 1922 (Raul's garage in Stockyard, Ch5 and after), Brian's 1922 (Hamlet garage, after the story) | Not missable |
| Repeatable Illegal Operations (Rosenberry says hideouts can be cleared again; meowdb says the weapon locker returns them) | Gutterball Moreland 850, Kingfishers W-22, Kingfishers Akulus, Kingfishers Laird 350, Scrapper VF5C, Quarter Mile ES9, Zodiac Nipper .38, Chromium W-10, GRX 556, Kingpin Heathen, Guardia Brothers FRA and VF5, San4San K17 / KZ-59 / Gorse 425, Kolt & Associates 556 and Vatra, Marabunta Grande KZ-59 and Type 9, Chronic Vatra, PTT Youngin$ K17, Eris Fresh DSG, Hostile Super400, Final Chapter KVGA-12 and Shortstraw, Throttler Verro, Ride Free H&L .38, Clunker 556, La Polilla Negra KZ-59 | Can be repeated |
| Shop stock | Mahi Nipper .38, Nite Raptor K17, Sand Storm ES9, The Silver 1922, Honky Tonk Mustang .357, Iron & Oak WCR-1, Jack Sheepe H&L .38 (Beebom lists it "before Ch4 ends", but it's a shop item), Dazzler DW-9, Moneymaker W-10, Neon Sunset Type 9, Pocketblast DSG, Spangled Vatra, Backdoor Hobo, Bruiser Super400, Darknite Drifter, Nitepower AZ1200, Watcher Pro Moreland 850, Woodhatch Longshot, Fincredible Laird 350, Little Cuba Hind, Mossy Mediator, Nightmare KZ-59 (unlocked by golds at Rodgers Ranch), Shack Attack W-14, Star Spangled 556, Vice City Heathen, Firebreak SM-69, Basher Gorse 425 | Can be bought any time |
| World pickups that stay put | Assassin Nipper .38, Smuggler Gorse 425, Drug Mule KZ-59, Unpacked Comshot 12, Gun Nut SMS-01, Black Eagle Import Kalinga and M306 TMR, Russo's 1922, Stoner K17 MCD, The Guardian ES18, Turnt Nipper .38, Cargo H&L .38, Couch Potato Mustang .357, Lyle's H&L .38, Swamp Bait Akulus, Conspiracist Type 9, Double Cross Vatra, Dirty Drifter, Marabunta Grande Hobo, Cockroach Xtreme 556, Cruel Huntsman's SM-69, Twin's Laird 350 (the Hunter's Laird 350 was listed here by mistake: it comes from the hunters' random event, `ms-hunters-laird-350`), Redneck W-22, Martha's / Money Bag / Deadringer 1922, The Patriarch DRX, Convict Kalinga .50, Little Friend W-10, Mercenary LMG 6, FIB SM-69, Internal Affairs FF-SR, IAA SMS-01, Copperheads W-14 (needs the Ch3 cutting tool), Low Point Nipper .38, Cursed Knife (Ghost Ship), knives and bats | Not missable |
| Dumpster Lawyer gift | Dumpster K17 MCD | A random encounter that recurs in dumpsters around Vice City. Not called missable |
| Edition | Duval Signature ES9, Caminos Signature K17, Hawk & Little Morgan | Ultimate Edition |

**Note:** Beebom's legendary-weapons page says picked-up unique weapons are permanently added to your loadout and come back from Ammu-Nation after death or arrest. So the only way to lose one is never picking it up.

---

## C5 — Unique and gift vehicles (2026-12-04)

Sources: game-checklists' standout checklist (https://game-checklists.com/gta6/standout-vehicles-checklist/, read to the end: 268 numbered entries, last "Bravado Interdimensional Youga", plus Wyman's 6 and a few unnumbered rewards), KeenGamer's standout guide (https://www.keengamer.com/articles/guides/gta-6-standout-vehicles-how-to-find-register-and-respawn-rare-cars/), and the mission pages cited on each note. Dexerto's standout index and location pages only loaded their menus; alcasthq and metaforge refused (403).

**How standouts work** (KeenGamer, game-checklists agree): 281 standouts in 25 sets (271 base game, 9 Ultimate Edition, 1 GTA+). They never drive in traffic. One at a fixed spot comes back to it a day or two after you take, wreck or sell it, so those can't be missed. Story and gift standouts have no spawn point: wrecked or sold before they're registered, they're gone. Registering needs a free garage slot and a fee (Moses from Chapter 2, Pay 'n' Spray from Chapter 3); boats can't be registered. That's why every gift vehicle below gets `garage`.

**Counts, no notes:** of game-checklists' 268 numbered entries, all but about 10 sit at fixed spots (its map marks 243 locations): houses, garages, docks, helipads. About 18 of those are inside shipping containers or lockups, and about 13 are held at gang hideouts, operations or compounds (they come back when the hideout resets; KeenGamer). All out: they respawn. Base models (277, 200 to scan for 100%) and shop vehicles are out: not unique.

| Vehicle | How you get it | Disposition | `garage` |
| --- | --- | --- | --- |
| Vanessa's Growler (#84) | Laptop code to a lockup, Chapter 3 | in vault: `ms-del-rio-boulevard-garage` | included |
| 1010 Cheetah | Five 1010 murals, Southside Storage | in vault: `ms-1010-cheetah-garage` | included |
| Moses' Sultan (#212) | Moses's gift, Chapter 2 | in vault: `ms-moses-sultan` | needs-slot |
| Dragon Gate Furia (#30) | Valet job, from Chapter 4 | in vault: `ms-valet-dragon-gate-furia` | needs-slot |
| '32 Hustler | Dubious Provenance, Chapter 3 | in vault: `ms-32-hustler` | needs-slot |
| Felipe's Impaler | Sparing Felipe, Chapter 4 | in vault: `ms-collect-felipes-gift` | needs-slot |
| Y Hotel driveway cars | Before the Chapter 4 move | in vault: `ms-y-hotel-driveway-cars` | needs-slot |
| Raul's Tempesta (#87) | Randy's reward after Delivery Day, Chapter 3 | added (vault only): `ms-domestic-timbers-tempesta` | included |
| Yago's Elegy | Yago's strand (Bumper to Bumper to Brother to Brother) | added (vault only): `ms-yagos-elegy`. Lost only if Race Against Yago is | needs-slot |
| KD's SFB 1000 (#86) | Dre'Quan's Gift, Chapter 4 | added (vault only): `ms-kds-sfb-1000` | needs-slot |
| AudaCity Sandking | Quit Your Job, Sell Your House (Papa Audacity), Chapter 3 | added (vault only): `ms-audacity-sandking` | needs-slot |
| Sal's Chino (#95) | Sal's gift for fighting the Kolts | added (vault only): `ms-sals-chino` | unknown |
| Black Dragon Maverick | All 202 Under the Bridge stunts | added (vault only): `ms-black-dragon-maverick` | unknown |
| Black Dragon Mallard | All 40 Knife Flights | added (vault only): `ms-black-dragon-mallard` | unknown |
| Berserker Sanchez | The advertised stunt jumps | added (vault only): `ms-berserker-sanchez` | unknown |
| Western Malibu Zombie Bobber (#79) | Turtle Head Power Station secret, 7 PM to 6 AM | in vault: `ms-vice-city-portal-bike`. game-checklists backs KeenGamer's name for the bike (correction reported) | unknown |
| Wyman's collection, '95 Cheetah, Typhoon Squalo, Tropical Manchez | Ultimate Edition | see C10 (`ms-wymans-classic-cars`, `ms-typhoon-squalo`) | as noted there |
| Venturas BLVD Elegy (#94) | GTA+ garage while membership lasts | out: membership content | — |
| Shirley's Penumbra | Shirley's favours, Chapter 1 | in vault: `ms-steal-the-scooter` Notes | — (lost with Chapter 1) |
| Imponte Blazin' Phoenix | Taken from the impound in Unwanted Attention (Ch1) | added (vault only, 2026-12-07): `ms-blazin-phoenix`, unverified. Both, in a way: KeenGamer's walkthrough has it resprayed and parked at Brian's garage ($150, no word on keeping it); game-checklists (#90) also ties it to Cal's fishing rewards. games.gg and KeenGamer's fishing guides name no car for the first challenge, and the later challenges aren't listed anywhere read. Cal's challenges stay open after Chapter 1, so not missable | unknown |
| Oubliette Coquette (#81), Spiderweb Coquette (#144), Busted Cheater Rebel (#157), Kyle's Mallard (#166), Cellerica Shamal (#246), Andrew Node's Thrax (#8) | Fixed spots behind a tool, a code, repeat visits or a character's home | out: fixed spawn, comes back | — |
| Christine: Albany Driveshaft Devanity (#221) (C3) | Parked at a widow's farmhouse in North Leonard County (game-checklists; Dexerto puts it in the farmhouse garage) | out: fixed spawn, comes back (2026-12-07). A standout at a fixed spot, so KeenGamer's respawn rule applies. No source says it can be lost | — |
| Paul Walker's Eclipse: Maibatsu '97 Penumbra FF (C3) | Locked in a Vespucci Island villa garage; steal it and register it for $6,750 (Dexerto) | out: fixed spot, no loss stated (2026-12-07). Not on game-checklists' standout list under this name (its #190 Blue Drake Penumbra is a different car at Ambrosia Raceway), so whether it respawns like a standout isn't confirmed. No source says it can be lost | — |
| Toretto's car: Declasse '74 Vamos (C3) | In a west Capri garage; break in and register it (Dexerto) | out: fixed spot, no loss stated (2026-12-07). Not on game-checklists' standout list under this name (its #252 Martha's Vamos is a different car in Lummox County). No source says it can be lost | — |
| Henshaw Rhode (#237) | Campaign truck | out: can't be registered | — |

---

## C6 — Clothing, masks, tattoos

Sources: Chapter 1–4 missables lists (Beebom, KS Gaming Media, Ofzen & Computing, Rosenberry Rooms), meowdb's missables page, and FinalBoss. Beebom finds no missable clothing in Chapters 2, 3 or 4. meowdb and FinalBoss report nothing collectible to miss in Chapter 5.

| Item | Mission | Disposition | Second source? |
| --- | --- | --- | --- |
| Andy's jacket (Lucia) | Home Sweet Home, Ch1 | in vault: `ms-andys-jacket` | Yes: KS and Beebom (plus Rosenberry) |
| Yacht sunglasses (Lucia) | Day Release, Ch1 | in vault: `ms-yacht-sunglasses` | Yes: KS and Beebom |
| Donnie's aviators (Jason) | Don Gone, Ch1 | in vault: `ms-donnies-aviators` | Yes: KS and Beebom |
| Rusty Anchor merch | Ring the Bell!, Ch1 | in vault: `ms-ring-the-bell` | Yes: Beebom says it isn't sold anywhere else, and KS agrees. Neither names the pieces (Rosenberry/Ofzen say T-shirt and cap) |
| Lucia's necklace | Feng Shui errand, Ch1 | in vault: `ms-lucias-necklace`, `d-necklace-collateral` | Yes: Beebom, PowerPyx and KS. meowdb's "comes back in Chapter 2" is the motel collateral, not a second chance to buy it |
| Lucia's clothes from Andy | Ch1 errand | in vault: `ms-lucias-clothes` | KS and FinalBoss. Permanence is implied, not stated |
| Ride or Die sneakers, Nola outfit, Day Release dress | Decisions | in vault: `d-ride-or-die-sneakers`, `d-nola-outfit`, `d-day-release-dress` | — |
| Captain Jimmy's hat | Ch1 "mission item" | ask (2026-12-04) | meowdb (reread) lists it with Chapter 1 mission items lost when the chapter ends, but names no mission. game-checklists' missables page and a web search find no such hat. Only the owner's play can say which mission gives it |
| Jason's bought clothes lost at the end of Ch1 | — | ask (2026-12-04): sources disagree | meowdb (reread): Jason's bought clothes, swimwear included, are lost when Chapter 1 ends. game-checklists' missables page says the opposite: clothes, weapons and tattoos carry over. Nothing can be done to keep them either way, so no record unless the owner confirms the loss in-game |
| Basketball and mini-golf challenge rewards (VC Narcos cap, headband and outfit; King Gator Cap) | Activities | out: not missable | — |

---

## C7 — Permanent stat upgrades (2026-12-04)

Sources, all read to the end: GTABase's stat-boost article (https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6, last entry Project Rumba), gtaboss's stat upgrades guide (https://www.gtaboss.gg/gta-6/guides/gta-6-permanent-stat-upgrades, last entry UFO Abduction) and Dexerto's list (https://www.dexerto.com/wikis/gta-6/permanent-stat-upgrades/, last entry Mushroom maze). Each one-time boost is kept for the rest of the save. Gym training (Health, Stamina) can slip back if workout windows are missed; Focus and the one-time boosts don't (Dexerto, GTABase gym page).

| Upgrade | Stat | Disposition | Notes |
| --- | --- | --- | --- |
| UFO Abduction | Health, Stamina, Focus | in vault: `ms-ufo-abduction` | All three sources |
| Defeat Satan (Circles of Hell) | Health | in vault: `ms-defeat-satan` | All three sources |
| The Final Flush | Stamina | in vault: `m-the-final-flush` | All three. The mission note carries the reward |
| Project Rumba (Secret Bunker) | Focus | in vault: `m-project-rumba` | GTABase and gtaboss. The mission note carries the reward |
| Kyle's mutated strawberry | Stamina | added: `ms-kyles-strawberry` (shown, unverified) | GTABase and gtaboss both warn that refusing the berry may lose it; the barn tray backup can be empty. The vault's `m-collect-chemicals-for-kyle` calls the boost temporary; all three sources say permanent (correction reported) |
| Mushroom Trip | Stamina | added (vault only): `ms-mushroom-trip-stamina` | All three. Was out under C2; still needs an `m-` (Backlog item 2) |
| Iguana Bet | Focus | added (vault only): `ms-iguana-bet-focus` | gtaboss only. Needs an `ev-` |
| Shooting ranges (Griffin, Rodgers Ranch) | Focus, one each | added (vault only): `ms-shooting-range-focus` | GTABase and gtaboss |
| Wounded hunters rescue | Focus (+3% reported) | in vault: `ms-hunters-laird-350` | Mentioned in that note's reward |
| Meditation spots | Focus, gradually | in vault: `ms-balcony-meditation` for the one disputed spot | The rest are C8 collectibles |
| Lucia's muscle cap | Strength cap 5 or 4 | in vault: `d-nates-offer` | meowdb: taking the injection in Making Gainz lets her reach 5 of 5 |
| Ajax Gym closes at VCIA Takedown | — | added (vault only): `ms-ajax-gym-closes` | FandomWire only. Nothing unique named; other gyms stay open |
| Jason's fitness resets at Tourist Trap | — | added (vault only): `ms-jason-fitness-reset` | FandomWire only: a temporary reset. Nothing can prevent it |
| Gradual Focus (basketball, fishing, takedowns, headshots, Shirley's Rum) | Focus | out: repeatable | gtaboss FAQ. `ms-shirleys-rum` is in vault for its own reasons |
| Comments: Mill Station radar syringe (Health), Bret's hunting (Focus) | — | out: unconfirmed | Only reader comments on GTABase's article |

---

## C12 — Random events

**GTABase now has a list (seen 2026-12-04):** `gtabase.com/gta-6/random-events/` is no longer a placeholder. It's a community-submitted map of 560 locations, read to the end (last entry "#560 Zeke Pimple: Target Practice"). Most entries give only a name, an area and a line of description; rewards are rare and nothing is marked missable. Many are duplicate sightings of one event (11 Skunk Ape effigies, about 8 Bud sightings, several UFO believers). Per the owner (2026-12-04), only events where something can be lost get an `ev-`; the rest are listed below with the reason. Dexerto's NPC-encounters wiki (`dexerto.com/wikis/gta-6/npc-encounters/`, 82 entries) was indexed in the 2026-12-04 events sweep, and the entries with a reward were opened.

**How events respawn (general, timesaver.gg summary of several outlets):** a finished interactive event never spawns again; one you drive past goes on a short cooldown and comes back; one you watch and then leave gets a longer cooldown. So the risk is mostly in failing an event or choosing wrong, less in driving past. No source applies this to a named event.

| Encounter | Reward | Disposition |
| --- | --- | --- |
| Chase cornered by police (No Paws Clause) | Furry DW-9 | in vault: `ev-no-paws-clause`, `ms-furry-dw-9` (lookout). Lost if the police kill Chase (GTABase, Gfinity) |
| Wounded hunters (Grassrivers and six other spots) | Hunter's Laird 350, +Focus | in vault: `ev-wounded-hunters`, `ms-hunters-laird-350` (lookout). Refusing lets Todd bleed out (holdtoreset); Dexerto and GTABase list several spawn points but say nothing on repeats. Unverified |
| Night drug-plane landing, Kelly County airstrip | Midlife Crisis VF5 | in vault: `ev-drug-plane-landing` (now `missable: true`), `ms-midlife-crisis-vf5` (lookout). Still GTABase only; probably GTABase's list entry "Night Plane Drop" (Port Gellhorn). Sources silent on repeats |
| Dumpster Lawyer | Dumpster K17 MCD | in vault: `ev-dumpster-lawyer`, `ms-dumpster-k17-mcd`. Recurs, so not missable (GTABase, The Nerd Stash) |
| Wyman revving his car at the Starlet Motel | Nothing known | out: no `ev-`. PowerPyx's Wyman page says the Mud Club invite comes in the story mission Coffee Break; the revving scene is a separate optional moment. Can't be triggered after you leave the motel (Ofzen, Rosenberry, KeenGamer), but nothing known is lost with it. Noted on `ms-thrillbillies` |
| Naked Gene (GTABase: Robbed Naked Man), Vice Beach | Novak Laurent Haute Grandeur watch | added (2026-12-04): `ev-naked-gene`, `ms-haute-grandeur-watch` (lookout). Telling his wife the truth gives no watch (Dexerto, GTABase "otherwise missable"). Unverified |
| Valet mix-up, Y Hotel (Lucia, Ch4) | Dragon Gate Furia / Grotti Furia | added (2026-12-04): `ev-valet-mix-up`, linked to `ms-valet-dragon-gate-furia`. Tied to the hotel stay; PlayDay is a second source for the encounter, but the deadline rests on KS alone |
| Hyde Island manhunt (couch job or boat) | Island Poacher FF-50 | added (2026-12-04): `ev-manhunt-hyde-island`, linked to `ms-island-poacher-ff-50` (now lookout, `permanent`) |
| Defeat Satan garage party | Health, Hellspawn Comshot 12 | added (2026-12-04): `ev-defeat-satan`, linked to `ms-defeat-satan` (now lookout) |

### Events sweep (2026-12-04): GTABase list and Dexerto NPC encounters

Events with a reward or a named character, repeat sightings grouped. "No `ev-`" means nothing in it can be lost as far as any source says.

| Event | Reward | Disposition |
| --- | --- | --- |
| Satanic Lunatic (GTABase, Key Lento) | Trunk loot | out: not Defeat Satan. A hostile man in a silver car, after Unwanted Attention. No unique reward |
| Iguana Target Practice / Iguana Shooting Contest (GTABase, Dexerto; 3 spots) | $250 | out: no loss stated. GTABase and Dexerto say $250, no stat; `ms-iguana-bet-focus` (gtaboss: $500 + Focus) now looks doubtful |
| Mushroom Trip (GTABase) | Stamina | out: no loss stated (`ms-mushroom-trip-stamina`) |
| Yard sale with the Arthur Morgan hat (GTABase) | Hat | out: no loss stated (`ms-arthur-morgan-hat`) |
| Wyman and Vicki talk about Zach; Wyman locked out; Toilet Talk (GTABase) | None | out: scenery with a named character |
| Ghost Ship (GTABase, holdtoreset, Gfinity) | Cursed Knife | out: comes back the next night. Knife logged as `ms-cursed-knife` (`missable: false`) |
| Sex Robot Warehouse (Dexerto) | Collectible card | in vault: `ev-robot-doll-warehouse`, `missable: false`. Sources silent on leaving the card; one of 480 cards, so no `ms-` (open question) |
| Cool Dog / Cool Dog Camping (Dexerto, GTABase) | Wallet cash; Cool Glasses at the night camp | in vault: `ev-jet-ski-dog`, `missable: false`. The ride happens once, but only cash is lost; the glasses stay at the camp. Glasses not yet logged as an item |
| VR Gamer's house (Dexerto, GTABase; Capri and Key Lento) | Luxury watch and cash in a safe; a unique car in the garage | out: who is home changes between visits (Dexerto). House loot, not an event reward |
| Tow Truck Scuffle / repo man and the Tempesta (GTABase, timesaver.gg) | Pink Tempesta for Randy | out here: part of Randy's Wish List (side missions); no loss stated |
| PTT Youngin$ car crash (GTABase) | Stash bag, unique gun | out: the PTT Youngin$ K17 also comes from an Illegal Operation (search results: GTABase, gtaboss, Dexerto) |
| Final Chapter Beating (GTABase) | Opens the Hog Stars Garage Illegal Operation | out: Illegal Operations are repeatable. Whether the event is the only way to open it isn't stated |
| Wounded Drug Dealer (GTABase, Port Gellhorn) | A muscle car | out for now: model not named, nothing says it's unique or lost |
| Broken-Down Mobster (GTABase, Key Lento) | Cash, a Wortham W-10 | out: a standard SMG |
| Bikers About to Kill a Man (GTABase) | Moreland 850 | out: a standard shotgun |
| Ghost Encounter (GTABase, Capri) | Says "The Truth Is Out There" trophy | out: the trophy belongs to UFO Abduction; likely a mislabelled entry |
| Matching Tattoos (GTABase, Lucia) | Cutscene, relationship bonus | out: no item, no loss stated |
| Kyle Returns, Kyle and Tootsie (GTABase) | Loot | out: Kyle's strand (C2) |
| Bud sightings (about 8), UFO believers | None | out: repeatable, lead to UFO Abduction |
| Sahara Delivery Disaster (Dexerto) | None stated (gamertagmythras, citing Game Rant: $438 and Focus) | out for now: single relayed source for the Focus; no loss stated |
| Alan's missing wife (Dexerto, GTABase) | About $300 | out: cash only |
| Choke Challenge, Gym Bro Choke Challenge, ATV Rally, Apple Shot | Small cash bets | out: repeatable minigames |
| Cash and drug events (armored trucks, drug busts, smuggler boats, plane crashes, Plane Drug Deal, etc.) | Cash or drugs | out: no unique reward |

---

## C2/C3 cross-check: other missables from the chapter lists

| Entry | Disposition |
| --- | --- |
| Y Hotel driveway cars (Ch3) | added: `ms-y-hotel-driveway-cars` (meowdb, Beebom, Ofzen) |
| Club set and VIP booth before you meet Dimez (Ch3) | in vault: `ms-top-billing-club-set`, now verified (KS, Beebom, Ofzen) |
| Vanessa's Growler and the Del Rio garage (Ch3) | in vault: `ms-del-rio-boulevard-garage` |
| Randy's Mamba GTC and Truffade Thrax "before Ch4 ends" | out: GTABase's Dale Mamba, Mansion Thrax and Delivery Day pages give no deadline, and its index says strands stay open. Beebom's line reads as advice, not a loss (2026-12-03) |
| VC Baby: refuse twice and it never happens (Ch5) | in vault: `d-help-mattia` (Refuse ends the mission). The "twice" detail is meowdb only, noted in its Research |
| Delights Cabaret pool game (Ch2) | added: `ms-delights-pool-game`, unverified. Beebom, Ofzen, Rosenberry say it closes at Checking Out; KeenGamer says the club reopens in Ch3 |

---

## C15 — Missables articles (2026-12-05)

Articles that list what can be missed, checked entry by entry against the vault with the Missables audit ([[GTA 6 Coverage Protocol]] §7). Articles read in earlier passes are in the Chapter source audit and game-checklists sections above, and in the `sources` of the notes they backed (FinalBoss, game-checklists, KeenGamer, Beebom chapters, FandomWire, VICE, GameSpot, Ofzen Ch2–3, Rosenberry Ch2, Bloxodes, XboxPlay, Playday Ch4, meowdb, Gameriv).

| Article | Read | Last entry seen | Result |
| --- | --- | --- | --- |
| Skycoach, Chapter 1 (https://skycoach.gg/blog/gta-6/articles/all-missables) | yes | "Off the Hook" (Jason's house books) | All matched. Named the Ring the Bell! reward |
| Of Zen and Computing, Chapter 1 (https://www.ofzenandcomputing.com/all-missable-things-to-do-before-gta-6-chapter-1-ends/) | yes | Collect Chemicals for Kyle | All matched. Later deadline for the cigar box and lost drugs (noted) |
| Beatcop, chapters 1–3 (https://beatcopgame.com/?p=76634) | yes | Criminal profile rule | All matched. Donnie's fence closes after Swamped; pool opponent returns (noted) |
| FinalBoss chapters 1–5 checklist (https://finalboss.io/grand-theft-auto-vi-missables-checklist-for-chapters-1-5) | yes | Sunset note at the Y Hotel | All matched. Same site as the FinalBoss pages already cited |
| eGamers (https://egamers.io/gta-6-missables-guide-what-disappears-in-each-chapter-and-when-to-save/) | yes, two parts | This Is a Free Call From... | All matched |
| PowerUp Gaming (https://powerupgaming.co.uk/?p=110696) | yes | Pete's KZ-59 | All matched. Second site for `ms-typhoon-squalo` (now verified) |
| Gamerch, Japanese (https://gamerch.com/gta6/1034369) | yes | Meditation spot | Two one-source conflicts noted: Missing Persons, Impounded Vehicle. Its "Wyman's Mud Club request" is Thrillbillies, not the car collection (corrected 2026-12-05) |
| GuruGamer points of no return (https://gurugamer.com/pc-console/gta-6-guide-missions-and-tasks-to-finish-before-each-point-of-no-return-27643) | yes | Protective Custody, Postpone | All matched |
| MMOSO, Chapter 4 (https://www.mmoso.com/news/gta-6-chapter-4-missables-guide) | yes | Sunset note at the Y Hotel | All matched. Led to the Bad Driver! window fix |
| Playday, Chapter 5 (https://playday.one/2026/11/27/gta-6-chapter-5-things-not-to-miss/) | yes | Family Savings and the endings | Second site for `ms-bank-cash-before-finale` (now verified) |
| exitlag, missable missions | 403 | — | Not read |
| thegameswiki, missable content | 429 | — | Not read. Try again later |

Entries that weren't a plain match:

| Entry | Disposition |
| --- | --- |
| Ring the Bell! reward: Rusty Anchor T-shirt and cap (Skycoach, Ofzen, Beatcop) | in vault: `ms-ring-the-bell`, reward named |
| Typhoon (Shitzu) Squalo, before Chapter 4 ends (PowerUp) | in vault: `ms-typhoon-squalo`, now verified |
| Pocket cash lost in the finale (Playday) | in vault: `ms-bank-cash-before-finale`, now verified |
| Bad Driver! lost at Power Play (MMOSO, FinalBoss) | in vault: `ms-bad-driver`. The audit found its window could close before it opened; `m-childs-play` now requires Party Hard |
| Mandy's cigar box until the end of Chapter 1 (Ofzen, Beatcop) | in vault: `ms-mandys-cigar-box`. Strict in-mission deadline kept; conflict noted |
| Lost drugs payout lost after Swamped (Ofzen) | in vault: `ms-find-the-lost-drugs`. Noted |
| Donnie's fence closes after Swamped (Beatcop) | in vault: `ms-donnies-fence`. Added to the existing dispute |
| Delights pool opponent returns when the club reopens (eGamers, Beatcop) | in vault: `ms-delights-pool-game`. Supports the re-rate already in the Backlog |
| Victor Maravilla card lost at Checking Out (Beatcop, PowerUp, Gamerch) | in vault: `ms-victor-maravilla-card` (vault only). The same articles give a second copy, so it agrees |
| Kelly County Missing Persons: finish in Chapter 2 (Gamerch) | in vault: `m-missing-persons`. One hedged source; Open Question |
| Impounded vehicle before Checking Out (Gamerch) | in vault: `m-impounded-vehicle`. Noted; fail state still open |
| Wyman's Mud Club request before Checking Out (Gamerch) | in vault: `ms-thrillbillies` (it's Thrillbillies). First read as the car collection; corrected 2026-12-05 |
| Little Friend W-10 at the Sunlite Motel (Playday) | in vault: `ms-little-friend-w-10` (vault only). Not called lost |
| Arthur Morgan hat, Port Gellhorn yard sale "may go" after Chapter 2 (Gamerch, unconfirmed) | in vault: `ms-arthur-morgan-hat` (vault only). Unchanged |
| Kingpin Bowling safe (Gamerch, egamers) | in vault: `ms-lets-go-bowling` (vault only). Both say the safe can be blown later |
| Brian's fence closes with Chapter 1 (Beatcop, Gamerch) | out: no unique content (already a C14 row) |
| Dinka Enduro and Crest Kayak (PowerUp, Gamerch, Ofzen) | out: automatic reward (C10) |
| Home console games, Kenton's diving, Cal's fishing | out: they come back later (the articles say so) |
| Starlet Motel and Bayside books and magazines | in vault: the Chapter 2 motel copies (soft, copies elsewhere) and `ms-passion-bc-book`, `ms-two-pricks-in-the-bush` |
| Criminal profile can't be lowered past "Unreformable" (Gamerch, Beatcop) | out: a running stat, not something to collect. The ending decisions cover its effect |
| Sunset note at the Y Hotel desk (MMOSO, FinalBoss) | in vault: `m-sunset` (its trigger) |

### Second pass (2026-12-11)

A search for articles published since 2026-12-05 found ten unread ones. Three agents read them against the vault's id list.

| Article | Read | Last entry seen | Result |
| --- | --- | --- | --- |
| Output Lag (https://outputlag.com/guides/gta-6-missables/) | yes | Shayna pickup | All matched. Second site for the Missing Persons and Thrillbillies placeholders |
| gta6briefing (https://gta6briefing.com/guides/gta-6-missables) | yes (tail summarised) | Chapter 5 Family Savings | All matched or handled |
| gtascoop (https://gtascoop.com/guides/gta-6-missables/) | yes | Bikini Girl from Trailer 1 | All matched |
| gta6pocket (https://gta6pocket.com/en/missables/) | yes (FAQ summarised) | Dre'Quan's Gift | Led to `ms-kds-sfb-1000` being shown |
| ConquestCapped (https://conquestcapped.com/guides/gta-6/missables/) | yes | Free car code puzzle | Bad Driver! condition; K17 and gym verified |
| u7buy (https://www.u7buy.com/blog/gta-6-all-missable-content/) | yes (post-game summarised) | Race Against Yago (trophies) | All matched or handled |
| GamerTweak (https://gamertweak.com/points-of-no-return-gta-6-missables/) | yes | Red Hulk choice | K17 and gym verified |
| games.gg, Chapter 4 (https://games.gg/grand-theft-auto-vi/guides/chapter-4-missables-and-items-gta-6/) | yes | Passion B.C. | KD's bike, Bad Driver! condition, K17, gym |
| Gameriv, Chapter 3 (https://gameriv.com/gta-6-chapter-3-all-missables/) | yes | Nightclub interactions | All matched |
| Beatcop, Chapter 4 (https://beatcopgame.com/gta-6-chapter-4-missables-and-items-to-get-before-it-ends/) | yes | Manual save before Sunset | KD's bike |
| Game8 (https://game8.co/games/GTA-6/archives/638531) | 403 | — | Not read |
| GTABase, Chapter 3 checklist | 403 | — | Not read |
| thegameswiki | 429 again | — | Not read |

Entries that weren't a plain match:

| Entry | Disposition |
| --- | --- |
| KD's (Dre'Quan's) SFB 1000 lost when Chapter 4 ends (Beatcop, gta6pocket, games.gg; u7buy: no confirmed cutoff) | in vault: `ms-kds-sfb-1000`, now shown and verified |
| DWNPLY's K17: stay in the club (GamerTweak, games.gg, ConquestCapped) | in vault: `ms-dwnplys-k17`, now verified |
| Three Plate Club (Kordell's area, Ajax Gym) closes at VCIA Takedown (ConquestCapped, GamerTweak, games.gg) | in vault: `ms-ajax-gym-closes`, closure verified, still vault only: nothing unique named |
| Bad Driver! only offered if the Cartel Heist getaway went wrong (ConquestCapped, games.gg) | in vault: `ms-bad-driver` opening note; Open Question |
| Gil's Kalinga can wait until before The Cartel Heist (gta6pocket, ConquestCapped) | in vault: `ms-gils-kalinga-50`, now a recorded dispute |
| Donnie's fence until Swamped; lost drugs until Tourist Trap; Vicki's dance right after Girls' Trip | in vault: sources added to the existing disputes |
| Missing Persons and Thrillbillies before Checking Out (Output Lag) | in vault: added to the placeholder side |
| Starlet Motel cards and magazines (several) | in vault: Victor Maravilla card and both magazines are vault only; the same articles say other copies exist |
| Lucia's necklace via Linda's $900 bill | in vault: `d-necklace-collateral` |
| Gutterball Moreland 850 on the motel bed in Checking Out (gta6briefing, u7buy) | not matched: the vault's Moreland 850 is the Capri Cops trunk gun. Backlog lead |
| Wyman's revving scene pays +3% Focus and $50 (gta6pocket only) | ledger row above says nothing is lost; a stat boost would change that. Backlog lead |
| Monty's pistol spelled 1922 (ConquestCapped, GamerTweak, gta6briefing) | Research line on `ms-montys-1992-pistol`; owner's check |
| Pilot Pete's hangar safe (code 3718) | in vault: `ms-petes-kz-59` |
| Status Auto Imports cars, Pete's delivery jobs, Randy's wishlist, Jack Sheepe H&L .38, Lucia's steroids, Nola outfit, Abe's $75,000 | in vault or out as before (`m-company-cars`, `m-the-last-mile-passing-the-torch`, ledger C5/C4 rows, `d-nates-offer`, `d-nola-outfit`, `m-pay-abes-fee-ch4`) |
| Kyle's strand failing; Red Hulk choice | in vault: `m-check-out-mckittrick-farm` Notes; ledger Red Hulk row |
| Jason's Ch1 car, house, Dinka Enduro and Crest Kayak | out as before (C10, and the car returns) |
| Arnold's $10,000 thank-you (ConquestCapped, "unconfirmed"); Bikini Girl from Trailer 1 (gtascoop, "nobody has confirmed"); Michael's boat (easter egg) | out: the articles themselves say unconfirmed, or scenery |
| Brian's mailbox payments before Recalibration (ConquestCapped) | not matched: no vault note names the mailbox (`ms-bank-pocket-cash` covers cash on hand at the same mission). Backlog lead |
| Couple hangouts paused from Making Gainz to VCIA Takedown; relationship level fixed at Meet Abe | out: temporary, or covered by the finale decisions |

**Title updates.** Three patches so far: Nov 23 (1.002.002), Nov 30 and Dec 8 (version labels differ between sites; all cite Rockstar's note for title update 930.087.001). Read through NiaDB's patch-notes page, Kursiv and Playday. Fixes that touch tracked content: calls that never arrived (Nov 23), story missions that didn't appear, Lucia's clothes bag, It's a Date's marker, stores staying shut after a robbery, Ultimate Edition items missing from shops, stunt-jump reward not counting (Nov 30), and Fully Catered, Power Play and The Cartel Heist's explosive bags (Dec 8). None removes or adds a missable. Notes added to the affected missions.

**Prerequisite gating check (same session).** The audit found story missions that no later story mission requires: in Chapter 1 Pipework, Gear Up, Lab Fees, Just a Scratch, Unwanted Attention and Island Dreams; in Chapter 2 Moses, Daily Driver, New Look, How Do I Look?, Ambulance Chaser and Behind on Payments; in Chapter 4 Party Hard, Photo Shoot and Company Cars. GTABase and VGC were read: Child's Play comes after every other mission before Power Play (so Party Hard was added), and nothing states whether the Chapter 1 and 2 missions gate their chapter's finale. Those stay as Open Questions.

---

### Third pass and endgame check (2026-12-15)

**Title updates.** None since Dec 8 (NiaDB's patch-notes page, Push Square's patch-notes guide, news searches to Dec 15). Dec 8 is 1.003.001 on PS5 (1.0.3.1 on Xbox). Insider Gaming and Vice report it also quietly removed a money glitch; nothing tracked depends on it.

**New articles.** Dexerto France's points-of-no-return page (https://www.dexerto.fr/gta/points-non-retour-gta-6-quelles-missions-ne-pas-faire-immediatement-1665306/), stack-archive's trophy guide and xboxplay's trophy guide (77403) were read; Vice's Chapter 5 list (already cited) was re-read for gaps. Both trophy guides name only Positive Mental Attitude as missable (`ms-balcony-meditation`). Refused: mobalytics' points-of-no-return page (403), FandomWire (403).

| Entry | Disposition |
| --- | --- |
| Recalibration closes Shirley's errands (Dexerto FR) | in vault: `ms-shirleys-rum`, `ms-steal-the-scooter` (Tourist Trap, earlier) |
| Self-Defense: nothing lost, Kyle's jobs stay open (Dexerto FR) | out: says nothing is lost |
| Laptop puzzle in the apartment Boobie provides, before Hidden Charges ends (Dexerto FR only) | not matched: no vault note. Backlog lead |
| Photo/Shoot pauses couple activities for a while (Dexerto FR) | out: temporary (same as the 12-11 hangouts row) |
| A French-named Chapter 4 mission ("Trafic Aérien") starts a long run with no free roam (Dexerto FR) | likely the Sunset run (see endgame below); name not matched. Backlog lead |
| Relationship level fixed for good at the end (Dexerto FR, FandomWire snippet) | out: covered by the finale decisions |
| Pegassi Toros outside Pegassi Residences, before moving in (Vice) | out: the same page says another is on the Vice Beach strip |
| Carried cash lost at the finale (Vice) | in vault: `ms-bank-cash-before-finale` |

**Endgame check (per the owner: what must be done before the last story run, and what waits until after the credits).** Read VGC's Sunset walkthrough and Chapter 5 list, KS Gaming Media's Chapter 5 page and guide, PowerPyx's Unfinished Business page, Beebom's Chapter 4 missables and free-roam-after-ending pages, games.gg's continue-playing page, FinalBoss's ending/post-game page, NiaDB's missables page, Beatcop's Chapter 4 page and gamertagmythras' after-the-story page. Findings, recorded on the Chapter 4 and 5 notes:
- Sunset ends free roam, which doesn't return until after Operation Savage Glory (VGC, KS guide, NiaDB). The checking account is frozen over the same stretch (Beebom, NiaDB). Every tracked Chapter 4 missable already closes at or before Sunset.
- After the credits you're returned to the start of Unfinished Business, before the finale, on the same save (PowerPyx; games.gg, NiaDB, Beebom). Only carried cash is lost to the finale itself (PowerPyx). Side content, collectibles, robberies and the 100% checklist stay open (FinalBoss, games.gg). No source names a giver, property or vehicle lost at the finale.
- Randy's Mamba and Thrax: "before Chapter 4 ends" in Beebom's table and "locked" in Beatcop's, neither saying they're lost; GTABase and PowerPyx say otherwise. Kept not missable; hub Open Questions.
- Already in the vault: Bad Driver!, Shayna's ride, Francisco's LMG-6, Felipe's Gift, the Squalo, KD's bike, Yasmani's jobs, Pete's jobs, Status Auto Imports cars, the Jack Sheepe gun (shop stock), the VC Baby refusal (`d-help-mattia`).

### Deep dive (2026-12-15, later the same day)

Per the owner: re-check the weak spots against sources that have matured since launch. Five agents read about 110 pages: the 18 unverified missables, 20 disputed deadlines, Backlog leads and the source-answerable Open Questions, plus a sweep of late guides for anything missed. **Limit:** WebFetch refuses old.reddit.com and the search tool refuses reddit.com, so no player threads were read first-hand. GameFAQs and ResetEra turned up nothing. gta.wiki has some GTA 6 mission pages but no item pages. Late guides read: patchcrazy, games.gg's cutoff guide (Dec 13), gta6fg, ComicBook, GameRant, xboxplay, FinalBoss (Dec 1), gta6briefing (Dec 14), The Click, Nerdschalk, NoobFeed, itemlevel, timesaver.gg.

| Entry | Disposition |
| --- | --- |
| Wyman's revving scene: permanent Focus boost (The Click, Nerdschalk, gta6pocket), gone after Checking Out (Of Zen, KeenGamer, gta6briefing) | **added**: `ev-wyman-revving`, `ms-wyman-revving-focus` (verified) |
| Brian's mailbox payments (ConquestCapped: before Recalibration; TechWiser: before Chapter 1 ends) | **added**: `ms-brians-mailbox-payments` (verified, disputed deadline) |
| Ganado retro build is Ultimate Edition only (Jalopnik, SlashGear) | name now says so |
| Boobie's laptop puzzle (Dexerto FR) | in vault: it's the Del Rio Boulevard garage (`ms-del-rio-boulevard-garage`; VGC, player.one, altchar) |
| Gutterball Moreland 850 on the motel bed | out: the Gutterball is the Kingpin Bowling pool-table gun (games.gg, RankedBoost); the bed shotgun has no stated loss |
| Peach's Cloud Manifestick | settled: Andy's (games.gg, eGamers, KeenGamer) |
| Polar bear protest event (games.gg: running over the protesters is final) | Backlog lead: what's lost isn't clear |
| Backyard wrestling, Tractor Revenge | Backlog: still no source on a loss coming back |
| Golf $10,000 for three golds | dropped: not found anywhere |
| A second missable trophy | no: every late guide names only Positive Mental Attitude, and most say even that isn't missable |
| Criminal profile, relationship level, Making Gainz offer, Mattia's favour | in vault: finale decisions, `d-nates-offer`, `d-help-mattia` |
| Jason's Dancer card, Lethal by Design | Backlog: one unconfirmed site each |
| Vicki card rooftop copy (games.gg) | `closes_alt` on `ms-vicki-card`; hub Open Questions |
| 1010 Cheetah post expires with story progress, sometimes found later (Beebom, itemlevel) | `closes_alt` on `ms-1010-cheetah-garage` |
| Missing Persons Chapter 3 switch problem was a bug fixed Nov 30 (The Click) | `closes_alt` on `ms-missing-persons` |

Per-record findings are in each note's `## Research` line dated 2026-12-15 (deep dive). No closing points moved. Recommendations that need the owner (dye pack jammer, the club scene, the Vicki card, Impounded Vehicle) are in the hub's Open Questions.

### Fourth pass (2026-12-20)

A broad sweep for missables and choice guides published or updated since 2026-12-15. Searches found 28 unread pages; nine agents read 23 of them against the id lists. Refused: GTABase Chapter 3 checklist (403 again), ggwtb (403), Retrobroker Chapter 4 (403), ConquestCapped's mission-choices page (403), mobalytics' polar bear page (403).

| Article | Read | Last entry seen | Result |
| --- | --- | --- | --- |
| gtaculture (https://gtaculture.com/guides/gta-6-missables) | yes | Pete's KZ-59 | Necklace before Clear Skies (one-site later claim, noted) |
| lootmapped (https://lootmapped.com/gta-6/walkthrough/missables/) | yes | Bad Driver! | Later side of the pocket cash and cigar box disputes; Missing Persons tip-line warning |
| GamingBible (https://www.gamingbible.com/news/gta-6-point-of-no-return-mission-guide-700757-20261209) | yes | Abe's door prompt | Bad Driver! until Sunset and floor stash recoverable (both one-site, noted) |
| gta6heists (https://www.gta6heists.com/missions/points-of-no-return) | yes | Safe Word practice | Donnie's fence until Swamped |
| Gator Map (https://gatormap.com/guides/before-chapter-end) | first half verbatim, rest summarised | Chapter 5 Family Savings | Vicki's dance right after Girls' Trip |
| Duuro (https://duuro.net/blog/gta-6-before-chapter-ends) | yes | Criminal profile and relationship | Donnie's fence until Swamped |
| GTA-Xtreme (https://www.gta-xtreme.com/en/gta-6-missables-points-of-no-return) | yes | Pick Up Shayna | Pocket cash at Tourist Trap. Lists the parrot cash as a Chapter 1 to-do but doesn't say it's lost, so not a second source for `ms-parrot-stash` |
| Spawning Point (https://spawningpoint.com/article/gta-6-chapter-cutoffs-bayside-laptop-missable-rewards-2026) | yes | Raul's sunglasses and 1922 | Pocket cash, Vicki's dance |
| GamerBlurb, Chapter 3 (https://gamerblurb.com/articles/gta-6-what-to-do-before-chapter-3-ends) | yes | Boobie's red bag | Gil's practice can wait until the heist |
| games.gg, Chapter 2 (https://games.gg/grand-theft-auto-vi/guides/all-chapter-2-missables-in-gta-6/) | yes | Vicki's show | Vicki's dance on the Girls' Trip day |
| Sortir à Paris, Chapter 2 (https://www.sortiraparis.com/en/what-to-do-in-paris/gaming/articles/360457-gta-6-les-missions-et-objets-a-ne-pas-rater-avant-la-fin-du-chapitre-2) | yes (sidebar not read) | Wardrobe and registered vehicles | All matched or out |
| Dork (https://readdork.com/features/what-do-before-gta-6s-chapter-2) | yes | Scooter Bros app | Never side of Missing Persons and Impounded Vehicle |
| Game Rant, Chapter 1 (https://gamerant.com/gta-6-chapter-1-point-of-no-return-grand-theft-auto-6/) | yes | Scooter and Cal's fishing | All matched or out |
| VICE, Chapter 3 (https://vice.com/en/article/gta-6-chapter-3-length-missions-missables) | yes | Vanessa's Growler | All matched |
| u7buy, Chapter 3 (https://www.u7buy.com/blog/gta-6-chapter-3-walkthrough/) | yes | Boobie's $3,500 bag | All matched |
| TechWiser, Chapter 3 (https://techwiser.com/gta-6-chapter-3-before-you-finish/) | yes | Unique weapons | All matched or out |
| GamerBlurb, choices (https://gamerblurb.com/articles/gta-6-choices-and-consequences-all-decisions) | yes | Gene's roadside encounter | Kirk's helicopter options |
| mitchcactus, choices (https://mitchcactus.co/blog/gta-6/gta-6-story-choices-and-consequences-guide/) | summary only | Irredeemable FAQ | Nothing new that a full read backs; not cited |
| Roonby, choices (https://roonby.com/2026/11/30/gta-6-choices-and-consequences-guide-explained-with-what-they-do/) | yes | Eddie Acosta's party | Three no-effect choices; Kirk's payout |
| TechWiser, choices (https://techwiser.com/gta-6-all-choices-consequences/) | yes (updated 2026-12-17) | Eddie Acosta's party | Polar bear, Kirk's shot, three no-effect choices, break-up talk |
| Beatcop, choices (https://beatcopgame.com/gta-6-choices-and-consequences-guide/) | yes | Arnold FAQ | Same as TechWiser |
| Of Zen and Computing, choices (https://www.ofzenandcomputing.com/all-choices-in-gta-6-and-how-they-impact-your-run/) | yes | Arnold FAQ | Floor stash lost at Tourist Trap |
| games.gg, polar bear (https://games.gg/grand-theft-auto-vi/guides/gta-6-polar-bear-should-you-free-the-bear-or-run-them-over/) | yes | Criminal profile | Polar bear location, labels, Bret payout |

Entries that weren't a plain match:

| Entry | Disposition |
| --- | --- |
| Polar bear truck: running the protesters over keeps the bear caged (games.gg, TechWiser, Beatcop) | **added**: `ev-polar-bear-truck`, `d-polar-bear-truck` (verified). Payout differs ($10,000 vs up to $17,250), so no figure on a record |
| Kirk's helicopter shot: only shooting Mr. Mangrove pays $10,000 (TechWiser, Beatcop, GamerBlurb, Roonby; GTABase and PowerPyx earlier) | **added**: `d-kirk-mangrove-shot` (verified) |
| VCIA Takedown wine question, answering Giorgio, the Twist Wrist van guard (TechWiser, Beatcop, Roonby: no effect) | **added**: `d-vcia-wine-term`, `d-giorgio-question`, `d-twist-wrist-guard` (impact none) |
| Break-up talk in Starting from Zero / Protective Custody as a button (TechWiser; Beatcop and gta6heists mention it) | not added: GTABase says the break-up comes from the relationship level. Research lines on both missions; hub Open Question |
| Test of Nerve profile effects (TechWiser, Beatcop, Roonby) | in vault: `d-a-test-of-nerve`, now backed by several sites |
| Gil's $1,500 practice-safe cash (six sites) | in vault: `ms-gils-kalinga-50` reward |
| Mattia's drugs in Day Release; Peach! vape and defuse; Top Billing fries; Hey Arnold!'s $10,000; Gene's watch; VIP table money; Monty's fate; Yago; Gustavo; Felipe; Kyle's hug | in vault: `d-day-release-club-offer`, `m-peach` (no record by design), `d-peewees-man`, `d-spare-arnold`, `d-naked-gene-cover-story`, `d-vip-table-picks`, `d-monty-fate`, `d-save-or-leave-yago`, `d-childs-play-gustavo`, `d-felipes-fate`, `d-kyle-buddy-ending` |
| Felipe's Impaler at Lost Heaven Cemetery (GamerBlurb) or near a Millport chapel (Roonby) | in vault: `ms-collect-felipes-gift`; likely the same place |
| Day Release champagne bottles, Coffee Break target order, Party Hard route, Pool Day tequila, Headliners brass knuckles, Taking Care of Jason and Thrillbillies relationship actions, Top Billing stolen fries, Lucia's Initiation truths | out: no effect, a route, or a relationship nudge with no item or deadline (most on one site) |
| Give Lorena $5,000 in Mami Knows Best (TechWiser only) | in vault: probably `m-send-money-to-lorena`; one site, no change |
| Valentina call-back after VCIA Takedown (TechWiser only) | out: only changes how soon a call arrives |
| Ambulance Chaser before checking reaches $15,000 (Spawning Point); objective can vanish (lootmapped) | out: GTABase says Checking Out waits for every main mission. Research line on `m-ambulance-chaser` |
| Bret Vogel's hunting rifle and contracts (TechWiser Ch3, Sortir à Paris) | out: Bret's decks stay open after the story (C2 row) |
| Real Dimez club performance and VIP chat (TechWiser Ch3) | out: the retired `ms-top-billing-club-set` (an ordinary Headliners step) |
| Dolores the corn snake (Spawning Point) | out: the same page says she's found alive later |
| Brian's 1922, Raul's 1922 and sunglasses, McClane Garage and Jason's original Ganado (Spawning Point) | out: available in Chapter 5 or after the story (C4 row) |
| Ultimate Edition Enduro, kayak and boat; Ganado upgrades; Jason's house, cars and motel room; Starlet Motel magazines; $15,000 for the move; checking balance; relationship freeze; criminal profile; Moses' free first registration; selling cars to Moses; Brian's lockup fence | out or in vault as before (C10, `ms-typhoon-squalo`, `ms-house-books-and-magazines`, motel copies, `ms-save-15000-for-the-move`, `ms-bank-cash-in-buckme`, finale decisions, C14) |
| Gutterball shotgun on the motel bed (GTA-Xtreme) | out as before (12-15 deep dive) |
| Alien quest boost before the heist (gta6heists) | in vault: `ms-ufo-abduction` (not missable); one site |
| Lucia-and-Tomas photo retrievable from the stash later (GamingBible) | in vault: `ms-tomas-photo` is a different spot (the shelf by the door in Home Sweet Home); no change |
| Kyle's strand, McKittrick Farm, Kingpin and Avery Pawn, Halifax follow-ups, Bayside magazines, 1010 murals, Pete's KZ-59, Francisco's LMG-6, Eddie's party, KD's K17, Shayna's call | in vault, agreeing |

## Chapter source audit (2026-12-02)

The owner asked whether every chapter got the same depth. It didn't. Chapters 1 and 3 were checked against several dedicated missables lists; Chapters 2, 4 and 5 leaned on walkthroughs plus a single list (Beebom, or meowdb for Ch5). This audit read the remaining chapter lists. Source sites cited per chapter, counted from the notes' `sources` before the audit:

| Chapter | Missables lists read before | Read in this audit | Failed |
| --- | --- | --- | --- |
| Ch1 | Beebom, KS, FinalBoss, meowdb, KeenGamer, GuruGamer, VGC, PowerPyx, GTABase, Dexerto (12–36 citations each) | FinalBoss "before Chapter 2" (its items were already in the vault, or out under C10) | — |
| Ch2 | Beebom, KS, FinalBoss, GamingProMax, MagicGameWorld, FandomWire, games.gg, meowdb (3 citations) | KeenGamer, Ofzen & Computing, Rosenberry Rooms, TechWiser | MetaForge (403) |
| Ch3 | Beebom, Ofzen, Rosenberry, KS, meowdb | — | — |
| Ch4 | Beebom (1 citation), KS, VICE, FinalBoss walkthrough | Beebom Ch4 in full, GuruGamer | MetaForge (403), KeenGamer Ch4 (404), Ofzen Ch4 (no article body) |
| Ch5 | Leonida Toolkit, FinalBoss, meowdb, Beebom endings | VGC, FinalBoss Ch5 walkthrough, meowdb, KS Ch5 guide, Leonida Toolkit | MetaForge (403), Beebom Ch5 (404) |

Every entry from those lists, with its disposition:

| Ch | Entry | Disposition |
| --- | --- | --- |
| 2 | Dr. Bill's cash in Slam Dunk | added: `ms-dr-bill-cash`, verified (KeenGamer, TechWiser) |
| 2 | Delights pool game | added: `ms-delights-pool-game` (see above) |
| 2 | Harley card in Delights | out: KeenGamer and Rosenberry say it can still be picked up later |
| 2 | Kyle dies or his plane crashes in Check Out McKittrick Farm | in vault: warning added to `m-check-out-mckittrick-farm` Notes (player reports, Ofzen and Rosenberry, with a reported fix) |
| 2 | Wyman's revving encounter | in vault: `ms-thrillbillies`; four more sources added, still disputed |
| 2 | Billy's Mud Club chain ending with the chapter | in vault: `ms-thrillbillies` (Rosenberry says yes; KeenGamer and Ofzen say it continues) |
| 2 | Gutterball Moreland 850 on the motel bed | out: the weapon also comes from repeatable Illegal Operations (C4) |
| 2 | Dark Knight Drifter shotgun | out: shop stock (TechWiser says it's not really missable) |
| 2 | Vicki, Victor Maravilla, Bryson Powers cards; Help Me and Wizard Wang magazines | in vault |
| 2 | Pick Up a Gun, New Look, How Do I Look? errands | in vault: `m-new-look`, `m-how-do-i-look`. The clothes are shop stock |
| 2 | Linda's rent and Lucia's necklace | in vault: `m-behind-on-payments`, `d-necklace-collateral`, `ms-lucias-necklace` |
| 2 | Dunk's trailer loot sale | out: Dunk is still buying in Chapter 3 (GTABase, Dunk's Robbery Tips), which supports Rosenberry (2026-12-03) |
| 2 | Kingpin Bowling robbery, Moses jobs and free registration | in vault (`ms-lets-go-bowling`, `ms-moses-sultan`, vault only) |
| 2 | Vicki's strip show, 2am UFO | Vicki: added `ms-vicki-dance` (2026-12-03, closing point found). UFO: out, see `ms-ufo-abduction` (vault only) |
| 2 | Hourglass timed jobs, time trials, iguana contest | out: unnamed or repeatable |
| 2 | '67 Vapid Dominator Buggy lost with Wyman's chain | out: automatic Ultimate Edition reward (C10); Rosenberry only |
| 4 | Boobie's laptop, Del Rio garage and Vanessa's Growler | in vault: `ms-del-rio-boulevard-garage`. GuruGamer places it in Ch4; conflict noted |
| 4 | Bad Driver and Felipe's Impaler | in vault: `m-bad-driver`, `d-felipes-fate`, `ms-collect-felipes-gift` |
| 4 | This Is a Free Call From... (Shayna) | in vault: `m-this-is-a-free-call-from`; Beebom and GuruGamer added |
| 4 | Pete's KZ-59 and hangar safe 3718 | in vault: `ms-petes-kz-59`, now verified (KS, Beebom) |
| 4 | Pete's delivery jobs and Backseat Pilot | out: performance pay. GTABase: each pays $20,000 for all drops on time, less otherwise; none says the jobs close after Chapter 4 (2026-12-03) |
| 4 | Jack Sheepe H&L .38 | out: shop stock (C4) |
| 4 | Francisco's LMG 6 | in vault: `ms-franciscos-lmg-6` |
| 4 | Draquon's Nagasaki SFB 1000 | in vault: `d-keep-or-sell-the-bike`, now verified (PowerPyx, Beebom) |
| 4 | Status Auto Imports free cars | in vault: `d-company-car-picks` |
| 4 | Yasmani's bank vault jobs | out: repeatable robberies (meowdb says robberies return in Ch5) |
| 4 | Eddie's NFT pitch | in vault: `d-eddies-pitch`; amount conflict noted |
| 4 | Randy's Mamba GTC and Thrax | out (see above) |
| 4 | Pegassi Tempesta | out: no deadline given |
| 4 | Family Savings target | in vault: `ms-family-savings-goal`, `ms-bank-cash-before-finale` |
| 4 | Lucia's steroids | in vault: `d-nates-offer` |
| 4 | Ultimate Edition boat | out: automatic reward (C10) |
| 4 | Ammo, armor and ATM cash before the Y Hotel note | in vault: `ms-pocket-cash-before-sunset`; ammo and armor out: shop stock |
| 4 | DWNPLY's K17 | in vault: `ms-dwnplys-k17`. Neither new Ch4 list mentions it; still GTABase only |
| 5 | VC Baby refusal and timed hospital drive | in vault: `d-help-mattia`, `ms-vc-baby-timed-drive-bonus` |
| 5 | Bird in the Hand "Professional" bonus | in vault: `ms-bird-in-the-hand-undetected-bonus` |
| 5 | Doggie Bag storage-room cash | in vault: `ms-doggie-bag-storage-room-cash` |
| 5 | Proceed or Postpone; Mendez; tower; roadblock; Flemming Key | in vault: `d-finale-confirmation`, `d-finale-standoff`, `d-finale-tower-choice`, `d-finale-roadblock-choice`, `d-finale-exit-prompt` |
| 5 | Family Savings before signing Abe's pardon | in vault: `ms-bank-cash-before-finale` |
| 5 | In-mission pickups (KZ-59 by the wreck, armory, workbench rifle, hangar armor) | out: standard weapons and supplies |
| 5 | Devil's Rope Gauntlet, Shortstraw, Final Chapter KVGA-12 | out: Illegal Operation rewards (KS lists them as Ch5 to-dos, not missables) |
| 5 | OSG reward ($50,000, parking spaces) | out: automatic reward |
| 5 | Relationship and Criminal Profile feeding the endings | out: not an item. meowdb only |
| 5 | Penthouse desk computer | out: required mission step |

**Result:** 2 new tracker items (both Ch2), 2 notes upgraded to verified (Ch4), conflicts noted on 6 notes. Ch5 lists agree there's little to miss beyond in-mission pickups and the finale choices, which were already recorded. MetaForge refuses automated fetches for all three chapters, so its lists remain unread.

---

## game-checklists.com missables list (2026-12-03)

Source: https://game-checklists.com/gta6/guides/missables/ (last updated 30 November 2026), read to the end (last entry: "Story missions", then the Points of No Return, Trophies and "What Is Not Missable" sections). Many rows are player reports ("claimed online, not verified"), so a row here counts as one source until a second site agrees. New items were vetted against at least one other site before being added.

| Ch | Entry | Disposition |
| --- | --- | --- |
| P | Lucia's jet-ski escape dialogue in the Prologue | out: contradicted. Only an SEO blog (cut.pro) backs it; GMTreks describes the Prologue as linear. Cosmetic at most. Re-check if a major walkthrough confirms a branch |
| 1 | Balcony meditation (no trophy impact) | in vault: `ms-balcony-meditation`. Source added; sides with PowerPyx that Positive Mental Attitude doesn't need it |
| 1 | Shirley's tasks | in vault: `ms-shirleys-rum`, `ms-steal-the-scooter` |
| 1 | Ring the Bell! | in vault: `ms-ring-the-bell`. Later cutoff (up to Tourist Trap) noted |
| 1 | Donnie's H&L .38 and sunglasses | in vault: `ms-donnies-hl-38`, `ms-donnies-aviators` |
| 1 | Donnie's trailer fence | in vault: `ms-donnies-fence`. Agrees with KS on Clear Skies |
| 1 | Brian's fence | out: no unique content. Low-rate fence; selling before Chapter 1 ends is covered by `ms-donnies-fence` and the cash wipe items |
| 1 | Pipework timing (Mandy's rent) | out: story mission. Claim noted in `m-pipework` Research |
| 1 | Macizo cigar box | in vault: `ms-mandys-cigar-box` |
| 1 | Clean Up After Donnie | out: story mission. Claim noted in `m-clean-up-after-donnie` Research |
| 1 | Find the Lost Drugs | in vault: `ms-find-the-lost-drugs`. Close moved to Tourist Trap start |
| 1 | Lethal By Design and Body Copy | in vault: `ms-house-books-and-magazines` (vault only) |
| 1 | Cash, checking balance, Jason's stash | in vault: `ms-bank-pocket-cash`, `ms-empty-the-floor-stash`, `ms-family-savings-goal` |
| 1 | Parrot stash behind Three Sheets Liquor | added: `ms-parrot-stash`, unverified (GTA BOOM confirms the stash, not the deadline) |
| 1 | Upgrades on Jason's car; big robbery payouts | out: advice, not content. Covered by the Chapter 1 wipe notes |
| 1 | Yacht sunglasses | in vault: `ms-yacht-sunglasses` |
| 1 | Clock Out | in vault: `ms-clock-out` |
| 1 | Lucia's necklace | in vault: `ms-lucias-necklace` |
| 1 | Andy's jacket "not missable" | in vault: `ms-andys-jacket`. **Conflict** noted (call Andy back after escaping); window unchanged |
| 1 | Jason's Dinka Enduro and Crest Kayak (Ultimate) | out: automatic reward. Nothing the player can do keeps them |
| 1 | Repairs on Jason's house | in vault: `ms-house-repairs` |
| 1 | Flowers, groceries, haircut | in vault: `ms-flowers-for-lucia`, `ms-homecoming-groceries`, `ms-homecoming-haircut` |
| 1 | Shirley's Penumbra | in vault: `ms-steal-the-scooter` Notes |
| 1 | Free Ganado Retro Build | in vault: `ms-ganado-retro-build`, now verified |
| 1 | Key Lento yard sale (Gator Howling Moon T-shirt) | added: `ms-key-lento-yard-sale`, verified (VULKK) |
| 1 | Home console games | out: the same page says the console returns later |
| 2 | Starlet Motel safehouse | out: no content lost by itself; motel items are recorded individually |
| 2 | Linda's rent and the necklace | in vault: `m-behind-on-payments`, `d-necklace-collateral` |
| 2 | Wyman's Dominator in the motel lot | in vault: `ms-thrillbillies` |
| 2 | Help Me Help You Help Me, Wizard Wang | in vault (vault only) |
| 2 | Victor Maravilla card (not missable) | in vault: `ms-victor-maravilla-card` (vault only). Agrees |
| 2 | Vicki card (disputed) | in vault: `ms-vicki-card`. Conflict noted |
| 2 | Bryson Powers card (not missable) | in vault: `ms-bryson-powers-card`. **Conflict**: kept on the tracker, marked disputed |
| 2 | Thrillbillies (not missable) | in vault: `ms-thrillbillies`. Source added to the "strand continues" side |
| 2 | Arthur Morgan's hat (not missable) | in vault: `ms-arthur-morgan-hat` (vault only). Agrees |
| 2 | Dr. Bill's cash | in vault: `ms-dr-bill-cash` |
| 2 | Shotgun on the motel bed | out: Gutterball Moreland 850, also from repeatable Illegal Operations (C4) |
| 2 | Island Poacher FF-50 | in vault: `ms-island-poacher-ff-50`, now verified |
| 2 | Vicki's dance at Delights | added: `ms-vicki-dance`, unverified (cutoff conflict with VidaExtra) |
| 2 | Delights pool game | in vault: `ms-delights-pool-game`. Sides with "club reopens" |
| 3 | Race Against Yago | in vault: `ms-race-against-yago` |
| 3 | Halifax follow-up | in vault: `ms-call-halifax-back` |
| 3 | Monty's 1992 | in vault: `ms-montys-1992-pistol` |
| 3 | Del Rio garage (Growler) | in vault: `ms-del-rio-boulevard-garage` |
| 3 | Red drug bag in Bricked Up | in vault: `ms-bricked-up-red-bag` |
| 3 | Snapmatic garage and 1010 Cheetah | added: `ms-1010-cheetah-garage`, unverified (meowdb confirms the garage and car, not the deadline). Likely the owner's "Statmatic posts" item |
| 3 | Passion B.C. | in vault: `ms-passion-bc-book` |
| 3 | Two Pricks in the Bush (not missable) | in vault: `ms-two-pricks-in-the-bush`. **Conflict**: kept on the tracker, marked disputed |
| 4 | Bad Driver! | in vault: `m-bad-driver` |
| 4 | This Is a Free Call From... | in vault: `m-this-is-a-free-call-from` |
| 4 | Shitzu Typhoon Squalo (Ultimate) | added: `ms-typhoon-squalo`, unverified (Timesaver agrees, but both may trace to nettoge) |
| 4 | Sunset point of no return; Chapter 4 ending choice | in vault: `m-sunset` and the Chapter 4 decisions |
| 5 | Final mission ending; BuckMe $2M savings ending | in vault: `d-finale-*`, `ms-bank-cash-before-finale` |
| Any | Magazines in story locations, hourglass missions, optional missions, some fences, no mission replay | out: general advice; specific cases recorded individually |
| Any | Criminal Profile above Irredeemable | out: a playstyle state, not content. It feeds `d-finale-exit-prompt` |
| Any | Finish Andy, Bret, Tyrone and Pilot Pete chains before the finale | out: precaution only. The page doesn't say the ending closes them |

**Result:** 5 new tracker items (1 verified), 2 notes upgraded to verified, 1 deadline tightened, 4 conflicts noted on tracked items (Andy's jacket, Bryson Powers, Two Pricks, Vicki card).

---
## C10 — Edition and pre-order content

Sources: GamerGuides (Ultimate Edition rewards) and AllThings.How. The GTABase editions page returned 404.

| Entry | Edition | Disposition | Notes |
| --- | --- | --- | --- |
| Wyman's Classic Car Collection | Ultimate | added: `ms-wymans-classic-cars` | |
| Two exclusive robberies | Ultimate | see C14 (2026-12-04) | GamerGuides (reread) confirms two exclusive robberies but still names neither. GTABase names one, the PTT Youngin$ store (next row). The second is still unnamed after a 2026-12-07 search (GamerGuides, PowerPyx, KeenGamer, Vice, Dexerto). KeenGamer says the PTT store refills and doesn't count for 100%, so `out: repeatable` |
| PTT Youngin$ illegal goods store (a raid on a gang compound) | Ultimate | see C14 (2026-12-04) | GTABase (claiming Ultimate Edition benefits): a compound in Southside, Vice City, that shows up under Robberies in Chapter 1 once you get near it. It doesn't say whether it closes or repeats. Its PTT Youngin$ K17 is already out as a repeatable hideout weapon (C4) |
| Ganado Retro Build | Ultimate | settled 2026-12-04: correction reported for `ms-ganado-retro-build` | GTABase (claiming Ultimate Edition benefits) agrees with AllThings.How: an Ultimate Edition build for Jason's Ganado at Coastal Auto Care, after Just a Scratch, Chapter 1 only. The note should say "(Ultimate Edition)" in its name and `opens_note` (Data Spec edition rule). Left for the agent that owns that note's facts |
| Maibatsu Tropical Manchez | Ultimate | out: edition reward at a fixed spot (2026-12-04) | game-checklists' standout list (#15, Vice City): an Ultimate Edition reward. GTABase and GamerGuides don't list it. One of the 9 edition standouts KeenGamer counts |
| '67 Vapid Dominator Buggy | Ultimate | out: automatic reward | It's also Wyman's starting car |
| '95 Grotti Cheetah | Ultimate | out: automatic reward | |
| Shitzu (Shizu) Typhoon Squalo | Ultimate | added: `ms-typhoon-squalo` (unverified) | Reported Chapter 4 only, with a weapons crate (game-checklists, Timesaver). Was out: automatic reward |
| '55 Vapid Stanier | Ultimate and Vintage Vice City Pack | out: automatic reward | Shore Court garage, Ocean Beach |
| Jason's safehouse vehicles (Dinka Enduro, Crest Kayak) | Ultimate | out: automatic reward (rechecked 2026-12-04) | GTABase: at Jason's house, Chapter 1 only. game-checklists: they go with the house when Chapter 1 ends. No garage exists before Chapter 2, so nothing saves them |
| Stock 305, Sara's Unisex Salon, Electric Fang Tattoo, Rideout Customs, One-Eyed Willie's, Goodtime Gear | Ultimate | out: shops | |
| 4 outfits (Jason: Hawaiian shirt set, pastel linen suit; Lucia: denim co-ord, sequin mini dress) | Ultimate | out: shop stock | |
| Duval Signature ES9, Caminos Signature K17, Hawk & Little Morgan | Ultimate | out: Ammu-Nation stock | |
| Vintage Vice City Pack: linen suit, sequin dress, palm-tree weapon pattern | Pre-order | out: automatic reward | The pack has no missions |

**Follow-up:** add an `edition` field (`standard` / `ultimate`) to the Data Spec, the exporter and the app, so Ultimate Edition items can be hidden for players who don't own it. For now, the edition is in the item's name.

---

## Fail-state check (2026-12-02)

The owner's question: can side content be lost by shooting the person, failing it, or just driving past, even if the reward never expires? GTABase's Strangers index states the general rule: once a strand has started it stays available, even after the story, apart from a few time-sensitive missions marked missable. Not doing something yet doesn't lose it. The losses that do exist happen *inside* an encounter: a reward left behind, a giver killed, or jobs done out of order.

Sources: GTABase detail pages for 14 encounters, Gfinity, Beebom, gta6.house and RareThief (furry), Showgamer, Outputlag, Game Rant, PowerPyx. GameSpot's "All Missable Missions" list, PSNProfiles and TrueAchievements refused automated fetches (403), so player reports of killing strangers weren't read.

| Item | Can it be lost? | Result |
| --- | --- | --- |
| No Paws Clause (furry) | Yes: drive past or wait and the police kill Chase. Gfinity says you can't get it again; gta6.house agrees. No page says it respawns | `ms-furry-dw-9` was already shown (look out, Ch3+). Now has independent sources; Rockridge spot and a Ch5 sighting added |
| Defeat Satan | The Comshot must be picked up before you leave; provoking the hosts "ruins" it (GTABase) | `ms-defeat-satan` back on the tracker, `hard`, unverified. 2026-12-04: now a lookout with `ev-defeat-satan`; bringing your partner keeps the garage shut |
| Manhunt (Hyde Island) | The FF-50 is lost if you leave the island without it (GTABase) | added: `ms-island-poacher-ff-50`. 2026-12-04: lookout, `permanent`, with `ev-manhunt-hyde-island` |
| Missing Persons | Going in together ends it at once; the relationship boost is solo only (GTABase, Hold to Reset) | `d-missing-tourists-warehouse` verified, recommendation now "go alone" |
| Steal the Gold Blammer | Yasmani may skip it if you do That's Where the Money Is… first (GTABase) | added: `ms-gold-blammer` |
| Buddy? (Kyle) | The $5,000 is lost if Kyle kills the police first; either ending counts (PowerPyx) | in vault: `d-kyle-buddy-ending` |
| Check Out McKittrick Farm | Kyle dying may break his strand (player reports) | in vault: warning in `m-check-out-mckittrick-farm` |
| Attend Eddie Acosta's Party | Game Rant says missable, Outputlag says not, neither gives a trigger | noted in `m-attend-eddie-acostas-party` |
| UFO Abduction | No loss stated. You can give up and retry the egg room | stays vault only |
| Veteran Hunted | No loss stated. The SM-69 is also in Ammu-Nation lockers | stays vault only |
| Hit Avery Pawn, Impounded Vehicle | No loss stated. The car can also be recovered through Scooter Bros | stay vault only |
| It's a Date! | GTABase: skipping it has no consequences | stays vault only |
| Mushroom Trip, Scarlet Sun, Skunk Ape, Dive Sites, Bret's decks | No loss stated; dives and decks stay open after the story | out (C2) |
| Retest Freddie's Defenses | Choosing Leave at the hurricane warning sends you into the storm, but no loss is stated | decision recorded: `d-freddie-hurricane` (Stay costs relationship; no loss) |

**Events sweep (2026-12-04):** the same question asked of every event (drive past, fail, kill or anger the person, leave the reward, wrong chapter or time of day).

| Event | Can it be lost? | Result |
| --- | --- | --- |
| Naked Gene | Yes: telling his wife the truth gives no watch (Dexerto, GTABase). Repeats unknown | added: `ev-naked-gene`, `ms-haute-grandeur-watch` (lookout, unverified) |
| Wounded hunters | Refusing lets the hunter bleed out (holdtoreset). Seven spawn points (Dexerto), repeats unknown | unchanged: lookout, unverified |
| Drug-plane landing | Sources silent; night only | `ev-drug-plane-landing` now `missable: true`; `ms-midlife-crisis-vf5` stays a lookout, unverified |
| Valet mix-up | Tied to the Chapter 4 hotel stay (KS, unconfirmed); no other way to lose it stated | added: `ev-valet-mix-up` |
| Ghost Ship | No: a missed ship returns the next night (holdtoreset) | out; `ms-cursed-knife` logged `missable: false` |
| Wyman's revving scene | Can't be triggered after the motel, but the Mud Club invite comes in Coffee Break (PowerPyx), so nothing known is lost | out; noted on `ms-thrillbillies` |
| Iguana bet, Mushroom Trip, UFO Abduction, yard sale | No loss stated | out |
| Robot doll warehouse, Scarface motel | Sources silent on leaving the card or gun | kept `missable: false` (open question) |
| Cool Dog ride | Happens once, but only cash is lost | `missable: false` |

General rule found (timesaver.gg, summarising several outlets): finished events don't return; driven-past events come back after a cooldown.

Still unknown: whether killing a stranger outside a mission ends their strand. No guide read says so. The PSNProfiles thread (unread, 403) reportedly has a player who killed Kyle and still got the trophy. Re-check when a source covers it.

---

## Category counts (2026-12-04)

A quick pass for how big each catalogue is, so the sweeps know what "done" looks like. Counts are the sources' own, and the sources disagree with themselves in places, noted below. Sources: GTABase missions, properties, weapons, vehicles, random-events and trophy pages; Dexerto's easter-egg index; GameLeap's collectibles and 100% article; Neon Lights Media's trophy list. Mobalytics (403), TheGamesWiki (429), playnews.gg (403) and GTABase's businesses page (404) couldn't be read.

| # | Catalogue | Count | In the vault | Notes |
| --- | --- | --- | --- | --- |
| C1 | Story missions | 109 (GTABase) | 109 `m-` notes | Prologue 1, Ch1 24, Ch2 18, Ch3 30, Ch4 27, Ch5 9. Other sites count 91 to 119 by different rules |
| C2 | Optional missions | 27 cards on GTABase's mission index (it says 26) | All matched, see C2 | 8 tagged missable by GTABase. The 91 Strangers & Freaks entries are a separate GTABase list |
| C3 | Easter eggs | 35 (Dexerto) | All resolved (2026-12-04) | 15 events, 8 scenery, 3 garage cars (C5), 1 covered by C2 |
| C4 | Weapons | 207 total; "over 120" or "130" unique variants (GTABase, both on one page) | ~130 ledger rows | 180 rows marked NEW. 66 standard-issue weapons count for 100% (50 needed) |
| C5 | Vehicles | 599 or "around 300" (GTABase, both on one page); 281 Standout Vehicles in 25 sets (KeenGamer: 271 base game, 9 Ultimate Edition, 1 GTA+) | 18 vehicle `ms-` notes (2026-12-04) | GameLeap and PowerPyx: 277 base models, 200 needed for 100%. game-checklists lists how each standout is found (see C5) |
| C7 | Stat upgrades | 10 one-time boosts in 9 places (GTABase stat-boost article, gtaboss, Dexerto), plus training and meditation | All logged, see C7 | Only Kyle's strawberry is reported as missable |
| C8 | Collectibles | See C8 below | Collectible cards and books only | Nothing on the 100% list is called missable (PowerPyx and Red Bull), except possibly the Chapter 1 balcony meditation |
| C9 | Trophies | 55 (1 Platinum, 2 Gold, 6 Silver, 46 Bronze; 28 hidden) | `ms-lets-go-bowling` only | Missable: only Positive Mental Attitude is ever named, and it's disputed (`ms-balcony-meditation`) |
| C11 | Properties | 15 base-game garages (8 bought, 7 free), 3 edition garages, 5 safehouses, 0 businesses | 2 garages | GTABase's own summary says 12 garages and 18 vehicles; its lists add up to more |
| C12 | Random events | 560 map locations (GTABase), many repeats | 5 | Logging every distinct event is an open question for the owner |

### C1 — Story missions (GTABase, read to the end 2026-12-04)

Last entry seen: "109. The End of the Road". Every main mission on the index matches a vault note. Two go by other names in the vault: Play Nurse is `m-take-care-of-jason` and Got Pills? is `m-painkiller-supplier` (both aliases are already in the notes). GTABase's index skips number 76 and shows 26 Chapter 4 cards against its own count of 27. The vault's 27th is `m-blood-sweat-and-gear`, which has its own GTABase page but isn't on the index, so it's probably the missing card. The ledger's earlier figure of 123 mixed in optional entries.

### C8 — Collectibles and Collections (GameLeap and PowerPyx, 2026-12-04)

GameLeap's counts now have a second source: PowerPyx's 100% Completion guide (https://www.powerpyx.com/gta-6-100-completion-checklist-guide/, read to the last entry, "100 of 255 Animals studied") agrees on every total below except WAiNK, where it gives 108. PowerPyx says "Nothing is missable for 100% Completion", and Red Bull says the same (C13). Each category is logged here as a count, not as notes. Single collectibles that a story window can close already have their own notes in Collectibles.

| Collection | Total | Needed for 100% | Disposition |
| --- | --- | --- | --- |
| Collectible cards | 480 in 18 sets (both) | 15 sets (Don't Touch My Deck needs 3) | out: not missable as a set. Cards tied to a window are in vault: `ms-vicki-card`, `ms-bryson-powers-card`, `ms-victor-maravilla-card` and others under Collectibles |
| WAiNK locations | 108 (PowerPyx: 31 landmarks, 35 curiosities, 23 sculptures, 4 Peewees billboards, 15 no-flusher tags); GameLeap "over 100" | 100 (You WAiNKer!) | out: not missable. The 1010 murals and No Flusher trail are in vault as garages (`ms-1010-cheetah-garage`, `ms-no-flusher-garage`) |
| Magazines, books and comics | 27 plus 7 book swaps (both) | 30 of 34 | out for 100%. Copies inside story buildings are in vault: `ms-house-books-and-magazines`, `ms-passion-bc-book`, `ms-two-pricks-in-the-bush` and others |
| Cocaine Flamingos | 125 (both) | 100 | out: not missable |
| Unique playlists | 2, from 5 poster scans (PowerPyx) | 2 | out: not missable (no timing noted by either) |
| Discovered Styles | 79 (PowerPyx: 13 Jason magazine styles, 15 Lucia magazine styles, 17 magazine tattoos, 34 luxury watches) | 70 | out: not missable. PowerPyx's watch page (https://www.powerpyx.com/?p=382295): one watch (the Silver Ashore) is a solo, morning-only random event. `ms-security-expert-bedroom-watch` is in vault |
| Meditation spots | 18 at 10 places, both characters (both) | 15; the trophy needs 18 | in vault: `ms-balcony-meditation` (disputed). PowerPyx notes no timing |
| Kenton's underwater discoveries | 7 dive sets, 33 discoveries (both) | 5 sets and all 33 | out: not missable. PowerPyx: Kenton comes back between Chapters 2 and 3 and his quests stay after the story |
| Vehicle scans | 277 base models (both). The 280 standouts don't count | 200 | out: not missable |
| Animals | 255 (both) | 100, binoculars only | out: not missable |
| Stunts | 397: 130 jumps, 202 under bridges, 40 knife flights, 25 base jumps (PowerPyx; GTABase trophy list) | 300; Cunning Stunts needs 250 | out: not missable. Three stunt sets give vehicles, logged under C5 |

Also on the 100% list: all robberies, Bret's hunting decks, shooting ranges, drone races, and $100,000 of narcotics fenced. Activities: 9 types (Master of None), 80 challenges (One Last Thing needs 50).

### C9 — Trophies (GTABase, all 55; Neon Lights Media)

Both agree on 55 and the grade split. Only one is ever called missable:

| Trophy | Disposition | Notes |
| --- | --- | --- |
| Positive Mental Attitude (all 18 meditations) | in vault: `ms-balcony-meditation` (`completion: none`) | GTABase: possibly missable, unconfirmed. Neon: missable if Tourist Trap starts first. PowerPyx and a player's screenshot: not needed |
| Let's Go Bowling | in vault: `ms-lets-go-bowling` | |
| Strangers & Freaks, strand trophies | see C2 | |
| Little Boxes | out: not missable | All 8 bought garages. The free garages don't count |
| The other 50 | out: story or open after the story | GTABase: nothing on the 100% list can be missed |

Other permanent things the trophy guides mention: an Irredeemable criminal profile is permanent (GTABase), and typing a cheat switches off trophies and saving for that session.

### C11 — Properties and garages (GTABase properties page, 2026-12-04)

**How garages work** (GTABase): Jason and Lucia each have one personal vehicle. Every garage spot adds one stored vehicle. The 8 garages for sale come from the Vice City Real Estate app, which arrives just after Daily Driver (Chapter 2), each with 1 spot. Nothing read says what happens to a reward vehicle when no spot is free. That's why vehicle records now carry `garage` (Data Spec).

| Garage | How you get it | Spots | Disposition |
| --- | --- | --- | --- |
| 8 Real Estate app garages ($5,000 to $50,000) | Bought, from Chapter 2 | 1 each | out: shop stock |
| Port Gellhorn Station Garage | After Daily Driver (Ch2) | 1 | out: automatic reward |
| Thompson Court Garage | After Company Cars (Ch4) | 2 | out: automatic reward |
| NE 15th Street Garage | After Operation Savage Glory (Ch5) | 2 | out: automatic reward |
| Pegassi Residences Garage | After Operation Savage Glory (Ch5) | 3 | out: automatic reward |
| Southside Storage | Find all five 1010 murals; 1010 Cheetah inside | 1 | in vault: `ms-1010-cheetah-garage` |
| Del Rio Boulevard Garage | Vanessa's laptop (Ch3), code 92665; car inside | 1 | in vault: `ms-del-rio-boulevard-garage` |
| Domestic Timbers | Randy's Wish List (Supply & Demand), with a Tempesta | 1 | added (vault only, 2026-12-04): `ms-domestic-timbers-tempesta`. GTABase (Collect the Tempesta) and KeenGamer agree on the car and garage after Delivery Day; neither gives a deadline |
| Caledonia Boulevard Garage | GTA+ members, Chapter 3 | 1 | out: membership content (see C10) |
| Paradise Garage | Ultimate Edition | 1 | out: automatic reward (see C10) |
| Shore Court Garage | Pre-order bonus, with the '55 Stanier | 1 | out: automatic reward (see C10) |
| Sabal Circle garage (graffiti trail) | Not on GTABase's list | ? | in vault: `ms-no-flusher-garage` |
| 5 safehouses (Key Lento, Starlet Motel, Bayside, The Y Hotel, Pegassi Towers) | Story | 0 | out: story. They can't be bought and add no spots |

GTABase lists no businesses.

---

## C13 — 100% Completion checklist (Red Bull, 2026-12-04)

Source: https://www.redbull.com/au-en/gta-6-100-percent-checklist, read to the end. The checklist only shows after the story, but earlier progress counts. 35 requirements in three groups (12 Story & Tasks, 20 Exploration & Activities, 3 Discoveries). Red Bull says nothing on it can be missed, and that single optional tasks can expire without hurting the total. That's one source, so each row still points at the catalogue that has to prove it. Reward: the A Long Road trophy (C9).

Second source (2026-12-04): PowerPyx's 100% Completion guide (https://www.powerpyx.com/gta-6-100-completion-checklist-guide/), plus its pool (https://powerpyx.com/gta-6-all-pool-opponent-locations) and video game (https://powerpyx.com/gta-6-all-video-game-locations) pages. It agrees on all 35 targets and says nothing on the list is missable, so the activity rows below are out on two sources.

| Requirement | Target | Disposition | Notes |
| --- | --- | --- | --- |
| Complete the story | 91 main missions | see C1 | GTABase counts 109; sites count by different rules |
| Optional tasks | 100 | see C2 | |
| Gang Operations | 39 of 39 | see C14 | All needed, so one that closes would block 100% |
| Bank jobs | 22 of 22 | see C14 | All needed |
| Payday loan jobs | 7 of 7 | see C14 | All needed |
| Smash 'n' Grabs | 34 of 35 | see C14 | |
| Stick-ups | 50 of 91 | see C14 | |
| Bank vaults | 8 of 8 | see C14 | All needed |
| Fence sales: drugs $100,000, jewellery $100,000, marked banknotes $250,000, vehicles $200,000 | 4 requirements | see C14 | Totals, so a closed fence only matters if no other buys the same goods |
| Kenton sets, card sets, WAiNK, underwater discoveries, magazines, meditations, Cocaine Flamingos, playlists, Styles | 9 requirements | see C8 | Targets match GameLeap's |
| Unique races | 30 of 40 | out: not missable (2026-12-04) | PowerPyx: race icons show up within about 100 m, no timing noted. 10 spare. Whether the timed Race Against Yago (`ms-race-against-yago`) is one of the 40 isn't stated; even so, 30 of 40 leaves room |
| Race challenge gold medals | 10 of 13 | out: not missable (2026-12-04) | PowerPyx: pick the easiest 10, no timing noted |
| Shooting range gold medals | 42 of 42 | out: not missable (2026-12-04) | PowerPyx: two ranges, $5 waiver each, no timing noted. Every course's gold at a range also gives a one-time Focus boost (C7, `ms-shooting-range-focus`) |
| Video games | 4 of 4 | out: not missable (2026-12-04) | PowerPyx (video games page): Tenebrae Lux, Street Trash III and Time Jackers Rewind are on the home TV console; Bang For Your Buck is only on arcade cabinets (one outside Bargain World, Port Gellhorn). The TV games are out of reach in Chapter 2 and come back from Chapter 3 and after the story. Only starting each counts |
| Pool opponents | 5 of 7 | out: not missable (2026-12-04) | PowerPyx (pool page) lists all 7: The Rusty Anchor (Key Lento), Skeeter's (Hamlet), Zotico's (Balsero), The Thirsty Wolf (Belville), Jacob's Tavern (Milport), Delights Cabaret (Port Gellhorn) and Kowaachobee Cafe & Bar (Buckskin Swamp). **Delights is one of the 7**, and PowerPyx says it reopens later if missed in Chapter 2. That backs KeenGamer and game-checklists against the Chapter 2 deadline on `ms-delights-pool-game` (correction reported). The Rusty Anchor opponent is sometimes absent; come back later |
| Mini golf | 2 of 3 | out: not missable (2026-12-04) | PowerPyx: King Gator Adventure Golf, Frontier Adventure Golf and Dino Golf Challenge; the two big golf courses don't count |
| Basketball hoops | 90 of 100 | out: not missable (2026-12-04) | PowerPyx: one score per hoop, filterable on the map |
| Drone time trials | 42 of 42 | out: not missable (2026-12-04) | PowerPyx: 14 places with 3 races each; beat par on the first two, just finish the third |
| Stunts | 300 of 397 | see C8 | The Cunning Stunts trophy needs 250 |
| Challenges | 70 of 80 | out: not missable (2026-12-04) | PowerPyx: all open from the start; it suggests leaving them for last |
| Bret's target decks | 15 of 15 | see C2 | Decks stay open after the story (fail-state check) |
| Vehicle scans | 200 of 277 | see C8 | |
| Standard weapons | 50 of 66 | see C4 | |
| Animal species | 100 of 255 | see C8 | |

---

## C14 — Robberies, crime jobs and fences

Resolved 2026-12-04 (no per-job lists exist; GTABase's 100% guide says the map's Robberies filter tracks each type). Counts are Red Bull's (C13), confirmed by GTABase's 100% guide (https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist). Fences from GTABase's and PowerPyx's fence guides (https://www.gtabase.com/gta-6/articles/gta-6-fence-locations-all-fences-what-they-buy, https://www.powerpyx.com/gta-6-all-fence-locations/). Earlier note: The inclusion rule leaves repeatable jobs out, but Steal the Gold Blammer shows a job can vanish if others are done first, and 100% needs every Gang Operation, bank job, payday loan job and vault. So each type needs its list walked to confirm nothing closes. Quick missables guides put this area on their lists too: Stealthy Gaming lists Yasmani's vault jobs, and Gameriv lists registering cars with Moses before Checking Out (https://stealthygaming.com/?p=38442, https://gameriv.com/gta-6-all-points-of-no-return/, both 2026-12-04). Fences that close at a chapter change were found in earlier sweeps (below).

| Entry | Disposition | Notes |
| --- | --- | --- |
| Gang Operations (39) | out: repeatable, not missable | GTABase's 100% guide: 19 are marked by the story; if you miss a valuable the location respawns, after a long wait. GTABase and Red Bull (C13) both say nothing on the 100% list can be missed and all of it can be done after the story. No per-location list exists (the map filter tracks them) |
| Bank jobs (22) | out: repeatable, not missable | GTABase: unlock after Credit Check (Dye Pack Jammer). Small banks need the cash drawer and safe. ATM jobs aren't part of this count. No closure stated by any source |
| Payday loan jobs (7) | out: free-roam robberies, not missable; Yasmani's tip added: `m-yasmanis-payday-loans-jobs` | GTABase and KeenGamer: unlock after Credit Check. KeenGamer lists all 7 (Hamlet ×2, Southside, Little Cuba, Rockridge, La Perle, Port Gellhorn) and says stores reopen after a robbery. Yasmani's job covers two of them |
| Smash 'n' Grabs (35) | out: repeatable, not missable | GTABase: pawn shops open after Coffee Break, jewellery stores after Yasmani's Jewelry Jobs; each must be robbed once with its safe and cases. Hit Avery Pawn is one of the pawn shops (C2). Whether the job in `ms-twist-wrist-smash-grab` counts as one isn't stated |
| Stick-ups (91) | out: repeatable, not missable | Only 50 of 91 needed. No closure stated |
| Bank vaults (8) | out: repeatable, not missable; missions added: `m-thats-where-the-money-is`, `m-tail-the-security-van` | GTABase: the vaults open with That's Where the Money Is… (after VCIA Takedown); after it, Yasmani's $10,000 van tips can be bought again and again. Steal the Gold Blammer is in vault: `m-steal-the-gold-blammer`, `ms-gold-blammer` |
| Yasmani's ATM jobs (3 marked ATMs) | added: `m-yasmanis-atm-jobs`, `ms-yasmanis-atm-jobs` | The only job type found that closes: the tip's ATMs are full for one in-game day (GTABase, PowerPyx). Not on the 100% list |
| Robbery tips: Dunk, Tyrone | added: `m-dunks-robbery-tips`, `m-tyrones-robbery-tips` | See C2. Fail-state check (2026-12-04): no loss found on GTABase for either, or for Yasmani's payday loan jobs, Tail the Security Van and That's Where the Money Is… (C2's fail-state check) |
| Hit Avery Pawn, Hit Kingpin Bowling | in vault: `m-hit-avery-pawn`, `ms-hit-avery-pawn`, `m-hit-kingpin-bowling`, `ms-lets-go-bowling` | See C2 |
| Brian's fence (Key Lento) | out: no unique content | Opens after Lab Fees (GTABase); closes after Chapter 1 (PowerPyx). Fence totals count any fence, so it doesn't matter for 100% |
| Donnie's fence (Key Lento) | in vault: `ms-donnies-fence` | Closes after Swamped (PowerPyx) |
| Dunk's fence (Port Gellhorn) | out: no closure | Opens after Slam Dunk (GTABase); paused during part of the story, back afterwards (PowerPyx) |
| Tyrone's fence (La Perle) | out: no closure | Opens after Here, Kitty Kitty; best for narcotics. Still open after the story (PowerPyx) |
| Yasmani's fence (Little Cuba) | out: no closure | Opens after Boobie Time; best for jewellery and marked bills. Still open after the story (PowerPyx) |
| Moses (cars, Port Gellhorn) | out: no closure | Opens after Moses; cars without a tracker only. Still open after the story (PowerPyx) |
| Randy (cars, Balsero) | out: no closure | Opens after Clonin' Keys, Makin' Gs; high-end cars. Still open after the story (PowerPyx) |
| Fence sales for 100% (drugs, jewellery, marked bills, vehicles) | out: not missable | Totals, and Tyrone and Yasmani buy all three kinds of loot after the story, while Moses, Randy and the Pay 'n' Sprays take cars. So no closed fence can block them |
| Moses's car registration | in vault: `ms-moses-sultan` (vault only) | Gameriv lists registering cars before Checking Out as missable; the re-check against Gameriv wasn't done on 2026-12-04 (fetch limit). Backlog |

---

## Waiting on the owner

| Item | Candidates |
| --- | --- |
| Jewelry store break-in with a QTE and a mask | `m-mall-rats`, `m-yasmanis-jewelry-jobs`, `ms-hit-avery-pawn`, `d-credit-check-masks`, Steal the Gold Blammer |
| "Parking garage missions" | No Paws Clause's garage, `ms-del-rio-boulevard-garage`, `ms-no-flusher-garage` |
| "Statmatic posts" for the "Ultimation car" | Likely `ms-1010-cheetah-garage` (Snapmatic post, free garage, 1010 Cheetah; added 2026-12-03). Earlier guesses: No Flushers tags (`ms-no-flusher-garage`), Wyman's WAiNK scan spots |
| Vice City Pack "missions" | The pack has no missions |
