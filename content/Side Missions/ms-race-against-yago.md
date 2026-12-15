---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-race-against-yago
name: "Race Against Yago"
for_mission: m-race-against-yago
missable: true
kind: side-mission
tracking: lookout
start: contact
severity: permanent
protagonist: jason
opens_mission:
opens_when:
opens_chapter: ch03
opens_note: "A few in-game days after Yago's second job (Bumper to Bumper). His street-racing chain starts after Dealer's Choice."
closes_mission: m-the-cartel-heist
closes_when: start
closes_chapter: ch03
closes_note: "Also expires on its own when the hourglass runs out"
hint: "Street racers in Vice City won't wait around. If an invite has a clock on it, go."
trigger: invitation
trigger_hint: "If a racing contact messages Jason and a marker with an hourglass shows up on the map..."
response: "Drop everything and go now. At the meet, pick the race the invite names. Any finish counts."
time_limit: "Short and unconfirmed. The hourglass marker expires after a while."
completion: trophy
location: "Race meetup in Salton"
requires: []
reward: "Prize money by finishing place, up to $3,800 for first"
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.powerpyx.com/?p=369805"
  - "https://www.gtabase.com/gta-6/strangers/race-against-yago"
  - "https://finalboss.io/gta-6-yago-questline"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/3/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-3/"
  - "https://bloxodes.com/articles/gta-6-missable-trophies-and-missions"
  - "https://www.gtabase.com/gta-6/strangers/brother-to-brother"
  - "https://gameriv.com/gta-6-how-to-unlock-yagos-secret-race/"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Race Against Yago

## What

A time-limited street race from Yago, part of his side questline. It's marked with an hourglass and disappears if you don't start it in time.

## How

When the hourglass marker appears, go straight to the meetup in Salton and talk to Santiago. Pick Freeway Run (the second race), rent a car, and finish. You don't have to win.

## Notes

Make a manual save before you start other content while the marker is up. Missing this race seems to lock out Yago's final job (m-brother-to-brother), which counts toward the Strangers & Freaks trophy.

## Research

- Timed and missable: PowerPyx (all-missions index and the race page), GTABase, FinalBoss (missables and Yago questline), KS Gaming Media (hub and checklist), and Bloxodes all agree. No one gives an exact time limit.
- Trigger: a few in-game days after Bumper to Bumper (PowerPyx, GTABase, FinalBoss). KS says Yago's message can take several in-game days. FinalBoss says the chain starts with Manuel's text after Dealer's Choice.
- Close point: KS says it must be taken before the Chapter 3 finale. FinalBoss's Chapter 3 walkthrough says to do it "before another story job". That might mean it also closes when you start the next story mission, which isn't confirmed. The marker's own timer is the stricter limit either way.
- Completion conflict: GTABase's race page says it's not needed for 100% and doesn't affect trophies. But GTABase's Brother to Brother page says that mission needs Race Against Yago done, and that Brother to Brother counts toward Strangers & Freaks. Bloxodes says skipping the race can lock you out of Yago's later missions and put the trophy at risk. Recorded as `completion: trophy` to be safe. Strangers & Freaks needs 8 questlines (PowerPyx, Bloxodes). No source says whether there are spares.
- No mission notes exist for Join a Street Race or Bumper to Bumper (no decisions, nothing closes at them), so `opens_mission` is blank and the trigger is described in `opens_note`.
- 2026-12-15 (deep dive): gameriv (updated 2026-12-01): the hourglass time limit is unclear, and the race can vanish if you keep advancing the story; it cites Reddit players who still unlocked Brother to Brother after missing the race (unverified there), and says the race isn't needed for regular 100%. FinalBoss (updated 2026-12-01, re-read) gives no time limit, says to take it before advancing the story, and says only the Brother to Brother finale counts toward Strangers & Freaks. PowerPyx (2026-11-18) says only 'Limited Time' and to do it soon. So the race itself probably doesn't count; whether Brother to Brother needs it is disputed (GTABase says yes, gameriv's player reports say no). Not verified in-game. Recommend: keep, but consider `completion: none` for the race if the owner confirms Brother to Brother appears anyway.
