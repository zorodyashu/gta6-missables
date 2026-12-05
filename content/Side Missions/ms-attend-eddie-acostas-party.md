---
created: "2026-12-04T18:00"
type: gta-missable
id: ms-attend-eddie-acostas-party
name: "Go to Eddie Acosta's party when the invite arrives"
for_mission: m-attend-eddie-acostas-party
clue:
missable: true
kind: side-mission
tracking: lookout
severity: permanent
protagonist: any
opens_mission: m-pool-day
opens_when: complete
opens_chapter: ch04
opens_note: "Eddie texts the invitation a few days after Pool Day"
closes_mission: m-sunset
closes_when: start
closes_chapter: ch04
closes_note: "No source says what closes it, so go as soon as you're invited. Sunset, the end of Chapter 4, is the latest it could last"
hint: "A man from the hotel pool will invite you to a party. Don't sit on it."
trigger: invitation
trigger_hint: "If a man you met at the hotel pool texts you a party invitation…"
response: "Go as soon as the invitation arrives, alone, before moving the story on."
time_limit:
completion: none
location: "Heathcliff Heights"
requires: []
from_event:
reward: "None (a pitch you can turn down)"
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://www.gtabase.com/gta-6/missions/attend-eddie-acostas-party"
  - "https://www.powerpyx.com/gta-6-attend-eddie-acostas-party-walkthrough/"
  - "https://www.gamespot.com/articles/all-missable-missions-in-gta-6-and-how-to-start-them/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Go to Eddie Acosta's party when the invite arrives

## What

The one-off side mission Attend Eddie Acosta's Party. GTABase says it can only be played at one point in the story, so it can be lost by putting it off.

## How

After Pool Day, wait for Eddie's text, then go to the marked party in Heathcliff Heights on your own. Do it before pressing on with Chapter 4's story.

## Notes

- The mission itself is `m-attend-eddie-acostas-party`. Its decision is `d-eddies-pitch`.
- It gives nothing you keep, and Eddie doesn't count toward Strangers & Freaks, so missing it costs only the mission.

## Research

- Added 2026-12-04 (side-mission fail-state check). GTABase's mission page, now loading, calls the party "time-sensitive" and says it "can only be played at this specific point in the story". It doesn't name the mission that closes it.
- GameSpot (carried over from the mission note, 2026-12-03) lists Eddie among its missable Strangers starts, with no closing point. Game Rant called it missable (2026-12-02 check); Outputlag said it isn't. PowerPyx's walkthrough doesn't say either way; it only says you never hear from Eddie again afterwards.
- Window: opens with Pool Day, as the invite text follows it. The close is set at Sunset (start), Chapter 4's point of no return, as the latest possible point, since no source names one. If a source names an earlier close, move it. `verified: false` until a source gives the close.
- Trigger: an invitation by text (PowerPyx, GTABase). Modelled as a lookout with a response, per the spec's rule for accept-it-or-lose-it prompts.
- 2026-12-05: per the owner, the warning now just says to go as soon as the invitation arrives.
