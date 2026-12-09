---
created: "2026-12-02T22:30"
type: gta-missable
id: ms-furry-dw-9
name: "Furry DW-9"
clue: "A costumed man in trouble"
missable: true
kind: weapon
tracking: lookout
start: wild
severity: permanent
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch03
opens_note: "From Chapter 3 on, at night"
closes_mission:
closes_when:
closes_chapter:
closes_note: "Gone if the police shoot Chase before you reach him, or if you take the cash at the end"
hint: "If you see someone in a costume surrounded by cops at night, stop and help."
trigger: encounter
trigger_hint: "If police have a man in a fox costume cornered in Crosstown at night…"
response: "Drive straight up and choose Offer Ride right away. Lose the cops at the parking garage, drive the van to the hideout, and take the gun, not the cash."
time_limit: "Seconds. If you wait or drive off, the police shoot him."
completion: unknown
location: "Miramar Drive, Crosstown (also reported in Bayside, east of Jack of Hearts, and on Santiago Ave in Rockridge)"
region: [vice-city]
requires: []
from_event: ev-no-paws-clause
reward: "Furry DW-9, a unique SMG"
lost_on: fail
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/strangers/no-paws-clause"
  - "https://www.gtabase.com/gta-6/weapons/furry-dw-9"
  - "https://www.gfinityesports.com/article/gta-6-how-to-find-the-furry-side-mission-location-rewards"
  - "https://beebom.com/gta-6-furry-mission-location-furry-dw-9-reward/"
  - "https://gta6.house/library/activities/no-paws-clause"
  - "https://rarethief.com/gta-vi-furry-mission-no-paws-clause-guide/"
tags: [gta6, gta6/item, gta6/weapon, gta6/missable]
---

# Furry DW-9

## What

A unique SMG, the reward for helping Chase (No Paws Clause). The encounter is random, and it can fail in seconds, and at the end you choose between the gun and cash.

## How

Drive around Crosstown between about 9 PM and 4 AM. When you see police surrounding a man in a fox costume, pull up and choose Offer Ride immediately. That gives you three stars. Follow his directions to a parking garage to lose them, then drive the group's van to their hideout on Starfish Island without drawing police. At the end, take the gun (d-no-paws-clause-reward).

## Notes

- Also called: the furry gun, the furry mission's gun.
- If it doesn't show up, keep checking on other nights.
- If the police get him first, it's gone. One guide also found it on Santiago Ave in Rockridge. If the van's diversion stalls, Retry Checkpoint fixes it.
- Like other unique variants, it can't be modified.

## Research

- GTABase (walkthrough): random encounter at night, Miramar Drive in Crosstown, with player reports in Bayside. If you're slow or drive off, the police shoot Chase "and the mission is gone". Whether it comes back later isn't stated, so it's recorded as `permanent`. The reward is a choice between the gun and $15,000, with the gun as the default.
- GTABase (Furry DW-9 page): a Schlamm DW-9 variant, Chapter 3, only from No Paws Clause by choosing it over the cash. It can't be modified.
- `tracking: lookout` because the encounter fires at random and needs an instant response.
- Found in the 2026-12-02 catalogue sweep. See [[Coverage Gap Analysis 2026-12-02]].
- 2026-12-02 (the owner asked whether it can be lost by driving past): Gfinity says that if you don't offer the ride, the police kill Chase and you can't get the mission again. gta6.house says waiting or driving off loses it. Beebom says you could reportedly miss it. So the drive-by loss now has a second site (Gfinity), independent of GTABase, and `verified: true` stands on that basis. (Before this, both sources were GTABase pages, which count as one.)
- No page says whether a missed encounter respawns on another night. Gfinity and gta6.house only say it isn't there every night, so keep checking.
- RareThief found it in Chapter 5, as Jason alone, so the window doesn't close at the end of Chapter 3. RareThief also reports a bug where the diversion never leaves; Retry Checkpoint fixed it.
- Cash option amount conflicts: $12,500 (Beebom, Gfinity, gta6.house), $15,000 (GTABase, gta6.house Chase page), $20,000 (RareThief). All recommend the gun.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
