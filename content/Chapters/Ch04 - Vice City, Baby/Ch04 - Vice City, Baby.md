---
created: "2026-12-02T18:00"
type: gta-chapter
id: ch04
name: "Vice City, Baby"
order: 4
spoiler: minimal
verified: true
reviewed: 2026-12-04
sources:
  - "https://www.technerdiness.com/gta/gta-6-chapters-missions-list/"
  - "https://www.gtabase.com/missions/gta-6/"
  - "https://www.powerpyx.com/?p=367985"
  - "https://www.dexerto.com/wikis/gta-6/mission-list/"
  - "https://finalboss.io/gta-6-chapter-4-walkthrough"
  - "https://finalboss.io/gta-6-missables"
  - "https://ksgamingmedia.com/gta6/chapters/4/"
  - "https://www.gtabase.com/gta-6/articles/how-to-keep-your-money-safe-in-gta-6"
  - "https://www.gfinityesports.com/article/gta-6-complete-mission-list-and-story-recap"
tags: [gta6, gta6/chapter]
---

# Vice City, Baby

## Summary

Jason and Lucia run their own operation out of Ocean Beach. They hire a lawyer, juggle work for several crews, and prepare the chapter's airport heist through a long run of setup missions that alternate between the two of them.

## Intro

It opens with a move into a suite at the Y Hotel in Ocean Beach. BuckMe Premium is reportedly granted at the start of the chapter. Areas in play include Ocean Beach, the airport, and Vice City Bay. Abe's legal fee is a cash step early in the chapter, so it helps to arrive with money.

## Transition

**Sunset is the point of no return.** Collecting the message at the Y Hotel front desk starts the run to the end of the chapter, and free roam stays off until after Operation Savage Glory, partway into Chapter 5. Finish suite extras and any time-limited pickups before you collect it. Bank money can't be reached from Sunset until after Operation Savage Glory, so carry the cash you'll want.

The last safe point is a separate manual save before collecting the front desk message.

## Missions

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Mission", order, kind, requires, protagonist, point_of_no_return AS "PNR", replayable
FROM -"_templates"
WHERE type = "gta-mission" AND chapter = this.id
SORT order ASC
```

## Opens Here

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, tracking, severity, closes_chapter AS "Closes in", closes_mission AS "Before", closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND opens_chapter = this.id
SORT severity ASC, id ASC
```

## Closes Here

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Missable", kind, severity, opens_chapter AS "Opened in", closes_mission AS "Before", closes_when AS "When", verified
FROM -"_templates"
WHERE type = "gta-missable" AND closes_chapter = this.id
SORT closes_mission ASC
```

## Decisions

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", mission, impact, timed, affects, reversible, verified
FROM -"_templates"
WHERE type = "gta-decision" AND chapter = this.id
SORT mission ASC
```

## Notes

## Research

- **Chapter name:** "Vice City, Baby" per Tech Nerdiness, Red Bull, Dexerto, and Beebom.
- **Point of no return:** GTABase marks Sunset as CHAPTER 4 POINT OF NO RETURN. KS Gaming Media's Chapter 4 hub says the front desk message starts the linked chapter transition and free roam pauses. FinalBoss says to leave the front desk note until other extras are done. PowerPyx's objective for Sunset is "Stop by the Front Desk".
- **Money at the end of the chapter:** Gfinity says the couple's bank accounts are frozen in Starting From Zero. That's single-source and a mild plot spoiler, so the Transition above is vague. GTABase's money guide reports no reset at the end of Chapter 4 and says BuckMe Premium is granted at the start of Chapter 4.
- **Mission count:** GTABase has 26. The lean lists have 25. PowerPyx, Beebom, and FinalBoss have 34 (including objectives). The records hold 27 story missions plus 2 `kind: other` steps.
- **Extra records:**
  - Blood Sweat and Gear: PowerPyx, Tech Nerdiness, Beebom, FinalBoss; not GTABase.
  - Pool Day: `kind: other`. GTABase marks it optional, the others list it.
  - Pay Abe's Fee: `kind: other`, id `m-pay-abes-fee-ch4`. Position differs between sources.
- **Entries with no record:**
  - Call Nate, Nate Will Be in Touch, Heist Plans in Place, Call Valentina Back (phone and wait steps in PowerPyx, Beebom, FinalBoss)
  - Rafa's Kidnapping (PowerPyx, Beebom, FinalBoss; possible spoiler name)
  - It's a Date! (Tech Nerdiness, Beebom)
  - Attend Eddie Acosta's Party (GTABase optional)
- **Order conflicts:**
  - Heavy Lifting vs Party Hard
  - Amateur Hour vs Cash Injections
  - Child's Play vs Power Play
  - Headliners: early in GTABase, after Fully Catered in the others
- **Timed content for the per-chapter pass:** FinalBoss and KS mention a Shayna pickup near Hamlet as Lucia (after Child's Play) and a Felipe lead to do before Power Play. Tech Nerdiness lists a Lucia-only, time-sensitive "This is a Free Call From..." event.
- **Chapter start:** FinalBoss says the chapter starts at Bayside after the Cartel Heist, and the first mission is Ocean Beach at the Y Hotel.
- **Missables pass (2026-12-02):**
  - Side-mission records were added for Bad Driver!, This Is a Free Call From..., Attend Eddie Acosta's Party, Dre'Quan's Gift, and The Last Mile: Passing the Torch.
  - **Money:** the bank freeze in Starting From Zero is now sourced to PowerPyx and FinalBoss, with KS repeating it. See ms-pocket-cash-before-sunset.
  - **Trophies:** none of the chapter's trophies is missable. They're all automatic story rewards: Vice City, Baby! (Another Life), Family Matters (Child's Play), DWNFALL (Headliners), Hi-Jacked (VCIA Takedown), Top of the World, Ma (Starting From Zero), and Classic Blitz Play (first vault job). PowerPyx's trophy roadmap lists only one missable trophy, and it's in Chapter 1.
  - **Not missable, so no record:**
    - Pilot Pete's delivery jobs (they count toward Strangers & Freaks and stay open)
    - That's Where The Money Is... (VICE says the vaults stay available after the story)
    - the automatic Photo/Shoot weapon variants
    - Headliners' Brass Knuckles
    - the BuckMe Black account
  - **Restriction:** PowerPyx says the couple can't be together in public from Making Gainz until VCIA Takedown.
  - **Unrecorded lead:** games.gg says sparing Arnold in Chapter 1 brings a message from Brian and $10,000 in Chapter 4. VGC and eGamers report no reward, so there's no record. It's for the Chapter 1 decision to settle.
- 2026-12-15 (endgame check): free roam doesn't come back between Sunset and Chapter 5. VGC's Sunset walkthrough (https://www.videogameschronicle.com/guide/gta-6-sunset-walkthrough/) says Sunset leads straight into Starting from Zero, and KS Gaming Media's Chapter 5 guide (https://ksgamingmedia.com/gta6/guides/chapter-5/) and NiaDB (https://meowdb.com/gta6/missables) put the return of free roam after Operation Savage Glory. Beebom (https://beebom.com/gta-6-chapter-4-missables-items/) and NiaDB say the checking account is frozen from Sunset (Beebom also says "when you enter Chapter 5"); NiaDB says it reopens after Operation Savage Glory. Beebom's checklist table gives Randy's Mamba and Thrax "before Chapter 4 ends" without saying they're lost (it lists a shop gun the same way); hub Open Questions.
