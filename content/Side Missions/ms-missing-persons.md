---
created: "2026-12-05T18:00"
type: gta-missable
id: ms-missing-persons
name: "Missing Persons"
clue: "A tip line job"
for_mission: m-missing-persons
missable: true
kind: side-mission
tracking: checklist
start: you
severity: permanent
protagonist: any
opens_mission: m-gellhorns-missing-tourists
opens_when: complete
opens_chapter: ch02
opens_note: "The tip line asks you to come back once Gellhorn's Missing Tourists is done"
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "One guide says finish it in Chapter 2, because starting it in Chapter 3 may soft-lock it. Others give no deadline, so it may stay open"
closes_by: "Gamerch (hedged), Output Lag"
closes_alt: "later: can be finished after the move to Chapter 3, with a manual save first (NiaDB / meowdb). never: no deadline given (GTABase, GamesFuze, VGC, Kotaku, Playday; KeenGamer says it can be started in Chapter 2 or later). never: The Click says there is no cutoff at Checking Out, only that finishing in Chapter 2 is convenient. never: Dork says the missing-people quest stays open after Chapter 2"
hint: "If the tip line asks for a follow-up, do it before you leave Port Gellhorn."
trigger: other
trigger_hint: "The tip line asks you to come back alone to the warehouse across from Moses' shop"
response:
time_limit:
completion: unknown
location: "Warehouse across from Moses' shop, Port Gellhorn"
requires: []
reward:
spoiler: standard
verified: false
reviewed: 2026-12-05
sources:
  - "https://gamerch.com/gta6/1034369"
  - "https://outputlag.com/guides/gta-6-missables/"
  - "https://www.theclick.gg/?p=131750"
  - "https://www.ofzenandcomputing.com/how-to-find-the-serial-killer-in-gta-6-missing-persons-quest/"
  - "https://www.keengamer.com/articles/news/gta-6-title-update-930-087-001-fixes-progress-blockers-and-missing-story-missions/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Missing Persons

## What

The follow-up to Gellhorn's Missing Tourists: the tip line asks you to return to a Port Gellhorn warehouse.

## How

Once the tip line calls you back, go to the warehouse across from Moses' shop before you start Checking Out.

## Notes

- The warning for [[m-missing-persons]]. Also called: Kelly County Missing Persons.

## Research

- 2026-12-05: Gamerch's missables list (Japanese) says to finish it in Chapter 2, and that starting it in Chapter 3 may soft-lock it. No other source gives a deadline (GTABase's mission page doesn't). Per the owner, the earliest claimed close is used as a placeholder, and the other claim is kept in `closes_alt`. One hedged source, so `verified: false`.
- 2026-12-07: Looked for a second source on the deadline. GamesFuze, VGC, KeenGamer, Kotaku and Playday all cover the tip line quest (poster at the Starlet Motel, warehouse across from Moses' garage, call-back after the third body) but none gives a deadline; KeenGamer says it can be begun "during Chapter 2 or later". So the Chapter 3 soft-lock warning still rests on Gamerch alone; placeholder kept, `verified: false`. Sources read: https://gamesfuze.com/guides/gta-6-strangers-freaks-missing-persons-mission-guide/ , https://www.videogameschronicle.com/guide/gta-6-serial-killer-missing-persons-locations/ , https://www.keengamer.com/articles/guides/gta-6-all-missing-persons-locations-and-serial-killer-walkthrough/ , https://kotaku.com/one-of-gta-6s-best-and-creepiest-side-quests-is-easy-to-miss-2001003290 , https://playday.one/2026/11/24/gta-6-missing-persons-guide/
- 2026-12-07: NiaDB's missables page (https://meowdb.com/gta6/missables, player reports) files it under what stays open at the end of Chapter 2: it can be finished after the move, but make a manual save first because some players found Jason greyed out afterwards. That contradicts Gamerch's soft-lock claim only partly (both point at a risk around the move). Added as a `later:` claim in `closes_alt`; placeholder unchanged.
- 2026-12-11: Missables audit: Output Lag says to finish it in Chapter 2, because starting it in Chapter 3 can soft-lock it. That's a second site for the placeholder, but six sites still give no deadline, so it stays `verified: false` as a dispute.
- 2026-12-15 (deep dive): The Click says there is "no established permanent cutoff at Checking Out"; finishing in Chapter 2 is only convenient. It ties the Chapter 3 character-switch problem to a bug, and says the 30 Nov title update (930.087.001) fixed a Chapter 3 switch bug "after Missing Tourists". KeenGamer's patch-notes article confirms that fix line but never mentions Missing Persons, so whether it covers this case is not stated. Of Zen and Computing (Nov 24, with a December status note) gives no deadline, calls Chapter 2 the "safe route", and says Jason can stay greyed out in Chapter 3 with no confirmed fix, so a manual save before the warehouse meeting is advised. Still a dispute (Gamerch and Output Lag against seven sites with no deadline); `verified: false`.
- 2026-12-20 (missables sweep): Dork says the quest stays open after Chapter 2 (added to the never side). lootmapped warns of a Chapter 3 soft lock tied to calling the tip line and says to save first, which matches the NiaDB advice already in `closes_alt`. Sortir à Paris lists the wanted-poster investigation as a Chapter 2 to-do. Placeholder unchanged.
