---
created: "2026-12-02T19:00"
type: gta-decision
id: d-tell-lucia-about-brian
name: "Sharing some news with Lucia"
clue: "The kitchen"
mission: m-swamped
chapter: ch01
protagonist: jason
moment: "Back at the house after the mission, when a prompt appears in the kitchen"
hint: "Honesty tends to pay off at home."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: false
impact: minor
affects: [relationship]
consequence_at: m-recalibration
reversible: reload
recommended: d-tell-lucia-about-brian.a
spoiler: standard
verified: true
reviewed:
sources:
  - "https://beebom.com/gta-6-swamped-mission/"
  - "https://meowdb.com/gta6/choices"
  - "https://beebom.com/gta-6-choices-consequences/"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
tags: [gta6, gta6/decision]
---

# Sharing some news with Lucia

## Situation

Jason knows Brian is retiring. When Lucia heads into the kitchen, an optional button prompt lets him tell her.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-tell-lucia-about-brian.a | Tell her | Lucia hears it from Jason. | Relationship boost, and she's more supportive later |  |  |  |
| d-tell-lucia-about-brian.b | Skip the prompt | Lucia finds out later on her own, and it leads to an argument. |  | Relationship level drops |  |  |

## Recommendation

Tell her. Staying quiet only costs relationship later.

## Notes

The prompt is easy to walk past. Watch for it when Lucia goes to make a sandwich.

## Research

- **Mission conflict.** Beebom's Swamped guide puts the prompt right after Swamped (the story jumps ahead a week, and the prompt appears at the safehouse). MeowDB also files it under Swamped. Beebom's choices article and games.gg list it under Day Release. Filed under Swamped, the more specific account. The prompt may technically fire in free roam just after the mission.
- All four sources agree on the consequence: telling her helps, staying silent drops the relationship, and she finds out in Recalibration. Hence `consequence_at: m-recalibration`.
- One search snippet called telling her the "best ending" choice. Nothing opened confirms an ending effect, so `ending` isn't in `affects`.
