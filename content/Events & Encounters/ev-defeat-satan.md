---
created: "2026-12-04T23:00"
type: gta-encounter
id: ev-defeat-satan
name: "Metalheads' garage party (Defeat Satan)"
clue: "A late-night metal party"
kind: encounter
missable: true
trigger: encounter
trigger_hint: "If a garage in north Port Gellhorn is open late at night, red-lit and blasting metal…"
leads_to:
rewards: [ms-defeat-satan]
recurs: yes
protagonist: any
opens_chapter: ch02
opens_note: "From Chapter 2 on"
time_note: "Late at night: about 10 PM to 1 AM (GTABase) or midnight to 4 AM (Dexerto's window overlaps around midnight). Alone"
location: "The \"Welcome to the Hellhole\" corner house on Gellhorn Avenue, north Port Gellhorn, by Draper Bay"
region: [port-gellhorn]
fail_note: "Dying in the fight can be retried (back to the hosts after 8 PM, or the mushrooms at the bonfire), and a shotgun left behind is recovered by replaying (Beatcop). Provoking the hosts or throwing things \"ruins\" it (GTABase); no source says whether a ruined party comes back. One guide says some players couldn't start it in Chapter 3"
spoiler: standard
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/defeat-satan"
  - "https://www.dexerto.com/wikis/gta-6/easter-eggs/satan-easter-egg/"
  - "https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6"
  - "https://www.gtabase.com/gta-6/random-events/"
  - "https://www.pushsquare.com/guides/gta-6-satan-walkthrough"
  - "https://beatcopgame.com/?p=79006"
  - "https://www.noobfeed.com/articles/gta-6-satan-easter-egg"
  - "https://thedroidguy.com/gta-6-satan-hell-mission-1306507"
tags: [gta6, gta6/event, gta6/missable]
---

# Metalheads' garage party (Defeat Satan)

## What

A secret encounter: two metalheads, Dave and Beelzebub, throw a garage party late at night. Be friendly and they take you to their camp, where a vision turns into a boss fight with Satan.

## How

Go alone at night from Chapter 2. If the garage is open and glowing red, go in, say their music is good, ride to the camp and look into the fire. Only shoot Satan while his health bar is red. Afterwards, pick up the Hellspawn Comshot 12 beside the throne.

## Notes

- Also called: Defeat Satan, Circles of Hell, the hellhole party.
- Reward: [[ms-defeat-satan]] (max Health, the Hellspawn Comshot 12, a top and a tattoo).
- If the garage is shut, come back later. Bringing your partner keeps it shut (GTABase stat-boost article).
- Dying in the fight sends you back to the throne to retry, not home.

## Research

- 2026-12-04 (events sweep): split out under the owner's event rule, because the shotgun can be left behind and the party can be "ruined". GTABase's encounter page has both warnings but doesn't say what "ruin" means or whether the party returns another night. Dexerto's page doesn't mention either risk. Sources silent on recurrence, so `recurs: unknown` and `verified: false`.
- GTABase's random-events list has a "Satanic Lunatic" entry (Key Lento, a man who shoots you if you rob his trunk). That's a different event, not this one.
- 2026-12-07 (fail-state check): it repeats after a failed fight. Push Square, Beatcop and NoobFeed all say dying lets you try again (Push Square: return to the hosts after 8 PM or eat the mushrooms at the North Kelly County bonfire). Beatcop also says leaving without the shotgun means replaying the mission to get it, and Push Square says it isn't missable and can be done any time. So `recurs: yes`. Exceptions: no source covers a party ruined by provoking the hosts, and NoobFeed says some players couldn't start it in Chapter 3 (see `ms-defeat-satan`). `missable` left as is; `verified: false` while NoobFeed disagrees.
