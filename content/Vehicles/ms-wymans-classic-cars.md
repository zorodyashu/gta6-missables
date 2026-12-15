---
created: "2026-12-02T22:15"
type: gta-missable
id: ms-wymans-classic-cars
name: "Wyman's Classic Car Collection (Ultimate Edition)"
for_mission: m-wymans-classic-car-collection
clue: "Wyman's project cars"
missable: true
kind: vehicle
tracking: checklist
start: you
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "Ultimate Edition only. After Thrillbillies, once you pick up Wyman's Dominator Buggy at Paradise RV Park"
closes_mission:
closes_when:
closes_chapter: ch03
closes_note: "Pay Wyman for the first car (the Transgressor) by the end of Chapter 3. Player reports say that from about Chapter 4 he stops accepting that payment, which blocks the whole collection. No deadline is reported for the other four cars"
closes_by: "PowerPyx, GTABase (player reports)"
closes_alt:
hint: "Ultimate Edition: when Wyman texts about project cars, finish and pay for the first car before Chapter 4."
trigger:
trigger_hint: "Wyman texts some time after you pick up his Dominator Buggy"
response:
time_limit:
completion: unknown
location: "Wrecks across Leonida. Restored cars appear at Wyman's scrapyard east of Capri"
requires: []
reward: "Five restored cars: '67 Axanthic Transgressor, '70 Survivor Riata, '64 Endurance Mamba GT, Reynolds Revival Kit Car, and Born Free Deviant"
garage: needs-slot
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/side-missions/gta-6/wyman-s-classic-car-collection"
  - "https://www.gamerguides.com/grand-theft-auto-vi/guide/getting-started/introduction/all-ultimate-edition-rewards-in-gta-vi"
  - "https://www.gtabase.com/gta-6/strangers-missions/"
  - "https://www.powerpyx.com/gta-6-find-cars-for-wyman-walkthrough-all-wyman-car-locations/"
  - "https://www.gtabase.com/gta-6/strangers/wymans-classic-car-collection"
  - "https://www.videogameschronicle.com/guide/gta-6-find-cars-wyman-mission-walkthrough/"
  - "https://pushsquare.com/guides/gta-6-wymans-classic-car-locations"
tags: [gta6, gta6/item, gta6/vehicle, gta6/missable]
---

# Wyman's Classic Car Collection (Ultimate Edition)

## What

An Ultimate Edition questline. You find wrecked classic cars for Wyman by scanning them with the WAiNK app, pay him to restore each one, and end up with five cars you can't get any other way. Players without the Ultimate Edition can ignore this.

## How

After Thrillbillies, pick up the Dominator Buggy at Paradise RV Park, and Wyman texts about project cars. Each car has several scan spots, in any order. Each scan pays $50:

| Car | Scans |
| --- | --- |
| '67 Axanthic Transgressor | 3, all in Port Gellhorn |
| '70 Survivor Riata | 3, in the Keys |
| '64 Endurance Mamba GT | 4, in Kelly County plus one near Bonanza |
| Reynolds Revival Kit Car | 5, across the map. One is in a container that needs the cut-off tool from Meet the Heders (Chapter 3) |
| Born Free Deviant | No scans. Wyman's thank-you car once the other four are done |

About a day after a car's last scan, Wyman asks for $1,500 through BuckMe, and the restored car appears at his scrapyard. For the Deviant, pay his request and then use the barn door at the scrapyard.

## Notes

- Also called: Find Cars for Wyman, the Ultimate Edition car mission.
- A collected car has to be parked in a garage you own, or it stays at the scrapyard. Leaving it there is safe.
- Completing it fills the "Wyman's Cars" collection (Progress › Collections › Exploration). Whether that counts toward anything isn't stated, so `completion: unknown`.

## Research

- GTABase (walkthrough and Strangers list): Chapter 2 Strangers mission, Ultimate Edition only, Lucia or Jason. Steps, scan counts, payments and cars as above. No trophies.
- GamerGuides lists "Find Cars for Wyman" among the Ultimate Edition rewards.
- **The deadline is unconfirmed.** GTABase cites player reports that from around Chapter 4 Wyman stops accepting the first car's payment. It recommends doing it in Chapters 2–3. Recorded as closing at the end of Chapter 3 so the guide warns in time. If the reports turn out wrong, change it to `severity: soft` and clear `closes_chapter`.
- The Deviant's payment is reported as $1,000 to $1,500.
- This might be what the owner meant by "Statmatic posts for the Ultimation car". The scan spots are the closest match, but that isn't confirmed (see the ledger's Waiting on the owner list).
- There's no `edition` field yet, so the edition is in the name. See [[GTA 6 Coverage Ledger]] (C10).
- 2026-12-05: Gamerch lists a Wyman Ultimate Edition job (it calls it Wyman's Mud Club request, likely this one) and says it may stop being offered after Chapter 2. That's earlier than the Chapter 4 reports. One hedged source; deadline unchanged (Open Questions).
- 2026-12-05: sources disagree on the deadline. Per the owner, the earliest claimed close is used as a placeholder, `closes_note` says it may stay open longer, and the other claim is kept in `closes_alt` with its sources so later research knows what to re-check. The close moved from the end of Chapter 3 to the end of Chapter 2.
- 2026-12-05 correction: the Chapter 2 deadline set earlier today came from misreading Gamerch. Its warning is about Wyman's Mud Club request, which is Thrillbillies (the job before this one), and it says nothing about the car collection. Gamerch was removed from `sources` and the close restored to the end of Chapter 3. A focused check (GTABase's Strangers page, PowerPyx, VGC, Push Square, Traxion, gta6bugs) found that no source says the collection must be started in Chapter 2. PowerPyx and GTABase both say Chapter 3 works. The only reported failure is Wyman refusing the first car's payment from about Chapter 4 (PowerPyx, GTABase, and one gta6bugs user report without a chapter). The cars come one at a time in a fixed order, and none has a deadline of its own. The owner's impression is that once the first car is done, the rest can wait. That fits the evidence (every report fails at the first payment), but no source says so. The record isn't split per car, since only the first has a reported deadline.
- 2026-12-15 (deep dive): PowerPyx (published 2026-11-30, re-read): the mission still works in Chapter 3, but starting it in Chapter 4 or later may leave you unable to pay Wyman for the first car, with no workaround except finding all the cars early. It says nothing on whether later cars can wait once the first is paid, nor on the Dominator Buggy being left too long (GamesRadar not read). Fees: PowerPyx gives $1,500 for the Transgressor and $1,000 for the Deviant via BuckMe. Already `verified: true`; no change. Recommend: keep the Chapter 3 close on the first payment.
