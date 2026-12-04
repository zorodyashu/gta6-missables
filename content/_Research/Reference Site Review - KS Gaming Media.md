---
created: "2026-12-02T16:30"
type: note
tags: [gta6, research, competitor]
---

# Reference Site Review: KS Gaming Media

Reviewed their GTA 6 Chapter 1 checklist, the Chapter 1 hub, and the Progress page, for structure ideas. **These are notes on how their site is built, not their content.** Their text isn't copied into the guide. Their sources are worth noting for the research phase: PowerPyx, VGC, Beebom, GamesRadar+.

- Chapter 1 checklist: https://ksgamingmedia.com/gta6/guides/chapter-1/
- Chapter 1 hub: https://ksgamingmedia.com/gta6/chapters/1/

## How It's Built

- **One page per chapter, framed as "things to do before you leave Chapter N".** It's a flat list of about 20 steps in rough play order, each with a checkbox.
- **A header card above the list:**
  - **Quick answer:** a one-line summary of the chapter's must-dos.
  - **Location.**
  - **Before you start:** save advice.
  - **Before you continue:** the last free-roam point, and what resets at the chapter change, such as pocket cash.
- **Each step:** a title, a one-to-two-line summary that's always visible, and an optional "Show details" expander with one extra line.
- **Toolbar:** search, "Hide checked", and "Missables only", so items that aren't missable but are convenient to grab now can be hidden.
- **Other features:**
  - a copy-link button on each step
  - per-guide source links under "Further reading"
  - progress saved in the browser, with a backup and transfer page
- **Topic guides alongside the chapter list:** weapons, discoveries, safehouse, and a mission tracker, all filterable by chapter, with a "Show plot spoilers" toggle in the library.
- **The chapter hub calls out whether missed content blocks trophies or 100% completion.**

## What Works, and Is Worth Borrowing

1. **The chapter header card.** It's the "read this before anything else" summary. The "what resets when the chapter ends" part is especially useful, because it's a whole class of missable our model doesn't capture yet (money, stashes).
2. **Progressive disclosure.** Summary first, with detail behind an expander.
3. **Toolbar filters.** Hide checked, missables only, and search.
4. **The completion callout.** Whether missing something actually costs a trophy or 100%. Players care about this more than anything else.
5. **Sources listed for each guide.** Already in our model, as `sources`.
6. **Progress backup and transfer.** Already on our roadmap.

## What Doesn't Work, and What We Do Differently

1. **It's a finish-by list.** Everything is framed as "before you leave the chapter", in play order. Random or triggered events, such as a timed call, an invitation, or a text, can fire **before** you've read down to them. Then you decline the invite or miss the call without knowing. A deadline list can't warn you about something that's about to *start*.
   - **Fix:** organize by **where the player is**, not the chapter end. Surface "can happen now" lookouts **as soon as their window opens**, pinned at the top, with a one-line "if this happens, do this".
2. **Too much detail up front.** The always-visible summary names missions, exact locations, item names, and plot beats. Only a little is behind the expander.
   - **Fix:** layered reveal. The name and a vague hint are visible. The exact steps are behind one tap. Mission names and timing are behind another. Outcomes and the reasons are last.
3. **Mission names are used as timing.** "After <mission>" spoils upcoming mission names.
   - **Fix:** express timing relative to the player ("before your next story mission", "opens in 2 missions"), with the real name behind a tap.
4. **Position is the chapter, not the mission.** The player can't say "I've just finished this mission", so the list can't narrow to what's relevant right now.

## Proposed Changes

These are additive and optional, so they fit schema v1 under the spec's own change rules. See [[GTA 6 Data Spec]].

| Area | Change |
| --- | --- |
| Missable | `hint`: a vague nudge, safe at Minimal, shown before `how` |
| Missable | `trigger`: how a lookout appears. `phone-call`, `text`, `invitation`, `encounter`, `world-event`, `pickup`, `other`. |
| Missable | `trigger_hint`: a spoiler-safe "if X happens…" line |
| Missable | `response`: what to do when it fires, in one line, such as "accept, because declining loses it" |
| Missable | `time_limit`: an in-game time limit once triggered, such as "before 4 p.m. in-game" |
| Missable | `completion`: what missing it costs. `trophy`, `100-percent`, `none`, or `unknown`. |
| Missable | New `kind: economy`, for money, stashes, and savings that reset at chapter changes |
| Decision | `trigger`, `trigger_hint`, and `time_limit` for free-roam and timed choices. Also `hint`. |
| Chapter | `intro`: where you are, and what the chapter opens up |
| Chapter | `transition`: what changes or resets when the chapter ends, and the last safe save point |
| Modeling rule | "Accept it or lose it" prompts (invites, calls) are **lookout missables** with a `response`. Decisions are for real choices with different outcomes. |

| Site | Change |
| --- | --- |
| Position | The player marks the last mission they **completed**, instead of picking a chapter. Everything is worked out from there. |
| Can happen now | A pinned panel of lookouts whose window is open, each with trigger hint, response, and time limit |
| Before your next mission | A checklist of what closes at the next mission, plus a heads-up on its decisions |
| Reveal layers | name + hint → how → timing → outcome / why |
| Save advice | Automatic "make a manual save first" on missions that have in-mission pickups |
| Chapter card | `intro` at the top, and `transition` near the end of the chapter |
| Toolbar | Search, hide checked, and missables only |
| Completion badge | Show what missing the item costs (trophy, 100%, nothing) |
