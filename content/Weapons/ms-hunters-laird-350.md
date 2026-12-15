---
created: "2026-12-04T12:00"
type: gta-missable
id: ms-hunters-laird-350
name: "Hunter's Laird 350"
clue: "Hunters in the marsh"
missable: true
kind: weapon
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter:
opens_note: "No source gives a chapter. Grassrivers is on the map from Chapter 1, and one guide says it's available early in the game"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Refuse to help and the injured hunter bleeds out, losing the rescue. Two guides say the rifle can still be taken from his friend by force. Driving past is probably safe, as passed events come back after a cooldown; no source says a failed rescue returns"
closes_by: "holdtoreset (refusing loses the rescue); the owner's in-game flag"
closes_alt: "may not be lost: killing or subduing the uninjured hunter still gives the rifle (holdtoreset; gameriv, from player reports). MagicGameWorld advises against relying on it"
hint: "If you hear a gunshot out in the marsh, go and see who needs help."
trigger: encounter
trigger_hint: "If two hunters flag you down on a dirt road in the marsh, one of them hurt…"
response: "Agree to help. Fetch their pickup, drive it back, and take the injured hunter to the hospital's emergency entrance."
time_limit:
completion: unknown
location: "Dirt roads in the Grassrivers marsh, southwest of Hamlet (one guide also found it in Manifest Canyon)"
region: [grassrivers]
requires: []
from_event: ev-wounded-hunters
reward: "Hunter's Laird 350, a unique sniper rifle (5 rounds, can't be customized). Two guides also report a +3% Focus boost"
lost_on: fail
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.dexerto.com/wikis/gta-6/npc-encounters/florida-man-moments/hunter-in-a-deer-costume/"
  - "in-game"
  - "https://www.gtabase.com/gta-6/weapons/hunters-laird-350"
  - "https://gameriv.com/gta-6-how-to-get-the-hunters-secret-sniper-rifle-by-saving-an-injured-npc/"
  - "https://holdtoreset.com/how-to-get-the-hunters-laird-350-sniper-rifle-in-gta-6/"
  - "https://www.magicgameworld.com/gta-6-hunters-laird-350-rescue-rifle-guide/"
  - "https://www.giga.de/games/gta-6-alle-welt-events-und-zufallsereignisse-in-leonida-uebersicht-tipps--01M844KZW20P8SS992JT95XVBY"
  - "https://timesaver.gg/blog/gta-6-random-events"
  - "https://shazoo.ru/2026/11/27/194767/bolee-1000-slucainyx-vstrec-v-gta-6-podstraivaiutsia-pod-deistviia-igroka"
  - "https://gtaboom.com/gta-6-hunters-laird-350-random-event-c87a"
tags: [gta6, gta6/item, gta6/weapon, gta6/missable]
---

# Hunter's Laird 350

## What

A unique sniper rifle from a random roadside encounter. Two hunters in the marsh need help after one is accidentally shot, and the rifle is your thanks for getting him to the hospital.

## How

Drive the dirt roads of the Grassrivers marsh southwest of Hamlet and listen for a gunshot. When you find the two hunters, agree to help. Follow the marker to their pickup truck, drive it back so the injured hunter can get in, then follow the route to the hospital and stop at the emergency entrance. He hands over the rifle there.

## Notes

- Also called: the hunter's rifle, the hunters' sniper, the injured hunter rescue, Todd and Paul.
- It's random, so the hunters aren't always there. If they're missing, leave and come back later.
- The two argue in the truck on the way. Keep driving to the hospital.
- Separate from the other Laird 350 variants: the Mister Mangrove Laird 350 (Kirk) and the Kingfishers Laird 350 (hideout loot).

## Research

- 2026-12-04: the owner played it in-game: helped two hunters, drove the injured one to the hospital, and got a sniper rifle that he flagged as missable. That confirms the event and the reward (`"in-game"` source).
- GTABase (weapon page): a Fortune & Son unique variant of the Laird 350, can't be customized, 5 rounds. Reward from a random event in the Grassrivers marsh southwest of Hamlet, after taking the injured hunter to hospital. No chapter, protagonist, or deadline given. Stats: Accuracy 9.6, Range 8.9.
- gameriv (2026-11-23): "relatively early in the game", dirt roads south of Hamlet near Grassrivers. Injured hunter is Todd. Rifle plus a reported +3% Focus. Killing the hunters may also drop the rifle, but doesn't complete the rescue and may forfeit the Focus reward (player report). Random: come back later if they aren't there.
- holdtoreset (updated 2026-12-01): found them in Manifest Canyon, with Grassrivers as another spot. Todd was shot by Paul, who mistook him for a deer. **If you refuse to help, Todd bleeds out**; you can still take the rifle from Paul by killing or subduing him. During the drive Todd shoots Paul. +3% Focus. Says a lost rifle can be pulled from an Ammu-Nation locker (no other site says so). Stats: Accuracy 8.8, Range 8.0.
- magicgameworld (2026-12-01): Grassrivers southwest of Hamlet, Manifest Canyon also reported. Same names and backstory. No fixed waiting period before it appears. Advises against killing the hunters.
- **Why it's on the tracker:** it's a drive-by encounter you can fail by refusing (inclusion rule). The fail state rests on holdtoreset alone, and no site says whether the event respawns after a failure or a drive-past, so `verified: false`. `permanent` follows `ms-furry-dw-9`: no source says it comes back.
- **Conflict:** gameriv and holdtoreset say killing the hunters may still give you the rifle, which would make the gun itself not missable, only the rescue and the Focus boost. Recorded as missable on the owner's in-game report until that's settled.
- **Window:** no source gives a chapter, so `opens_chapter` is blank (from game start) and the note is filed in Ch01, where Grassrivers is first on the map. Protagonist isn't stated, so `any`.
- Ledger: clears the pending C4 "Hunter's Laird 350" row and the C12 "Wounded hunters" row. The C4 "World pickups that stay put" row listed "Hunter's Laird / Twin's Laird 350" as not missable. That was wrong for this rifle and is corrected there. See [[GTA 6 Coverage Ledger]].
- 2026-12-04 (events sweep): Dexerto's "Hunter in a Deer Costume" page is a further source for the event and the unique Laird 350 reward (seven possible spawn points). It doesn't cover refusing, failing or a repeat, so the loss still rests on holdtoreset and the owner's flag. Details on `ev-wounded-hunters`.
- 2026-12-07 (fail-state check): repeat. timesaver.gg, GIGA and Shazoo agree on the general rule: an event you only drive past returns after a short cooldown, one you watch and then leave takes much longer and may not return, and a finished one never repeats. None covers a started-then-failed event or names this one, so whether a refused rescue comes back is still unknown. A drive-past is probably not a loss.
- 2026-12-07: rifle by killing. holdtoreset (re-read) says you can take the rifle from the uninjured hunter by killing or subduing him; gameriv reports the same from players. Two sites agree, so the gun itself likely isn't lost by a failed rescue, only the rescue and the reported +3% Focus. MagicGameWorld (re-read) advises against trying for a drop. Recorded in `closes_alt` as a "may not be lost" claim, with `closes_by` naming the sources behind the loss. `missable` and `severity` unchanged; `verified: false`.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
- 2026-12-15 (deep dive): GTABoom (2026-12-09) describes the event with a Decline option and says no failure, respawn or time-of-day rule is established; it gives the rifle only after the hospital drop-off at Adams-Olson Medical Center and doesn't cover taking it from the other hunter. So a refused rescue returning is still not stated by any source. The subdue route stays at two sites (holdtoreset, gameriv). No change. Recommend: keep.
