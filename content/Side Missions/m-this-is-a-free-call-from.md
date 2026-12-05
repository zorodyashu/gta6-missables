---
created: "2026-12-02T19:00"
type: gta-mission
id: m-this-is-a-free-call-from
name: "This Is a Free Call From..."
chapter: ch04
order: 42
missable: true
kind: side
requires: [m-lawyer-up]
protagonist: lucia
point_of_no_return: false
replayable: no
trigger: text
trigger_hint: "An old friend texts Lucia for a ride near Hamlet"
starts_from:
opens_mission: m-lawyer-up
opens_when: complete
opens_chapter: ch04
opens_note: "Drive through or near Hamlet as Lucia until an old friend asks for a ride. An hourglass marker then appears."
closes_mission: m-sunset
closes_when: start
closes_chapter: ch04
closes_note: "Also runs out on its own timer once the hourglass marker is up, so it can vanish well before Sunset"
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://powerpyx.com/gta-6-this-is-a-free-call-from-pick-up-shayna-walkthrough"
  - "https://www.gtabase.com/gta-6/strangers/this-is-a-free-call-from"
  - "https://www.vice.com/en/article/gta-6-chapter-4-length-missions-missables/"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://ksgamingmedia.com/gta6/chapters/4/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"
  - "https://games.gg/grand-theft-auto-vi/guides/all-choices-and-consequences-in-gta-6/"
  - "https://www.gtabase.com/gta-6/missions/this-is-a-free-call-from"
tags: [gta6, gta6/mission, gta6/side-mission, gta6/missable]
---

# This Is a Free Call From...

## Summary

Lucia gives Shayna, a friend just out of prison, a ride from near Hamlet, and it turns into a tense visit to her boyfriend's house in Southside.

## Point of No Return

## Closes at This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_mission = this.id
SORT severity ASC
```

## Decisions in This Mission

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", moment, impact, timed, reversible
FROM -"_templates"
WHERE type = "gta-decision" AND mission = this.id
```

## Notes

- Lucia-only and time-limited. (Moved from the summary on 2026-12-02.)

The request reaches Lucia's phone while she's near Hamlet. When the hourglass marker appears, go there before taking other jobs, because it can expire. It doesn't count toward the Strangers & Freaks trophy or 100% completion.

## Research

- Opens: PowerPyx, VICE, and the KS Gaming Media chapter guide say after Lawyer Up. FinalBoss and the KS chapter hub say to switch to Lucia after Child's Play, and PowerPyx's walkthrough order lists it after Child's Play. It's recorded as after Lawyer Up, the earliest sourced point. In practice it may fire later.
- Closes: VICE says it "can disappear before Sunset". No source names a precise cutoff mission, and all call it time-sensitive. `closes_mission: m-sunset` is the outer limit, not a promise that it lasts that long.
- Trigger: VICE says a call. PowerPyx and GTABase say a message.
- Rewards per PowerPyx and GTABase: up to about $6,500 in goods to fence, depending on choices.
- Decisions inside it: d-shayna-and-raph and d-shaynas-buyers.
- Recorded as a side mission with a window, not as a separate missable, because it contains decisions.
- Summary (2026-12-02): one spoiler-light sentence for the mission list, from GTABase's mission-list blurbs and Gfinity's story recap. It describes the setup, not the outcome.
- 2026-12-02 audit: Beebom's and GuruGamer's Chapter 4 lists both call it permanently lost if the timer runs out. GuruGamer also names Child's Play as a trigger. Rewards per Beebom: about $1,200 by negotiating, $5,000 to $6,500 by fighting.
- Unlock: early in Chapter 4, once Lawyer Up is done, Shayna messages Lucia when she drives near Hamlet (PowerPyx mission page, https://www.powerpyx.com/gta-6-this-is-a-free-call-from-pick-up-shayna-walkthrough/). GTABase files it under Chapter 3 but says it can spawn in Chapter 4. Checked 2026-12-04.
