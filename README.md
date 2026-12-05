# GTA 6 Missables Guide

A single-page reference site to keep open while playing GTA 6, so that nothing missable gets missed. You check off missions as you finish them, and the site works out what's closing next, what could come up at any moment, which decisions are ahead, and what you've already missed.

It's a **checklist and heads-up tool, not a walkthrough**. Nothing says "do A, then B, then C".

---

## Purpose

Some content in GTA 6 can be lost for good if you push the story forward too early: side activities, character interactions, timed calls and invitations, weapons, vehicles, clothing, money that resets at chapter changes, and anything tied to a trophy. The game also has decisions that lock or unlock content.

Most guides are "finish this list before you leave the chapter". That misses two things:
- **Triggered events** (a call, a text, an invitation) can fire before you've read down to them, so you decline without knowing.
- **Side missions and items don't follow the chapter line.** They open and close at their own points, sometimes across chapters.

This guide is built around **where you are**, meaning the missions you've checked off. It answers:

> "Before I start the next mission, what do I have to do? And what should I be watching for right now?"

### Goals

- **No missables missed.** Every missable is tied to the mission that opens it and the mission that closes it.
- **Heads-up, not hindsight.** Triggered events show up **as soon as they can happen**, with what to do when they fire.
- **Every decision tracked**, including the ones that don't matter, with impact, whether it's timed, whether it can be undone, and what each option costs.
- **Spoiler-light by default.** Upcoming missions stay hidden until you unlock them. Details sit behind taps.
- **Trustworthy.** Every entry is sourced, and unverified ones are hidden by default.

### Not goals

- A full walkthrough or mission strategy guide.
- A complete collectibles map. Collectibles appear only if they can be missed.
- A 100% completion checklist. Content that doesn't expire shows as a NOTE, and it's hidden by default.

---

## How to use it while playing

1. **Open the site** on a phone, tablet, or second monitor: **https://zorodyashu.github.io/gta6-missables/** (or `index.html` locally). The four tabs sit in a bar at the bottom of the screen. Settings is the ⚙ at top right.
   - **Install it as an app** (optional). On Android or desktop Chrome/Edge, tap **Install** in the header (or Install app in the browser menu). On iPhone or iPad, tap Share in Safari, then **Add to Home Screen**. It then opens full screen from its own icon and works offline. Progress in the installed app is separate from the browser's on iPhone, so move it with a backup code.
2. **Missions tab:** check off each mission as you finish it. Missions are grouped by chapter (collapsed), and new ones appear as their prerequisites are checked. Only missions that matter get a checkbox. The rest are listed for orientation.
3. **To Do tab:** your main screen.
   - **▶ Story:** the story missions you can play now. Check them off right here. Tap "N decisions in this mission" to see its decisions and record what you pick.
   - **⚠️ Closing soon:** a card for each mission you could play now that would close something, showing what to do before starting it, what to grab during it, what to do before finishing it, and a save reminder when it has one-time pickups or is a point of no return.
   - **👀 Keep an eye out:** calls, texts and events that can happen at any moment now, each with "if this happens… do this", and any time limit.
   - **📋 Do eventually:** everything else that's open, missable side missions included, soonest deadline first.
   - **Anytime:** collapsed. Side missions that never close.
   - **✓ Checked off:** collapsed at the bottom. Tap to see the items you've already done.
   - A **MUST DO** banner when a chapter is about to end and something resets.
4. **Decisions tab:** every decision you've unlocked. Record what you picked, and the guide updates which items you can still get. **⚠️ Needs action** at the top lists decisions in missions you've checked off but haven't recorded a choice for (tagged NEEDS ACTION, and counted on the tab's badge). Once recorded, they move down into their chapter.
5. **Missed tab:** anything whose window closed, or that a choice locked, with the reason.

### Flags

| Flag | Meaning |
|------|---------|
| **MUST DO** | It expires. Do it before its window closes. |
| **LOOK OUT** | It may come up at any point. Watch for it and know how to respond. |
| **NOTE** | Doesn't expire. Convenient now. Hidden unless "Show NOTE items" is on. |
| ⏱ | An in-game time limit once it triggers |
| 🏆 / 100% | Missing it costs a trophy or 100% completion |

### Layered reveal

Each card shows the name, its flags, and a spoiler-safe hint. Everything else sits behind a row of small icons, and each icon opens one panel:

| Icon | Panel |
|------|-------|
| ⓘ | **Details:** what it is, how to get it, where, reward |
| 🕒 | **Timing:** which missions open and close it |
| 🔗 | **Sources** |
| 💡 | **Hint** (decisions) |
| ☑ | **The choice:** record what you picked (decisions) |
| ⑂ | **Outcomes & recommendation** (decisions) |
| ⚠ | **What changes at this point of no return** (missions) |

Above your spoiler level, a card shows a short **clue** instead of its name ("Arnold" rather than the full title), and its hint is hidden. The icons still work, so you can always record a choice. Tap **Reveal** to see the real name.

| Spoiler level | Effect |
|---------------|--------|
| **Minimal** (default) | Clues instead of names for entries marked Standard or Full. Locked missions and chapters stay hidden. |
| **Standard** | Real names for Standard entries |
| **Full** | Real names for everything, and shows missions you haven't unlocked. For a second playthrough. |

### Where progress is saved

In your browser's local storage, on that device. It survives reloading the page and restarting the browser. It **isn't** shared between devices or between browsers, and clearing the browser's site data (or using a private window) wipes it.

**Moving progress to another device:** open **Settings → Copy backup code** on the device that has your progress, and send the code to yourself (a note, a text, an email). On the other device, open **Settings → Restore from code**, paste it, and tap **Restore from code** again. That replaces the progress there with the backup: checked missions, checked items, and recorded choices. Display settings (spoiler level, filters) aren't included. Making a code now and then is also a good backup in case the browser's data gets cleared.

---

## Folder structure

```
gta6-missables/
├── README.md              # This file
├── index.html             # The site, a single page
├── manifest.webmanifest   # Makes it installable (name, icons, full-screen display)
├── sw.js                  # Service worker: network-first, keeps a copy so the installed app works offline
├── assets/
│   ├── css/style.css      # Mobile-first, dark theme
│   ├── js/app.js          # All logic: position, windows, flags, missed, rendering, localStorage, install button
│   └── img/               # App icons (icon.svg, PNGs at 180/192/512, maskable 512). No game screenshots.
├── tools/
│   ├── export-vault.ps1   # Vault → data/guide.json + guide.js, with validation
│   └── publish.ps1        # Export, commit data/, push, and mark the vault changelog
└── data/
    ├── guide.json         # Exported from the vault (schema v1)
    └── guide.js           # The same data as window.GUIDE_DATA, so it works from file://
```

**No build step.** The site is plain HTML, CSS, and JS. It runs by double-clicking `index.html`, and it can be hosted on GitHub Pages as-is. Browsers block `fetch()` of local JSON opened from disk, so the data also ships as `guide.js`.

---

## Source of truth: the Obsidian vault

All research and guide data lives in a private Obsidian vault project folder ("GTA 6 Missables"), not in this repo. Its layout:

| Vault | What's there |
|-------|--------------|
| `GTA 6 Missables.md` | Hub note: status, decisions, history |
| `GTA 6 Data Spec.md` | **The data model.** Every field, every rule (tracked missions, flags, missed), the export format, and how the schema may change. Read it before touching data or app logic. |
| `_Research/` | Raw findings and reference-site reviews (never published) |
| `Chapters/ChNN - <Name>/` | One folder per chapter: the chapter note, mission notes (`m-`), decision notes (`d-`), and a note for each missable that **opens** in that chapter (`ms-`) |

The flow is one-way, **vault → site**. `data/guide.*` is exported from the vault and never edited by hand. If something's wrong on the site, fix the vault note and export again.

### Exporting

```powershell
powershell -ExecutionPolicy Bypass -File tools\export-vault.ps1
```

This reads every chapter, mission, missable, and decision note in the vault project's `Chapters\` folder, and writes `data\guide.json` and `data\guide.js`.

| Option | Effect |
|--------|--------|
| `-CheckOnly` | Validate only. Nothing is written. |
| `-Force` | Write even if there are errors |
| `-VaultProject <path>` | The vault project folder to read |

If `-VaultProject` isn't given, the script uses the `GTA6_VAULT_PROJECT` environment variable, then the first line of `tools\vault-path.local`. That file is git-ignored, so the local path stays out of the repo.

- **Errors** (duplicate ids, references to missions or items that don't exist) stop the export.
- **Warnings** (missing fields, unknown values, a chapter that doesn't match its mission) are printed, and the export continues.
- **The note format it expects** is defined in the vault Data Spec, under "Note Format (Export Contract)".

### Publishing

GitHub Pages serves `main` from the repo root. To publish new data:

```powershell
powershell -ExecutionPolicy Bypass -File tools\publish.ps1 -Message "Verify Ch03 decisions"
```

It runs the export (and stops on errors), commits only `data/`, pushes, and then marks every `pending` row in the vault's **GTA 6 Changelog** note as `✅ <date> <commit>`. The live site updates a minute or two after the push.

Every data change gets a row in that changelog (added / removed / adjusted, with `pending`), so it's always clear what has been verified and what's live.

### In short

| Entity | What it is | Id |
|--------|------------|----|
| Chapter | The game's chapters. Each has an `intro` and a `transition` (what resets when it ends). | `chNN` |
| Mission | Every mission, with `requires` (prerequisites). Missions that open or close items, contain a decision, or are a point of no return get a checkbox. | `m-<slug>` |
| Missable | Anything that can be missed: kind, `tracking` (checklist or lookout), severity, an opens/closes window, hint, trigger and response, time limit, completion cost | `ms-<slug>` |
| Decision | Every choice: impact, timed, reversible, and choices that gain, lose, unlock, or lock | `d-<slug>` |

Apps must ignore fields they don't know and fall back to `other` for unknown enum values. That's what keeps content valid when the app changes.

---

## Content rules

1. **Verify before publishing.** `verified: false` entries are hidden by default.
2. **Cite sources.** Every entry links to where it came from. Prefer two sources.
3. **Write in your own words.** Don't copy text, maps, or screenshots from other guides or from the game.
4. **Name the deadline precisely.** Say whether the window closes when the mission **starts** or when it's **completed**.
5. **Hints are spoiler-safe.** `name`, `hint`, `trigger_hint`, and `moment` must make sense at Minimal.
6. **Keep ids stable.** Saved progress is keyed by id.

---

## Roadmap

| Phase | Deliverable |
|-------|-------------|
| **0. Structure** | README, folder skeleton ✅ |
| **1. Shell** | First site shell ✅ |
| **1b. Schema v1 app** | Missions as your position, tabs (To Do / Missions / Decisions / Missed), flags, layered reveal, choice tracking ✅ |
| **2. Export** | `tools/export-vault.ps1`: vault notes → `data/guide.json` + `guide.js`, with validation ✅ |
| **3. GitHub** | Repo created, pushed, and GitHub Pages enabled ✅ |
| **4. Research** | All 5 chapters researched into the vault: 123 missions, 74 missables, 73 decisions ✅ |
| **5. Content** | Verify the single-source entries (21 missables and 33 decisions are still `verified: false`) |
| **6. Polish** | Progress backup codes (between devices) ✅. Playtesting fixes |

Saved progress lives in the browser it was made in (`localStorage`, key `gta6-missables:v2`). Opening `index.html` from disk and opening the GitHub Pages URL count as different browsers. Use a backup code to move progress between them.

---

## Related

- The vault project folder holds status, decisions, research, and all guide data. This README covers how the site works.
