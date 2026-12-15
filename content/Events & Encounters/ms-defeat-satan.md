---
created: "2026-12-02T22:15"
type: gta-missable
id: ms-defeat-satan
name: "Defeat Satan (Circles of Hell)"
clue: "A late-night metal party"
missable: true
kind: upgrade
tracking: lookout
start: wild
severity: hard
protagonist: any
opens_mission:
opens_when:
opens_chapter: ch02
opens_note: "From Chapter 2 on, late at night"
closes_mission: m-checking-out
closes_when: start
closes_chapter: ch02
closes_note: "Sources disagree. One guide says some players couldn't start it in Chapter 3; others say it can't be missed. Treated as closing at Checking Out to be safe; it may stay open. Pick up the shotgun by the throne before you leave, and don't provoke the hosts"
closes_by: "NoobFeed (player reports)"
closes_alt: "never: Push Square and Beatcop say it can't be missed and can be done any time after Chapter 2 starts; Beatcop says a shotgun left behind is recovered by replaying the mission"
hint: "A house in north Port Gellhorn throws loud parties after midnight. Go alone, and be polite about the music."
trigger: encounter
trigger_hint: "If a garage in north Port Gellhorn is open late at night, red-lit and blasting metal…"
response: "Go in alone and be friendly about the music. After the fight, pick up the shotgun by the throne before you leave."
time_limit: "Late at night"
completion: unknown
location: "The \"Welcome to the Hellhole\" house in north Port Gellhorn, near the water tower and Draper Bay"
region: [port-gellhorn]
requires: []
from_event: ev-defeat-satan
reward: "A permanent max Health boost, the Hellspawn Comshot 12 (unique shotgun), the Circles of Hell top, and a tattoo design"
lost_on: fail
spoiler: standard
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/strangers/defeat-satan"
  - "https://www.dexerto.com/wikis/gta-6/easter-eggs/satan-easter-egg/"
  - "https://www.gtabase.com/gta-6/articles/all-permanent-stat-boost-missions-in-gta-6"
  - "https://www.pushsquare.com/guides/gta-6-satan-walkthrough"
  - "https://beatcopgame.com/?p=79006"
  - "https://www.noobfeed.com/articles/gta-6-satan-easter-egg"
  - "https://thedroidguy.com/gta-6-satan-hell-mission-1306507"
  - "https://games.gg/grand-theft-auto-vi/guides/how-to-beat-satan-in-gta-6/"
tags: [gta6, gta6/item, gta6/upgrade, gta6/missable]
---

# Defeat Satan (Circles of Hell)

## What

A secret encounter at a metalheads' garage party. It ends in a boss fight, and it rewards a permanent health boost, a unique shotgun, a top and a tattoo.

## How

From Chapter 2, go alone to the house with "Welcome to the Hellhole" painted on it, late at night. If the garage is open with red light and music inside, the party's on. Talk to Dave and Beelzebub and give friendly answers about their music. Provoking them or throwing things ruins it. Ride with them to their camp and look into the fire. In the fight, only shoot Satan while his health bar is red. **After the fight, pick up the Hellspawn Comshot 12 beside the throne.** The one you fight with doesn't carry over.

## Notes

- Also called: the Satan mission, the hellhole party, the metal party.
- If you die, sit on the throne at the camp to retry without going back to the garage.
- If the garage is shut, a random event nearby may be blocking it. Leave, or sleep until the next night.

## Research

- GTABase: secret mission, Lucia or Jason, Chapter 2. Time about 10 PM to 1 AM. Rewards: Hellspawn Comshot 12 (pick it up by the throne), permanent max Health, the Circles of Hell top, and a Satan tattoo design.
- Dexerto: Chapter 2+, corner house on Gellhorn Avenue by Draper Bay, midnight to 4 AM, alone. Same rewards. The time windows overlap around midnight.
- Neither source says it can be missed. The shotgun pickup after the fight is the only thing you could walk away from. It's not confirmed whether it can be collected later.
- Found in the 2026-12-02 catalogue sweep. See [[Coverage Gap Analysis 2026-12-02]].
- 2026-12-02 (the owner's fail-state check): back on the tracker as `hard`, `verified: false`. GTABase's encounter page says you have to pick the Comshot up yourself before leaving, and that provoking Dave and Beelzebub or throwing things "ruins" it, without saying whether it can be tried again. That's a way to lose the reward, so it's shown. Unverified because no source confirms the loss is permanent. The encounter itself (and the Health boost) isn't reported as missable.
- 2026-12-04 (events sweep): now a `lookout` linked to its event, `ev-defeat-satan`, because the risk is in how you respond inside the encounter. Re-read GTABase and Dexerto: still nothing on whether a ruined party or a left-behind shotgun comes back. GTABase's stat-boost article adds that the house stays shut if your partner is with you. Still `hard` and `verified: false`.
- 2026-12-07 (fail-state check): Push Square says the Satan mission "is not missable" and can be visited at any time; dying lets you retry, either by going back to the hosts after 8 PM or by eating the mushrooms at the bonfire in North Kelly County. Beatcop agrees it's never missable, says death lets you retry as often as needed, and says walking away without the Comshot means replaying the mission to get it. NoobFeed disagrees: it "may be missable", as some players couldn't start it in Chapter 3; it also confirms the retry after dying. The Droid Guy summarises Push Square and VGC and adds nothing new. Nobody says what provoking the hosts does beyond "ruin" it. Per the earliest-close rule, the close is now Checking Out (start) as a placeholder, with NoobFeed in `closes_by` and the "never" claim in `closes_alt`. `severity` left `hard`. Still `verified: false`.
- 2026-12-09 (pass/fail sweep): `lost_on: fail`, so the app shows a Passed / Failed selector. The reward hangs on how one attempt goes, and the failure cases are the ones recorded above.
- 2026-12-15 (deep dive): games.gg says the route starts in Chapter 2, visit alone at night; dying drops you back at the camp and you retry from the throne. It gives no deadline and doesn't say whether a left-behind Comshot can be fetched later. No new site settles the Chapter 3 dispute; `verified: false`.
