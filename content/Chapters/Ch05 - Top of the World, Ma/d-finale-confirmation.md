---
created: "2026-12-02T19:00"
type: gta-decision
id: d-finale-confirmation
name: "Finale confirmation: proceed or postpone"
mission: m-protective-custody
chapter: ch05
protagonist: any
moment: "At the door of the lawyer's office, when the game asks if you're ready to finish the story"
hint: "Postponing costs nothing. Make a separate manual save before you say yes."
trigger:
trigger_hint:
time_limit:
kind: other
timed: false
impact: none
affects: [nothing]
consequence_at:
reversible: replay
recommended:
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://www.powerpyx.com/gta-6-protective-custody-walkthrough/"
  - "https://www.gtabase.com/gta-6/missions/protective-custody"
  - "https://www.gtabase.com/gta-6/missions/unfinished-business"
  - "https://www.gtabase.com/gta-6/articles/gta-6-endings-explained"
  - "https://beebom.com/gta-6-endings/"
  - "https://ksgamingmedia.com/gta6/chapters/5/"
  - "https://leonidatoolkit.com/walkthrough/chapter-5/protective-custody/"
tags: [gta6, gta6/decision]
---

# Finale confirmation: proceed or postpone

## Situation

Before you walk into the lawyer's office for the last time, the game asks whether you want to wrap up the story. Proceeding plays the last two missions back to back, through to the credits.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-finale-confirmation.a | Proceed | The finale starts and runs straight through to the credits. Afterward you're returned to just before the finale, in free roam. | The ending, the final trophy, and the 100% checklist | Pocket cash, reportedly, if you haven't banked it |  |  |
| d-finale-confirmation.b | Postpone | You stay in free roam, and the finale marker stays on the map. | Time to finish side content and top up Family Savings | Nothing |  |  |

## Recommendation

It's your call. Postpone until you're happy with your Family Savings total and side content, then make a separate manual save and proceed.

## Notes

This prompt has no lasting effect on its own. What the ending turns on is the Family Savings total, both Criminal Profiles, the relationship, and the prompts inside the finale. See `ms-bank-cash-before-finale`.

## Research

- PowerPyx (Protective Custody page) puts a final confirmation with a Postpone option before you enter Abe's office, and labels Protective Custody the CHAPTER 5 POINT OF NO RETURN. Its Unfinished Business page also uses that label for the last free-roam window.
- GTABase says the prompt appears before you enter Abe's office in Unfinished Business, and lists the step as "Tie Up Loose Ends" or "Take Abe's Offer". Both sources describe the same moment but file it under different missions. It's recorded here under Protective Custody, the mission it starts. Leonida Toolkit notes the same split between GTABase and PowerPyx.
- KS Gaming Media recommends Postpone for more free-roam time and a separate save before confirming.
- After the credits: GTABase says you return to just before the finale and can replay it from its marker. PowerPyx says the game resets you to before the final two missions. Beebom says the same. That's the basis for `reversible: replay`.
