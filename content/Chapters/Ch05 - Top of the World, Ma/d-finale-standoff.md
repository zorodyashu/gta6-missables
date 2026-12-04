---
created: "2026-12-02T19:00"
type: gta-decision
id: d-finale-standoff
name: "Finale: the standoff prompt"
clue: "The standoff"
mission: m-protective-custody
chapter: ch05
protagonist: any
moment: "At the very end of the mission. One prompt appears straight away, and a second only shows up if you wait."
hint: "Not every offer is what it seems."
trigger:
trigger_hint:
time_limit:
kind: action
timed: false
impact: critical
affects: [ending, story]
consequence_at: m-the-end-of-the-road
reversible: replay
recommended: d-finale-standoff.a
spoiler: full
verified: true
reviewed:
sources:
  - "https://www.gtabase.com/gta-6/articles/gta-6-endings-explained"
  - "https://www.gtabase.com/gta-6/missions/protective-custody"
  - "https://beebom.com/gta-6-endings/"
  - "https://www.powerpyx.com/gta-6-all-endings-guide/"
  - "https://leonidatoolkit.com/walkthrough/chapter-5/protective-custody/"
tags: [gta6, gta6/decision]
---

# Finale: the standoff prompt

## Situation

Once the task force is beaten, Méndez is down and at your mercy. You can shoot him right away, or let him keep talking until he offers a deal.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-finale-standoff.a | Shoot | Méndez dies and the story moves on to the final mission. Which ending follows depends on the relationship, both Criminal Profiles, Family Savings, and the prompts still to come. | Access to every other ending, including the best one | Méndez's Deal ending |  |  |
| d-finale-standoff.b | Take Deal | Jason and Lucia are cuffed and driven off, and Méndez double-crosses them in the swamp. It's a bad ending, whatever the relationship. The final mission and Cal's post-credits scene are skipped. | The Méndez's Deal ending | The final mission and every other ending on this run |  |  |

## Recommendation

Shoot, unless you're deliberately collecting the Méndez's Deal ending. Taking the deal ends the story early on the worst outcome. Since the game returns you to before the finale after the credits, you can see it later.

## Notes

Take Deal only appears after Méndez has talked for about a minute, so don't press Shoot straight away if you want the deal.

## Research

- GTABase (endings article and Protective Custody page): Shoot appears first, and Take Deal after about a minute. Take Deal gives the bad "Méndez's Deal" ending regardless of relationship, skipping the bridge and Cal's post-credits scene.
- Beebom: shoot, or wait for "Take the Deal". The deal leads to a secret Grassrivers ending where Méndez betrays them. This agrees with GTABase.
- PowerPyx's all-endings guide conflicts. It says Take Deal leads to the "penthouse" endings (the Stay Down / Defend Jason prompt) and Shoot leads to the bridge, but it also lists a separate "Swamp Ending" for taking the deal, which matches the others. GTABase and Beebom are followed here. See `d-finale-tower-choice`.
- PowerPyx's Protective Custody walkthrough lists no choice in this mission. FinalBoss's Chapter 5 walkthrough mentions only a "Shoot" prompt.
- `timed: false`: no source describes a countdown. The risk is acting before the second option appears.
- GTABase says the conversation at the start of the mission can end in a break-up if the relationship is bad. That's driven by the relationship level, not a button choice, so it isn't recorded as a decision.
- `reversible: replay`: after the credits you return to before the finale and can replay it (GTABase, Beebom, and PowerPyx agree).
