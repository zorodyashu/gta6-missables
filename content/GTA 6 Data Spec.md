---
created: "2026-12-02T15:00"
type: reference
schema_version: 1
tags: [gta6, spec]
---

# GTA 6 Data Spec

The data model for the GTA 6 guide. It's the "database" behind the site. **The `content/` folder is the source of truth.** Every fact lives in a Markdown note there (the folder opens as an Obsidian vault), and the site gets an exported copy in `data/`. The app can be rewritten in any shape without touching the content, as long as it reads this format.

Schema version: **1**

## Design Principles

1. **Content is data, not layout.** Notes describe the game, not how the page looks. No text like "show this in red" or "put this at the top". The app decides presentation from the fields.
2. **Four entity types, linked by id.** Chapters, missions, missables, and decisions are separate records that reference each other. Each fact is stored once. Reverse links ("which items close at this mission?") are computed, never typed twice.
3. **Ids are permanent.** Once exported, an id is never renamed or reused. Saved progress on the site is keyed by id.
4. **Position, not steps.** Nothing in the data says "do A, then B, then C". Each record has a **window**, a point where it opens and a point where it closes. The app works out from where the player is what's closing soon, what's live, and what to watch for. That's what keeps the guide a checklist and heads-up tool rather than a walkthrough.
5. **Uncertainty is recorded.** Every record carries `verified` and `sources`. Partial knowledge is fine. A window can name only a chapter until the exact mission is known.
6. **Track everything.** Every decision in the game gets a record, including the ones that don't matter (`impact: none`), so the guide is the one place to check.

## Entities

| Entity | What it is | Id pattern | Example id |
| --- | --- | --- | --- |
| **Chapter** | A story chapter. The game's own chapters, which each unlock a batch of content. | `chNN` | `ch03` |
| **Mission** | A story mission, or any mission that gates content or contains a decision | `m-<slug>` | `m-<mission-name>` |
| **Missable** | Anything that can be missed, either a checklist item or something to watch for | `ms-<slug>` | `ms-<item-name>` |
| **Decision** | A choice the player makes, in a mission or in free roam | `d-<slug>` | `d-<decision-name>` |
| **Choice** | One option within a decision. Stored inside its decision. | `<decision id>.<letter>` | `d-<decision-name>.a` |
| **Encounter** | A random event, a world encounter, or a meeting that leads into a named mission. Exported since 2026-12-05 and shown on the site's Events tab. | `ev-<slug>` | `ev-wounded-hunters` |
| **Achievement** | A trophy or achievement, whether or not it can be missed. Vault only for now (not exported). | `ach-<slug>` | `ach-<trophy-name>` |

A slug is lowercase kebab-case, made from the name when the record is created. It isn't changed later, even if the name is.

## Shared Fields

Every chapter, mission, missable, and decision has these:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `id` | string | ✅ | Permanent. See the patterns above. |
| `name` | string | ✅ | Short label. Shown in full only at or above the record's `spoiler` level. |
| `clue` | string | missables and decisions above `minimal` | A spoiler-safe stand-in for `name`, one to three words, such as "Arnold" for "Arnold's fate". Shown instead of the name below the record's spoiler level, so hidden entries can still be told apart and used. If it's missing, the app falls back to "A hidden weapon" / "A choice in <mission>". |
| `spoiler` | enum | ✅ | `minimal` \| `standard` \| `full`: the lowest spoiler level at which the name and hint are shown |
| `verified` | boolean | ✅ | `true` only when confirmed in-game or by a second reliable source |
| `sources` | string[] | ✅ | URLs or references. At least one, unless it was confirmed in-game (`"in-game"`). |
| `notes` | text | | Gotchas and extra context |
| `retired` | boolean | | `true` if research shows the record was wrong. The record is kept rather than deleted, so its id is never reused. Retired records aren't shown. |
| `reviewed` | date | | Vault only, never exported. The day (`YYYY-MM-DD`) the record was last checked against this spec: fields, sections, folder, tags, and its facts where they needed a look. Blank means never reviewed. See **Reviewing Records** below. Applies to encounters and achievements too. |
| `missable` | boolean | items, side missions, encounters, achievements | Whether it can be lost. On missables (items), `false` keeps the record in the vault but leaves it out of the export, so the tracker never shows it. Decision choices and `requires` that point at a hidden item are dropped from the export. On side missions, encounters and achievements it's informational for now; what it does there is still to be decided. Replaces `tracker` (2026-12-04). The exporter still honours `tracker: false` on older notes. |

**Text fields** (`summary`, `what`, `how`, `notes`, and so on) are plain text with light Markdown: paragraphs, bullet lists, **bold**. No HTML and no images.

## Windows

Missables, and missions that can themselves be missed, use two **window points**: `opens` and `closes`. Each point is written as the same group of fields:

| Field | Type | Notes |
| --- | --- | --- |
| `mission` | mission id \| null | The mission that marks this point. Preferred whenever it's known. |
| `when` | `start` \| `complete` | Whether the point is when that mission **starts** or when it's **completed** |
| `chapter` | chapter id \| null | Required. If `mission` is set, it must be that mission's chapter (the export checks this). While research is incomplete, the chapter alone is enough. |
| `note` | text | A condition that isn't a mission, such as "after buying a garage", "only at night", or "from game start" |

Rules:
- `opens` with no mission and no chapter means from game start.
- `closes` with no mission and no chapter means it **never closes**. That makes it `severity: soft`, unless it's a `lookout` that's random.
- **In-mission items**: an item that only exists during one mission opens at that mission's `start` and closes at its `complete`.

## Chapter

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `order` | number | ✅ | Sort order |
| `summary` | text | | Spoiler-light overview of what the chapter unlocks |
| `intro` | text | | Where you are and what opens up. Shown at the top of the chapter in the Missions list. |
| `transition` | text | | What changes or resets when the chapter ends (such as pocket cash), and the last safe save. Shown as a MUST DO once the chapter's last mission is up next. |

A chapter is **reached** when it's the first chapter, when any mission in it is checked, or when the previous chapter's end mission is checked. The end mission is its last point-of-no-return mission, or else its last story mission.

## Mission

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `chapter` | chapter id | ✅ | |
| `order` | number | ✅ | Play order within the chapter. Gaps are fine (10, 20, 30), so missions can be inserted later. |
| `kind` | enum | ✅ | `story` \| `side` \| `other` |
| `requires` | mission id[] | ✅ | Missions that must be finished before this one appears. **Take it from a source's stated unlock condition, never from list order or mission numbering.** Missions often open in parallel, and a list-order guess hides missions that are available. List every stated prerequisite (`[m-a, m-b]` when both must be done). See **Prerequisite Rules** below for the edge cases. Use an empty list if it's available as soon as its chapter is reached. |
| `protagonist` | enum | ✅ | See Protagonist below |
| `point_of_no_return` | boolean | ✅ | `true` if starting or finishing it permanently changes the world or closes a batch of content |
| `pnr_note` | text | | What changes at the point of no return. This field is spoiler-gated. |
| `replayable` | enum | | `yes` \| `no` \| `unknown`. Says whether in-mission missables and choices can be redone from a replay. |
| `opens` / `closes` | window | | Only for side missions that can themselves be missed. The site doesn't read it, so such a mission also needs a warning `ms-` (see **Where does it go?** under Vault Layout) |
| `trigger` | enum | side missions | How it starts. Same values as on missables (see **Triggers** below). Leave blank when it's simply a marker that appears after `requires`. |
| `trigger_hint` | text | side missions | The lead-in in a line, such as "Bud is standing on his car on the highway" or "a flyer at Skeeter's bar" |
| `starts_from` | encounter id | | The encounter that leads into it, when that encounter has its own record |
| `missable` | boolean | side missions | `true` when it has a `closes` window. See Shared Fields. |
| `summary` | text | | One sentence, shown under the mission name as a reminder of what it was. Describe the setup and the main activity, never the outcome (no deaths, betrayals or twists), since it also shows on missions you haven't played yet. Hidden above the mission's `spoiler` level until the mission is checked off. On missions not yet checked off it's blurred like a spoiler tag until clicked or tapped. |

Which missables a mission closes is **not stored on the mission**. It's computed from the missables whose `closes.mission` points at it. The same goes for its decisions, which come from `decision.mission`.

### Tracked Missions

The player marks progress by checking off missions. **Every mission is tracked and gets a checkbox**, story and side, so nothing goes unchecked (per the owner, 2026-12-04). Up next lists story missions first, then side missions. So every mission must be entered in the data with `requires`. Don't leave missions out because nothing hangs on them.

*Before 2026-12-04, only missions where a missable opened or closed, with a decision, or at a point of no return got a checkbox, and untracked missions were skipped over in prerequisites. The app keeps that logic behind a helper in case it's wanted again.*

Checking a mission also checks every tracked mission it depends on, since you can't have played it otherwise. A mission stays hidden until its prerequisites are checked, which keeps upcoming mission names unspoiled.

### Prerequisite Rules

A wrong `requires` either hides a mission the player already has, or shows one too early. Hiding is worse, so when in doubt, anchor early.

| Situation | What to put in `requires` |
| --- | --- |
| The source names the mission(s) that unlock it | Those missions. Two or more if it needs all of them. |
| It needs only the **first part** of a multi-part mission (Dubious Provenance) | That mission's own prerequisite, so it isn't hidden until the last part. Say so in the Unlock line. |
| It's unlocked by something outside the tracker: money, a poster, a stranger strand that isn't in the vault | The nearest tracked mission that has to come first, or `[]` if it's open from the chapter start. |
| A chapter-end mission needs "every other main mission" | Every story mission in the chapter that nothing else depends on (see `m-bricked-up`). Leave out missions that can be missed. |
| A source only says "several missions open in any order" | Anchor each at the mission they open after, and mark the Unlock line `not stated`. |
| No source says | Keep the best guess, and write the Unlock line as `not stated … Unconfirmed`, so the audit lists it. |

**The Unlock line.** Every mission's `## Research` ends with one line saying what unlocks it, in your own words, which sources say so, and the date checked:

`- Unlock: Coming Home: Lucia calls about half a day later (GTABase). Checked 2026-12-03.`

When the condition isn't stated, start with `not stated` and end the statement with `Unconfirmed`. When a fix changes `requires`, add what it was. The audit in [[GTA 6 Coverage Protocol]] §6 checks for this line.

## Missable

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `kind` | enum | ✅ | See Kinds below |
| `tracking` | enum | ✅ | `checklist`: a known thing to do before its deadline. `lookout`: something that may come up, such as a random event or a timed encounter, that the player should keep an eye out for. |
| `start` | enum | missable items | How you come to it, which decides where the site lists it. `wild`: you stumble on it while free-roaming (an encounter or world event); it goes under **Out in the world**. `contact`: a call, text, invite or prompt comes to you and you have to answer; under **Calls, texts and invites**. `you`: you go and start it yourself (a side mission, a pickup, a purchase); under **Closing soon** or **Do eventually**. `mission`: it happens inside a mission, so the mission starts it; must match an in-mission window. Lookouts are `wild` or `contact`, and the export check warns when `tracking` and `start` disagree. Added 2026-12-09 |
| `severity` | enum | ✅ | `permanent`: gone for this save. `hard`: comes back, but only through a long or costly path. `soft`: can be done after the story. |
| `protagonist` | enum | ✅ | See Protagonist below |
| `opens` | window | ✅ | |
| `closes` | window | ✅ | |
| `hint` | text | | A vague nudge, safe at Minimal, such as "look around the house before you leave". Shown before any detail. |
| `trigger` | enum | lookouts | How it appears. See **Triggers** below. |
| `trigger_hint` | text | lookouts | A spoiler-safe "if this happens…" line, such as "If a contact calls during free roam…" |
| `response` | text | lookouts | What to do when it fires, in one line, such as "Answer it, because missing the call loses it" |
| `time_limit` | text | | An in-game time limit once triggered, such as "before 4 p.m. in-game" |
| `completion` | enum | | What missing it costs: `trophy`, `100-percent`, `none`, `unknown` |
| `location` | text | | Where to find it, spoiler-light |
| `region` | region[] | `wild` items | Which of the map's six regions it can happen in: `vice-city`, `leonida-keys`, `grassrivers`, `port-gellhorn` (with Kelly County), `ambrosia`, `mount-kalaga` (with Lummox County). More than one when it can turn up in several. The site's region picker hides `wild` items from other regions. Leave it empty when sources don't place it; an empty region shows everywhere. Also on encounters. Added 2026-12-09 |
| `requires` | missable id[] | | Missables that must be done first, such as owning a garage before keeping a vehicle |
| `reward` | text | | What you get |
| `garage` | enum | vehicles | For a reward vehicle you keep: does it come with its own garage space? `included`: yes, the reward is a garage with the car in it. `needs-slot`: no, so have a free garage spot before you start (the app should say so). `unknown`: sources don't say. Leave it empty when no vehicle is kept. Added 2026-12-04 |
| `for_mission` | mission id | missable side missions | The `m-` this record carries the warning for. Required when that mission has `missable: true`: the exporter fails the check if a missable mission has no `ms-` pointing back at it, or if two do. The app gives the mission a "⚠ Missable" chip, shows the record under the mission's name once the mission is on show, and shares one done state between the two. Keep the closing point the same on both (the check warns if they differ). Added 2026-12-04 |
| `lost_on` | enum | | For something that hangs on how an attempt goes: `fail` when losing, failing or running out of time loses it (a bet, a fight, a timed bonus), `pass` when succeeding is what loses it. The app shows a Passed / Failed selector on the card so the player can record the result: the losing result marks it missed, the other marks it done. Leave it empty when there's nothing to pass or fail. Such an item can be `permanent` with no `closes` point, because the loss comes from the result, not a deadline. Not allowed with `for_mission` (the export check fails). Added 2026-12-09 |
| `grab` | boolean | | `true` for an easy grab that is **not missable** but worth taking while you're there: a collectible card inside a mission or a story-only place (they sell). Use with `missable: false`, `severity: soft` and `kind: collectible`. Unlike other `missable: false` items it is exported: the app tags it 🃏 EASY GRAB · not missable, lists it under its mission's During the mission (in-mission window) or under Do eventually, never warns, and when its window passes it drops off instead of counting as missed. Not with `for_mission` or `lost_on`. Added 2026-12-15, per the owner |
| `from_event` | encounter id | | The encounter that gives it, when the encounter has its own record (vault only, not exported) |
| `closes_by` | text | | Vault only. The sites behind the recorded `closes`, when sources disagree on the deadline. Added 2026-12-05 |
| `closes_alt` | text | | Vault only. The other deadline sources claim, with who claims it, starting with `earlier:`, `later:`, `never:` or `may not be lost:`. **When sources disagree, the record uses the earliest claimed close as a placeholder**, says in `closes_note` that it may stay open longer, and keeps the other claim here so later research knows what to re-check (per the owner, 2026-12-05). `tools/audit-missables.ps1` section 5 lists every record that has one. Added 2026-12-05 |
| `what` | text | ✅ | What it is, in one or two sentences |
| `how` | text | ✅ | How to get or do it |

### Triggers

`trigger` says how something starts. It's shared by missables, side missions, encounters and free-roam decisions. The values fall into two groups, which answer "do I stumble on this, or does something send me there?":

| Group | Value | Meaning |
| --- | --- | --- |
| Found in the world | `encounter` | A person or scene you come across (Bud on his car on the highway) |
| | `world-event` | Something happening in the world, often random or timed |
| | `pickup` | An object you find and interact with |
| Lead-in | `phone-call` | A contact calls |
| | `text` | A text or app message |
| | `invitation` | An invite, such as a party or a club |
| | `flyer` | A flyer, poster or sign that starts it |
| | `story` | Opens after a story mission, with a marker on the map |
| Either | `other` | Say what in `trigger_hint` |

`flyer` and `story` were added 2026-12-04.

### Flags

The site shows a flag on every missable. Flags are worked out from the fields, so nothing extra is entered:

| Flag | When | Meaning |
| --- | --- | --- |
| **MUST DO** | `severity` is `permanent` or `hard` | It expires. Do it before its window closes. |
| **LOOK OUT** | `tracking: lookout` | It may come up at any point in its window. Watch for it and know how to respond. |
| **NOTE** | `severity: soft` and not a lookout | Doesn't expire. Convenient to grab now. |

A lookout that also expires gets both LOOK OUT and MUST DO. Any `time_limit` is shown next to the flags.

### Missed

A missable counts as **missed** when either:
- its `closes` mission is checked while the item isn't, or
- the player recorded a choice that locks it, or didn't pick the choice that unlocks it.
- it has `lost_on` and the player recorded that result (Failed for `fail`, Passed for `pass`).

The site lists missed items in their own tab, with the reason. The player can still check one off, if they got it after all.

**Modeling rule:** an "accept it or lose it" prompt (an invitation, a call, a text) is a **lookout missable** with a `response`. A **decision** is only for real choices that lead to different outcomes.

**Choice-dependent missables:** if a missable only exists, or only disappears, because of a decision, record that on the **choice** (`unlocks` / `locks`), not on the missable. The app works out the reverse link.

### Kinds

| Kind | Covers |
| --- | --- |
| `weapon` | Weapons and weapon variants |
| `vehicle` | Cars, bikes, boats, aircraft |
| `clothing` | Outfits, clothing items, tattoos, hairstyles |
| `side-mission` | Side missions, strangers, odd jobs |
| `character` | Phone calls, interactions, relationships, companions |
| `collectible` | Collectibles tied to a time window |
| `property` | Properties and businesses |
| `purchase` | Limited-time purchases: stores, websites, stock |
| `upgrade` | Abilities, skills, unlocks |
| `activity` | Minigames, hobbies, events |
| `random-event` | World encounters that appear by chance or for a limited time |
| `economy` | Money, stashes, savings, and anything that resets at a chapter change |
| `trophy` | Trophies or achievements that are missable in their own right |
| `world-state` | Places and things that change for good |
| `other` | Anything else. Add a kind to this list if a pattern shows up. |

### Protagonist

| Value | Meaning |
| --- | --- |
| `any` | Either protagonist can do it |
| `jason` | Jason only |
| `lucia` | Lucia only |
| `each` | Has to be done separately as each protagonist |

## Decision

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `mission` | mission id \| null | ✅ | `null` for free-roam decisions |
| `chapter` | chapter id | ✅ | The mission's chapter, or where a free-roam decision becomes available |
| `protagonist` | enum | ✅ | Who makes the choice |
| `moment` | text | ✅ | When it comes up, such as "near the end, after the chase". **Always safe at Minimal**, so the player can get a heads-up with nothing spoiled. |
| `trigger` / `trigger_hint` / `time_limit` | | free-roam | Same meaning as on missables. Used when `mission` is null. |
| `hint` | text | | A spoiler-safe nudge, such as "think about who you'll need later" |
| `kind` | enum | ✅ | `dialogue` \| `action` \| `approach` (how to run a job) \| `crew` \| `target` (who or what to pick) \| `other` |
| `timed` | boolean | ✅ | `true` if the game forces a quick answer. Worth a heads-up before the mission. |
| `impact` | enum | ✅ | See the Impact scale below |
| `affects` | enum[] | ✅ | Any of: `story`, `ending`, `character`, `relationship`, `money`, `missables`, `world`, `trophies`, `gameplay`, `nothing` |
| `consequence_at` | mission id \| null | | Where the effect actually shows up, if it's delayed. For example, a choice in chapter 2 that pays off in chapter 5. |
| `reversible` | enum | ✅ | `no` \| `replay` (can be redone through mission replay) \| `reload` (only by reloading a save) \| `unknown` |
| `situation` | text | ✅ | What the choice is about. Spoiler-gated. |
| `choices` | choice[] | ✅ | Two or more |
| `recommended` | choice id \| null | | `null` when it's purely personal preference |
| `recommendation` | text | | Why. Usually "this keeps the most content open". |

### Choice

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `id` | string | ✅ | `<decision id>.a`, `.b`, ... |
| `label` | string | ✅ | The option as the game presents it |
| `outcome` | text | ✅ | What happens. Spoiler-gated with the decision. |
| `gains` | text | | What this option gets you |
| `loses` | text | | What this option costs you, the trade-off |
| `unlocks` | missable id[] | | Missables that only exist if this option is picked |
| `locks` | missable id[] | | Missables this option permanently removes |

### Impact Scale

| Impact | Meaning |
| --- | --- |
| `none` | No lasting effect. Flavor only. Still recorded, so the player knows it doesn't matter. |
| `cosmetic` | Changes looks or lines, nothing else |
| `minor` | Small differences, such as some money, one vehicle, or a later line of dialogue |
| `major` | Changes a mission outcome, a character's fate or a relationship, or locks or unlocks missables |
| `critical` | Affects the ending, or permanently locks a substantial chunk of content |

**Rule:** any choice whose `locks` includes a `permanent` missable makes the decision at least `major`.

## Encounter

Exported to `events` in the site data (2026-12-05, per the owner: a one-time event is an experience worth not missing, even with nothing to collect). The app lists each on the Events tab with a "seen it" tick, and lists every item in `rewards` by name, hidden (`missable: false`) items included. Each exported reward also carries the item's `kind`, so the card can tag vehicles, weapons and upgrades. An item that can be lost still needs its own `ms-`, which keeps its warning in To Do; link the two both ways (`rewards` here, `from_event` on the item).

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `kind` | enum | ✅ | `random-event` (appears by chance) \| `encounter` (a fixed person or place you come across) \| `lead-in` (a meeting that starts a named mission) |
| `missable` | boolean | ✅ | Can it be failed, driven past, or lost for good? |
| `trigger` / `trigger_hint` | | ✅ | See **Triggers**. This is where "found in the world" or "sent there by a call" is recorded. |
| `leads_to` | mission id | | The named mission it starts, for `lead-in` |
| `rewards` | missable id[] | | Item records it gives |
| `recurs` | enum | ✅ | `yes` \| `no` \| `unknown`: does it come back after you miss or fail it? |
| `protagonist` | enum | ✅ | |
| `opens_chapter` / `opens_note` | | | When it can first appear |
| `time_note` | text | | Time-of-day or weather conditions |
| `location` | text | | |
| `region` | region[] | | Same as on missables. The Events tab filters by it. Added 2026-12-09 |
| `fail_note` | text | | How it's lost |

Sections: `## What`, `## How`, `## Notes`, `## Research`. Template: `GTA Encounter`.

## Achievement

Vault only for now: the exporter skips `gta-achievement`.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `grade` | enum | | `bronze` \| `silver` \| `gold` \| `platinum` \| `unknown` |
| `missable` | boolean | ✅ | Can it be locked out on a save? |
| `missable_note` | text | | What locks it out |
| `tied_to` | id[] | | Missions, items, decisions or encounters it depends on |
| `protagonist` | enum | | |

Sections: `## What` (the requirement, in our own words), `## How`, `## Notes`, `## Research`. Template: `GTA Achievement`.

## Export Format

The export produces one JSON file. It's flat collections, not nested by chapter, so any app can group and order them however it likes.

```json
{
  "schema_version": 1,
  "generated": "2026-12-02T15:00:00",
  "chapters":  [ { "id": "ch01", "name": "...", "order": 1, "spoiler": "minimal", "verified": true, "sources": ["..."] } ],
  "missions":  [ { "id": "m-example", "chapter": "ch01", "order": 10, "kind": "story", "protagonist": "any", "point_of_no_return": false, "...": "..." } ],
  "missables": [ {
      "id": "ms-example", "name": "...", "kind": "vehicle", "tracking": "checklist", "severity": "permanent", "protagonist": "any",
      "opens":  { "mission": "m-example", "when": "complete", "chapter": "ch01", "note": null },
      "closes": { "mission": "m-later",   "when": "start",    "chapter": "ch02", "note": null },
      "what": "...", "how": "...", "spoiler": "minimal", "verified": false, "sources": ["..."]
  } ],
  "decisions": [ {
      "id": "d-example", "name": "...", "mission": "m-example", "chapter": "ch01", "protagonist": "lucia",
      "moment": "...", "kind": "dialogue", "timed": true, "impact": "major", "affects": ["missables"],
      "reversible": "no", "situation": "...", "recommended": "d-example.a", "recommendation": "...",
      "choices": [
        { "id": "d-example.a", "label": "...", "outcome": "...", "gains": "...", "loses": "...", "unlocks": ["ms-example"], "locks": [] },
        { "id": "d-example.b", "label": "...", "outcome": "...", "locks": ["ms-example"] }
      ],
      "spoiler": "standard", "verified": false, "sources": ["..."]
  } ]
}
```

The site loads it as `data/guide.js` (`window.GUIDE_DATA = { ... }`). That's the same JSON wrapped for opening from disk, written by the same export. Anything that only matters to the vault (`created`, `domain`, `tags`, `## Research`) is left out.

### Changing the Schema

| Change | Allowed? | What to do |
| --- | --- | --- |
| Add an optional field | Any time | Add it here. Apps ignore fields they don't know. |
| Add an enum value | Any time | Add it here. Apps show unknown values as `other`. |
| Add a required field | With a version bump | Fill it on every existing record, bump `schema_version`, and note it in the changelog |
| Rename or remove a field, or change what it means | Avoid. Only with a version bump. | Bump the version, write the migration in the changelog, and update the export |
| Rename or reuse an id | **Never** | Retire the old record and create a new one |

Every change to the model, rules or filing gets a dated entry in this note's **Changelog**, even when no field changes.

### Reviewing Records

`reviewed` says when a record was last checked against this spec. The newest date in the Changelog below is the **model date**, skipping entries that end "No review needed.": an optional field that old records can do without doesn't make them out of date. A record with `reviewed` blank or older than the model date may not match the current rules, and `export-vault.ps1 -CheckOnly` prints how many of each type are due.

A review checks the record against the spec as it stands: required fields filled for its type and kind, the right folder and tags, sections named as the template has them, the `- Unlock:` line on missions, windows that agree with `requires`, and a warning `ms-` for any missable side mission. Fix what's wrong, research what's missing where a source can settle it, log any data change in [[GTA 6 Changelog]], then set `reviewed` to the day. A gap no source settles stays open (an `Unconfirmed` Unlock line, `verified: false`) and goes in [[GTA 6 Backlog]]; it doesn't stop the record counting as reviewed.

## How the App Uses This

These are not part of the data model. They're listed here to show the model supports them:

- **Position = checked missions.** There's no "current chapter". Lists aren't split by chapter. An item shows while its window is open, whichever chapters it spans.
- **To Do:**
  - Sorted by urgency (2026-12-04, per the owner). Missions and items share the lists, and a missable side mission appears once, as its `ms-` card:
  - **▶ Story:** the story missions you can play now, with checkboxes, and their decisions behind a tap
  - **⚠️ Closing soon:** one card for each mission you could play now that would close or lock something, with what to do before starting it, during it, before finishing it, and what a choice in it can lock. Missable side missions land here when their deadline is next
  - **👀 Keep an eye out:** lookouts that aren't missions (calls, texts, random events) and free-roam decisions
  - **📋 Do eventually:** every other open item, missable side missions included, soonest deadline first
  - **Anytime** (collapsed): side missions that never close, with checkboxes
  - **Do first:** when an item is open and something that takes it away can be played now, the item gets a ⚠ DO FIRST flag and a line naming that mission. That covers the mission it closes at, the last mission of the chapter it closes with, or a choice in a mission that locks it (choices get a line but no flag). The mission's Story row, and its row in Missions, show "⚠ N to do first" and "⚠ choice can lock N". All of this is worked out from `closes`, chapter ends and choice `locks`; nothing extra is entered
  - **Missable side missions** (an `ms-` with `for_mission`): the card goes by the mission's name, and its checkbox is the mission's. The mission's row in Missions gets "⚠ Missable · gone when…", and "Missed" once the window closes
  - "Checked off", collapsed, for items already done
- **Missions:** grouped by chapter, with each chapter collapsed. Missions stay hidden until their prerequisites are checked. Tracked missions get checkboxes, and there's a "Mark all done" button for each chapter.
- **Decisions:** every decision the player can see, where they record what they picked. Recorded choices then lock or unlock missables.
- **Missed:** what was lost, and why.
- **Layered reveal:** name (or `clue`) and hint first. Details, Timing, Sources, Hint, The choice, and Outcomes are icon buttons, each opening its own panel. The spoiler level only swaps the name for the clue and hides the hint; the panels are always available, since they're already behind a tap.
- **Delayed consequences:** `consequence_at` lets the app remind the player, at a later mission, that an earlier choice pays off there.

## Vault Layout

```
content/                                # In the repo; opens as an Obsidian vault
├── _templates/                         # GTA Chapter / Mission / Missable / Decision / Encounter / Achievement
├── GTA 6 Missables.md                  # Hub
├── GTA 6 Data Spec.md                  # This note
├── GTA 6 Decisions.md                  # Index of every decision (Dataview)
├── _Research/                          # Raw findings, never exported
├── Chapters/
│   └── ChNN - <Chapter Name>/
│       ├── ChNN - <Chapter Name>.md    # Chapter note (template: GTA Chapter)
│       ├── m-<slug>.md                 # Story missions only (template: GTA Mission)
│       └── d-<slug>.md                 # Decisions made in those story missions
├── Side Missions/                      # Side missions (m-), missable side jobs (ms- kind side-mission), and their decisions
├── Events & Encounters/                # Encounters (ev-), random-event items, and free-roam decisions
├── Weapons/                            # Unique weapons (ms- kind weapon)
├── Vehicles/                           # Unique vehicles and vehicle builds
├── Clothing/                           # Unique clothing, jewelry and outfits
├── Collectibles/                       # Cards, books, and other collectibles tied to a window
├── Money & Bonuses/                    # Cash, stashes, chapter-change resets, mission bonuses
├── Achievements/                       # Achievements (ach-) and trophy items
└── Misc/                               # Errands, activities, upgrades, property
```

- **Records are found by `type`, not by folder.** The exporter reads every folder except `_Research`, so a note can move between folders without breaking anything. Ids and file names never change when a note moves, so wikilinks and saved progress survive.
- **File name = id.** That keeps names unique across the vault and makes export trivial. The readable name is in the `name` property and the H1, and Dataview tables show it.
- **Filing (2026-12-04):** a note goes in the folder for **what it is**. Chapter folders hold only the chapter note, story missions, and their decisions. Items go in their subject folder (Weapons, Vehicles, Clothing, ...), whatever chapter they open in; `opens_chapter` and `closes_chapter` record the window. A decision sits next to its mission, so research on a mission stays in one place, and every mission note lists its decisions in a Dataview block. Free-roam decisions go in Events & Encounters. When a kind doesn't fit an existing folder, add a folder and list it here.
- **Events + items:** an encounter gets its own `ev-` record, and each unique item it gives gets its own record in the item's folder, linked with `rewards` / `from_event`. Example: `ev-wounded-hunters` → `ms-hunters-laird-350`.
- **Tags** are nested under `gta6/`, so Obsidian's tag pane and `tag:` search group them, and an AI can find a whole class at once:

  | Tag | On |
  | --- | --- |
  | `gta6/chapter` | Chapter notes |
  | `gta6/mission` plus `gta6/story-mission` or `gta6/side-mission` | Missions |
  | `gta6/decision` | Decisions |
  | `gta6/item` plus `gta6/<kind>` (`gta6/weapon`, `gta6/vehicle`, `gta6/clothing`, ...) | Missable records |
  | `gta6/event` | Encounters and random-event items |
  | `gta6/achievement` | Achievements |
  | `gta6/missable` | Anything with `missable: true` |
  | `gta6/index` | Index notes such as [[GTA 6 Decisions]] |

  Tags mirror the fields. The fields (`type`, `kind`, `missable`) are the source of truth, and the tags are kept in step for search.
- **Fields → properties:** every scalar field is a flat property. Window points are flattened: `opens_mission`, `opens_when`, `opens_chapter`, `opens_note`, and the same for `closes_`. The export nests them back into `opens` and `closes`.
- **Long text → body sections.** Each template has `##` sections named after the fields (`## What`, `## How`, `## Situation`, and so on). Choices are a table in the decision note.
- **`## Research` is never exported.** Conflicting sources and open questions go there or in `_Research/`, in your own words, because the repo is public.
- **Note types:** `type` is `gta-chapter`, `gta-mission`, `gta-missable`, `gta-decision`, `gta-encounter`, or `gta-achievement`. The `gta-` prefix keeps them apart from the vault's own `project` / `area` / `note` types, and from any other game guide later.
- **No checkboxes** in any of these notes. They're data, not tasks.
- **Indexing:** the chapter notes' Dataview tables and [[GTA 6 Decisions]] index the records. Queries use `FROM -"_templates"` so template placeholders never show up.
- **Own words only, everywhere.** The repo is public, so no pasted guide text anywhere, `## Research` and `_Research/` included. Short quotes (under 15 words, in quotation marks, with the source named) are fine. Summarise the rest.

### Where does it go?

`ms-` means **missable** (`type: gta-missable`). The site warns only through `ms-` records. It never reads a mission's own `missable` or `closes` (a missable mission reaches the site through its `ms-` and that record's `for_mission`), `ev-` records show only on the Events tab, which never warns, and `ach-` records aren't exported at all. So anything that can be lost needs an `ms-` record, or the site won't warn about it.

| It is… | Records | `kind` | Folder |
| --- | --- | --- | --- |
| A story mission | `m-` | `story` | `Chapters/ChNN - …/` |
| A named side mission: it appears in a guide's mission or strangers list | `m-` | `side` | Side Missions |
| …that can close for good | The `m-` (checkbox, decisions, `requires`), plus an `ms-` that carries the warning, with `for_mission` pointing at the `m-`. Set `missable: true` and the window on the `m-` as well. The check fails if the link is missing. | `ms-`: `side-mission` | Side Missions |
| A side job that isn't a named mission: a timed call, an invite, an errand | `ms-` only | `side-mission`, or `character` for a follow-up with a character | Side Missions, or Misc for `character` |
| A decision | `d-` | — | Next to its mission. Free-roam decisions go in Events & Encounters |
| Any event: a random event, a world encounter, a secret encounter, a lead-in meeting | An `ev-` (vault only), but only when the event gives something that can be lost (per the owner, 2026-12-04). Otherwise no `ev-`; a unique item it gives still gets its own `ms-` with `missable: false` | `random-event` / `encounter` / `lead-in` | Events & Encounters |
| …that gives a separate item that can be lost | The `ev-`, plus an `ms-` for each item, linked with `rewards` / `from_event` | The item's own kind | The item goes in its own subject folder |
| …that can be missed, with no separate item (its reward is a stat or bonus, or nothing) | The `ev-`, plus one `ms-` that carries the warning, with `from_event` | `random-event`, or `upgrade` for a stat boost | Events & Encounters |
| A weapon, vehicle, or piece of clothing, jewelry or tattoo | `ms-` | `weapon` / `vehicle` / `clothing` (`purchase` if it's lost by not buying it in time) | Weapons / Vehicles / Clothing |
| A collectible tied to a window | `ms-` | `collectible` | Collectibles |
| Cash, a stash, a chapter-change reset | `ms-` | `economy` | Money & Bonuses |
| An optional bonus inside a mission (stay undetected, keep every crate) | `ms-` | `other` | Money & Bonuses |
| A trophy that can be missed | `ms-` (so the site shows it). An `ach-` is optional, for reference | `trophy` | Achievements |
| A trophy kept for reference only | `ach-` | — | Achievements |
| A property or garage, an activity, an upgrade not from an encounter, anything else | `ms-` | `property` / `activity` / `upgrade` / `other` | Misc |

- **Folder = what you end up with; `kind` = what sort of thing it is.** When a record gives two things (a garage that comes with a car), file it by the main reward: `ms-1010-cheetah-garage` is in Vehicles.
- **A mission and its warning `ms-`:** the `ms-` opens when the mission becomes available (the mission's own `requires`, `opens_when: complete`) and closes when the mission does. Its `## How` names the mission. Its name says what to do: "Play Bad Driver! before Power Play".
- **Same slug, different prefix is fine:** `m-thrillbillies` (the mission) and `ms-thrillbillies` (its warning) are two records and can both exist.
- **Not sure?** Pick the closest row, say why in `## Research`, and add a line to the hub's Open Questions.

## Note Format (Export Contract)

The export script (`tools/export-vault.ps1` in the repo) parses these notes. It has a deliberately simple parser, so these rules are strict.

**Frontmatter**
- One `key: value` per line. No nested objects, and no multi-line values.
- Free text is always in double quotes: `name: "Pick up the cigars"`. An inner double quote is written `\"`.
- Empty values are left blank (`reward:`), not `""` or `null`.
- Booleans are `true` / `false`. Numbers are plain (`order: 30`).
- **Ids and enums are plain, never wikilinks:** `closes_mission: m-recalibration`, not `"[[m-recalibration]]"`. The only wikilinks allowed are `domain` and `project`.
- **Short lists** (ids, enums) go inline: `requires: [m-a, m-b]`, `affects: [missables, money]`, or `[]`.
- **`sources`** is a block list of quoted URLs:
  ```
  sources:
    - "https://example.com/page"
  ```
  Use `"in-game"` for something confirmed by playing.

**Body**
- Long text goes in `##` sections with the exact names the templates use. The section names are the contract:
  - Chapter: `## Summary`, `## Intro`, `## Transition`
  - Mission: `## Summary`, `## Point of No Return`
  - Missable: `## What`, `## How`, `## Notes`
  - Decision: `## Situation`, `## Choices`, `## Recommendation`, `## Notes`
- `## Research` and any Dataview blocks are never exported.
- **Choices table:** keep the template's columns exactly. `Unlocks` and `Locks` are comma-separated missable ids. There are no pipe characters inside cells.

**Validation:** the export stops on duplicate ids and on references to ids that don't exist. It warns about missing required fields, unknown enum values, and a `closes_chapter` that doesn't match the mission's chapter (it uses the mission's chapter).

## Research Rules (for anyone filling the vault, including AI agents)

- **Own words only**, in every section. The repo is public, so pasted text isn't allowed even in `## Research`. Short attributed quotes are fine.
- **`verified: true` needs two independent sources that agree**, or `"in-game"`. Otherwise use `false`. Unverified entries are still worth adding, because the site hides them by default.
- **Every source listed was actually read.** Don't cite pages you didn't open.
- **Don't guess.** If a deadline is only known roughly, set just `closes_chapter`, or use `closes_note`, and say so in `## Research`.
- **Spoiler levels:** `minimal` if the name, hint, and what-it-is reveal no plot. `standard` if they reveal a character beat or event. `full` for major story spoilers. `moment` and `clue` must make sense at minimal for every entry, and any missable or decision above `minimal` needs a `clue`.
- **What gets a record (inclusion rule, revised 2026-12-02 per the owner).** The tracker shows **only things that can be lost**: anything that closes at a mission, a chapter change, a choice, a timer, or a random encounter you can drive past or fail. Drive-by encounters count. **The vault logs everything unique** (per the owner, 2026-12-04): every mission and side mission gets an `m-` whether or not it can be missed, and unique rewards that never expire (weapon variants, vehicles, stat upgrades, yard-sale items) get an `ms-` with `missable: false`, so they stay in the vault and never reach the site. Research the missable ones first, and log the rest later or as they come up. If the sources disagree on whether something can be missed, keep it visible and say which source claims what in `## Research` and `closes_note`. Never record automatic story rewards, shop stock, repeatable jobs or Illegal Operations, or scenery. Write the reason for every decision in the [[GTA 6 Coverage Ledger]].
- **Every mission gets an Unlock line, and `requires` comes from it.** Read the mission's own page, plus the page of the mission before it ("starts right after", "then calls"). Never copy list order or numbering into `requires`. See Prerequisite Rules above.
- **Sweep by catalogue as well as by chapter.** Follow [[GTA 6 Coverage Protocol]]. Every entry on every catalogue gets a disposition in [[GTA 6 Coverage Ledger]].
- **List aliases.** In `## Notes`, give the names players use ("Also called: the furry mission"), so the vault can be searched by them.
- **Edition content:** until an `edition` field exists, put "(Ultimate Edition)" in the `name` and say so in `opens_note`.
- **Log every data change in [[GTA 6 Changelog]].** One row per change (added / removed / adjusted) with `pending` in the On GitHub column. `tools\publish.ps1` marks the rows once the change is pushed.

## Changelog

This is the schema's changelog. Changes to the guide's content go in [[GTA 6 Changelog]]. The newest date here is the model date (see **Reviewing Records**).

- 2026-12-15 — Missables gain `grab`, per the owner: collectible cards that come up during missions are flagged even when they can't be lost, because they're easy to grab and sell. Exported despite `missable: false`; the app shows them with an EASY GRAB tag and never marks them missed (JS v22, CSS v15). No version bump (optional field). No review needed.
- 2026-12-09 — Missables gain `start` (`wild` / `contact` / `you` / `mission`) and missables and encounters gain `region` (the map's six regions), per the owner: To Do splits Keep an eye out into things you stumble on in the world (filtered by the region you're in) and calls, texts and invites, while things you start yourself stay under Closing soon and Do eventually. Filled on every shown missable from its trigger and window; regions only where the notes place it (towns whose region no source gives are left empty). The exporter warns on a missing `start`, a `wild` item with no region, or `start` that disagrees with `tracking` or the window. No version bump (optional fields). No review needed.

- 2026-12-09 — Missables gain an optional `lost_on` (`fail` / `pass`), per the owner: for items that hang on winning or losing an attempt, such as the iguana bet, the app shows a Passed / Failed selector so the result is on record, and the losing result counts as missed. The exporter validates and exports it, and fails the check if it's used with `for_mission`. No version bump (optional field). No review needed.

- 2026-12-05 — Encounters (`ev-`) are exported, per the owner, as a new `events` list in the site data: name, clue, kind, missable, trigger, rewards (id, name, and whether the item has its own card), recurs, chapter, notes and the What and How sections. The app shows them on a new Events tab. Seen-it ticks are stored with item ticks, so saved progress and backup codes are unaffected. No field changes; `schema_version` stays 1. No review needed.

- 2026-12-05 — Changelog entries that end "No review needed." no longer move the model date, per the owner. Adding an optional field shouldn't put every record back in the review queue. The `closes_by` / `closes_alt` entry is marked so. No review needed.

- 2026-12-05 — Missables gain `closes_by` and `closes_alt` (vault only, optional). Per the owner: when sources disagree on a deadline, use the earliest claim as a placeholder, say so in `closes_note`, and record the other claim and its sources for re-checking. No version bump (optional fields). No review needed.
- 2026-12-04 — Missables gain `for_mission`: the `m-` a side-mission warning belongs to. Missable side missions showed in Up next as plain side missions, because nothing tied the `m-` to its `ms-`. The exporter now fails the check when a `missable: true` mission has no linked `ms-`, and the app flags the mission, sorts it up and shares the done state. All 14 existing pairs linked. Additive; `schema_version` stays 1 and saved progress is unaffected.

- 2026-12-04 — Event rule narrowed, per the owner: an event gets an `ev-` only when it gives something that can be lost. A single activity entry (one race, one pool opponent) gets an `ms-` only if a source says it can close or it has a unique reward. No fields change; the `ev-` notes made earlier stay.

- 2026-12-04 — Every record gains an optional, vault-only `reviewed` date, per the owner, so records left behind by a model change can be found and re-checked. `-CheckOnly` reports how many are due. Not exported; `schema_version` stays 1.

- 2026-12-04 — Inclusion rule widened, per the owner: the vault logs every mission, side mission, event (as `ev-`) and unique item, with the missable ones researched first. Non-missable items stay `missable: false` (vault only). No field change.

- 2026-12-04 — Added **Where does it go?** under Vault Layout: which record, `kind` and folder each sort of thing gets. Per the owner: a side mission that can close gets an `m-` and a warning `ms-` (the site doesn't read a mission's window), and every named side mission gets an `m-`, including those first recorded only as `ms-`. No field change.

- 2026-12-04 — Vault restructure, per the owner. Notes are filed by what they are (Chapters for story missions, then Side Missions, Events & Encounters, Weapons, Vehicles, Clothing, Collectibles, Money & Bonuses, Achievements, Misc), and the exporter finds records by `type` in every folder. `tracker` renamed `missable` and set on every item and side mission (the exporter still reads `tracker`). New vault-only types `gta-encounter` (`ev-`) and `gta-achievement` (`ach-`). Missions gain `trigger`, `trigger_hint`, `starts_from`; missables gain `from_event`. Trigger values `flyer` and `story` added. Nested `gta6/` tags. Every mission now gets a checkbox in the app. Ids unchanged, so saved progress is unaffected. All additive; `schema_version` stays 1.
- 2026-12-04 — Missables gain an optional `garage` field (`included` / `needs-slot` / `unknown`), per the owner: for a reward vehicle, whether it comes with its own garage space, so the app can say "free a garage spot first". The exporter validates and exports it; the app doesn't show it yet. Additive; `schema_version` stays 1.

- 2026-12-03 — `requires` must come from a stated unlock condition, never list order. Added Prerequisite Rules and the required `- Unlock:` line in every mission's `## Research`. No field change.

- 2026-12-02 — Added `tracker` (missables). `tracker: false` keeps a record in the vault only, and the exporter skips it. Additive, and older apps never see it.
- 2026-12-02 — Added `clue` (missables and decisions). The spoiler level now swaps the name for the clue instead of hiding the whole card. Additive.
- 2026-12-02 — v1 additions (all additive):
  - **Mission:** `requires`, plus the tracked-mission rule.
  - **Chapter:** `intro` and `transition`.
  - **Missable:** `hint`, `trigger`, `trigger_hint`, `response`, `time_limit`, and `completion`. New kind `economy`.
  - **Decision:** `trigger`, `trigger_hint`, `time_limit`, and `hint`.
  - **New rules:** the MUST DO / LOOK OUT / NOTE flags and the missed rules, which are worked out from the fields rather than entered.
- 2026-12-02 — v1: four entities (chapter, mission, missable, decision with choices), windows, tracking (`checklist` / `lookout`), impact scale, export format. Replaces the earlier draft, where items were nested in per-chapter files and missions were only a table in the chapter note.
