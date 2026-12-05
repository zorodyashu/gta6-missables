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
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "Ultimate Edition only. After Thrillbillies, once you pick up Wyman's Dominator Buggy at Paradise RV Park"
closes_mission:
closes_when:
closes_chapter: ch02
closes_note: "Sources disagree. One guide says Wyman may stop offering it after Chapter 2; player reports put the cutoff around Chapter 4. Chapter 2 is the earliest claim, so finish it there to be safe"
closes_by: "Gamerch (one source, hedged)"
closes_alt: "later: around Chapter 4, when Wyman reportedly stops taking the first payment (GTABase, from player reports). Recorded as the end of Chapter 3 until 2026-12-05"
hint: "Ultimate Edition: if Wyman texts about project cars, start scanning wrecks soon. Don't leave it until late."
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
  - "https://gamerch.com/gta6/1034369"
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
