---
created: "2026-12-20T16:00"
type: gta-decision
id: d-polar-bear-truck
name: "The polar bear truck"
clue: "A caged animal"
mission:
chapter: ch03
protagonist: any
moment: "In a free-roam event, when protesters block a truck and the driver asks what to do"
hint: "If an animal is caged, let it out."
trigger: encounter
trigger_hint: "If protesters are blocking an animal-transport truck on a Vice City highway…"
time_limit:
kind: action
timed: false
impact: minor
affects: [money, world]
consequence_at:
reversible: no
recommended: d-polar-bear-truck.b
spoiler: minimal
verified: true
reviewed: 2026-12-20
sources:
  - "https://games.gg/grand-theft-auto-vi/guides/gta-6-polar-bear-should-you-free-the-bear-or-run-them-over/"
  - "https://techwiser.com/gta-6-all-choices-consequences/"
  - "https://beatcopgame.com/gta-6-choices-and-consequences-guide/"
tags: [gta6, gta6/decision]
---

# The polar bear truck

## Situation

Protesters have stopped a truck carrying a live polar bear. The driver can plough through them, or the bear can be let out.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-polar-bear-truck.a | Run them over | The driver drives through the protesters and the bear stays caged for the rest of the save. | Nothing | The bear: no animal study and no payout from Bret |  |  |
| d-polar-bear-truck.b | Free the bear | The doors open (or you break or shoot the lock), the bear attacks the protesters and escapes into the city. | An animal-study entry, and a payout from Bret if you hunt it after Veteran Hunted (about $10,000 reported by games.gg; up to $17,250 per TechWiser and Beatcop) | Nothing reported |  |  |

## Recommendation

Free the bear. Running them over closes off the study and the payout for good.

## Notes

- The event is [[ev-polar-bear-truck]].
- Labels: games.gg gives Run Them Over and Open the Doors; TechWiser and Beatcop give Break the lock for the free option.

## Research

- 2026-12-20 (missables sweep): games.gg, TechWiser and Beatcop agree on the two outcomes and that running them over is permanent for the save. Payout and prerequisite differ (see the event note). Beatcop says running people over moves the criminal profile toward Violent; games.gg says no change was reported. `verified: true` on the options and the lock-in.
- `chapter: ch03` is a placeholder (the two choice guides list it with Chapter 3).
