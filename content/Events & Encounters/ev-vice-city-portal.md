---
created: "2026-12-04T20:00"
type: gta-encounter
id: ev-vice-city-portal
name: "Vice City portal (Tommy Vercetti)"
clue: "A TV in a tower"
kind: encounter
missable: false
trigger: other
trigger_hint: "A TV in a Key Lento radio tower shows an old club's logo…"
leads_to:
rewards: [ms-tommy-vercetti-shirt, ms-vice-city-portal-bike]
recurs: yes
protagonist: jason
opens_chapter:
opens_note: "Neither source gives a chapter"
time_note: "Reactor 2 at the power station is only open 7 PM to 6 AM"
location: "Starts at the Badger R&D radio tower in Key Lento. Ends at Reactor 2, LPL Turtle Head Power Station, east of Hamlet"
region: [leonida-keys]
fail_note: "Dying, getting caught, fast travel or switching character mid-sequence resets the switch puzzle. Start it again"
spoiler: minimal
verified: true
reviewed: 2026-12-07
sources:
  - "https://www.dexerto.com/wikis/gta-6/easter-eggs/tommy-vercetti-easter-egg/"
  - "https://www.keengamer.com/articles/guides/how-to-open-the-vice-city-portal-in-gta-6-and-get-tommy-vercettis-shirt/"
tags: [gta6, gta6/event]
---

# Vice City portal (Tommy Vercetti)

## What

A secret puzzle chain. A TV in a radio tower sets off a hunt across Leonida's power substations, ending in a portal to a recreation of the Malibu Club, where Kent Paul gives you Tommy Vercetti's shirt and bike.

## How

In the Badger R&D tower, pull the lever and press the button by the TV. Visit the 12 LPL substations in the order the guides give and set each switch. A text then points you to Reactor 2 at Turtle Head; go between 7 PM and 6 AM and walk through the portal. Leave the club by the back stairs to Kent Paul, then take the second portal home.

## Notes

- Also called: the Tommy Vercetti Easter egg, the Malibu Club portal, the Kent Paul secret.
- Rewards: [[ms-tommy-vercetti-shirt|Tommy Vercetti's shirt]] and [[ms-vice-city-portal-bike|Tommy's bike]], the Western Malibu Zombie Bobber. KeenGamer also mentions a livery unlocked to buy at Vice Vinyl.
- Do it as Jason and don't switch character partway.

## Research

- 2026-12-04: Dexerto and KeenGamer agree on the chain, the 7 PM to 6 AM window and the shirt. KeenGamer says Jason must do it; Dexerto only warns against switching, so `protagonist: jason` rests on KeenGamer.
- Neither says it can be lost for good; failures only reset the puzzle, so `missable: false`, `recurs: yes`.
- 2026-12-07: the bike's name is settled as the Western Malibu Zombie Bobber (KeenGamer and game-checklists agree; Dexerto's "Biker Angel" stands alone). See `ms-vice-city-portal-bike`.
