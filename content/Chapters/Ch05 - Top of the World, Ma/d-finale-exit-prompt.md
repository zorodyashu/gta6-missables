---
created: "2026-12-02T19:00"
type: gta-decision
id: d-finale-exit-prompt
name: "Finale: exit prompt"
clue: "The last prompt"
mission: m-the-end-of-the-road
chapter: ch05
protagonist: jason
moment: "Seconds after the last choice of the final mission, when a short on-screen prompt appears"
hint: "Be ready to press the button as soon as it shows."
trigger:
trigger_hint:
time_limit:
kind: action
timed: true
impact: critical
affects: [ending]
consequence_at:
reversible: replay
recommended: d-finale-exit-prompt.a
spoiler: full
verified: false
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/articles/gta-6-endings-explained"
  - "https://www.gtabase.com/gta-6/missions/the-end-of-the-road"
tags: [gta6, gta6/decision]
---

# Finale: exit prompt

## Situation

After choosing Swim for It at the roadblock, an Exit prompt appears for Jason to get out of the car. Responding to it, or letting it run out, is reported to help decide which bridge ending you get.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-finale-exit-prompt.a | Exit | Jason gets out. With clean profiles and a Hot Together relationship, this is part of the path where Jason takes the fall and Lucia escapes, or the best ending with $2,000,000 saved. | The surviving bridge endings | The Failed Escape ending |  |  |
| d-finale-exit-prompt.b | Let it time out | With a Violent, Psycho, or Irredeemable profile, the escape fails and deputies shoot both leads. | The Failed Escape ending | The surviving bridge endings |  |  |

## Recommendation

Press Exit. Letting it lapse is only useful if you're deliberately collecting the Failed Escape ending.

## Notes

The Criminal Profile is reported to change Jason's first line here. On the clean path he tells Lucia not to draw her weapon, and Exit is the only prompt offered.

## Research

- Only GTABase describes this prompt (in both its endings article and its End of the Road page), so `verified: false`. Neither Beebom nor PowerPyx mentions an Exit prompt. Beebom says a Psycho or Irredeemable profile gets Jason shot as he leaves the car, which fits loosely.
- It's unclear whether Exit is a real choice on every profile. GTABase describes the Failed Escape as a violent profile plus a timed-out prompt, and says on the clean path "the only prompt is Exit". It may be a forced outcome rather than a free choice. It's recorded as a decision so the player gets a heads-up about the timer.
- `time_limit` is blank because GTABase says the prompt "times out" but gives no duration.
- 2026-12-04 second-source pass: PowerPyx's All Endings guide (https://www.powerpyx.com/gta-6-all-endings-guide/) covers the bridge and penthouse prompts but no Exit prompt or timeout. MeowDB's choices page (https://meowdb.com/gta6/choices) lists the finale prompts (Proceed or Postpone, Shoot or Take Deal, Swim for it or No surrender, Defend Jason or Stay Down) and no Exit prompt either. Still GTABase-only.
- 2026-12-07 second-source pass: still GTABase-only. gta.wiki's endings page (https://gta.wiki/wiki/Endings_in_GTA_VI), games.gg's End of the Road bridge-choice guide and XboxPlay's Swim For It guide (https://xboxplay.games/gta-6/gta-6-should-you-swim-for-it-or-no-surrender-guide-77656) don't mention an Exit prompt; all three put the Swim for It result down to the criminal profile (and savings for the epilogue). They disagree on the violent-profile result: gta.wiki says both leads die, XboxPlay says Jason is killed and Lucia survives. A search snippet attributed the expired-Exit step to PC Gamer's endings guide, but the article body didn't load, so it isn't cited.
