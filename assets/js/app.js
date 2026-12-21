/* GTA 6 Missables Guide: reads window.GUIDE_DATA (schema v1, see the vault note "GTA 6 Data Spec").
 * The player's position is the set of missions they've checked, not a chapter. Everything else is
 * worked out from that: what's open, what closes next, what to watch for, and what was missed.
 * No build step and no fetch(), so it works from file:// and from GitHub Pages.
 */
(() => {
  "use strict";

  const STORE_KEY = "gta6-missables:v2";
  const D = window.GUIDE_DATA || { chapters: [], missions: [], missables: [], decisions: [], events: [] };

  const SPOILER_RANK = { minimal: 0, standard: 1, full: 2 };
  const KIND_LABEL = {
    weapon: "Weapon", vehicle: "Vehicle", clothing: "Clothing", "side-mission": "Side mission",
    character: "Character", collectible: "Collectible", property: "Property", purchase: "Purchase",
    upgrade: "Upgrade", activity: "Activity", "random-event": "Random event", trophy: "Trophy",
    "world-state": "World state", economy: "Money", other: "Other"
  };
  const IMPACT_LABEL = { none: "No lasting effect", cosmetic: "Cosmetic", minor: "Minor", major: "Major", critical: "Critical" };
  const COMPLETION_LABEL = { trophy: "🏆 Trophy", "100-percent": "100%" };
  const PROTAGONIST_LABEL = { jason: "Jason", lucia: "Lucia", each: "As each" };
  // The map's six regions (Kelly County sits with Port Gellhorn, Lummox County with Mount Kalaga).
  const REGIONS = [["vice-city", "Vice City"], ["leonida-keys", "Leonida Keys"], ["grassrivers", "Grassrivers"],
    ["port-gellhorn", "Port Gellhorn"], ["ambrosia", "Ambrosia"], ["mount-kalaga", "Mount Kalaga"]];
  const REGION_LABEL = Object.fromEntries(REGIONS);
  // How an item begins (start). "mission" reuses the existing "During a mission" chip.
  const START_LABEL = { wild: "🌴 Found in the world", contact: "📱 Comes to you", you: "You start it" };
  const TABS = [["todo", "To Do"], ["missions", "Missions"], ["decisions", "Decisions"], ["events", "Events"], ["missed", "Missed"]];
  const EVENT_KIND_LABEL = { "random-event": "Random event", encounter: "Encounter", "lead-in": "Leads to a mission" };
  // Bottom-nav icons (24px line icons, currentColor).
  const svg = (body) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const TAB_ICONS = {
    todo: svg('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>'),
    missions: svg('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>'),
    decisions: svg('<path d="M12 21v-7"/><path d="M12 14 6 8M12 14l6-6"/><path d="M6 3v5h5M18 3v5h-5"/>'),
    events: svg('<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>'),
    missed: svg('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>'),
  };

  // ---------- Index the data ----------
  const live = (arr) => (arr || []).filter((x) => !x.retired);
  const chapters = live(D.chapters).sort((a, b) => a.order - b.order);
  const chapterById = new Map(chapters.map((c) => [c.id, c]));
  const chOrder = (id) => (chapterById.get(id) || { order: 999 }).order;
  const missions = live(D.missions).sort((a, b) => chOrder(a.chapter) - chOrder(b.chapter) || a.order - b.order);
  const missionById = new Map(missions.map((m) => [m.id, m]));
  const missables = live(D.missables);
  const itemById = new Map(missables.map((i) => [i.id, i]));
  // A side mission that can close for good has an ms- record that carries its warning, linked by for_mission.
  // The two share one done state: checking either off checks off both.
  const itemForMission = new Map(missables.filter((i) => i.for_mission).map((i) => [i.for_mission, i]));
  const decisions = live(D.decisions);
  const decisionById = new Map(decisions.map((d) => [d.id, d]));
  // One-time events (owner's call, 2026-12-05): experiences worth not missing, shown on their own tab.
  // "Seen it" is kept with the item ticks (itemsDone, keyed by ev- id), so backups and reset cover it.
  const events = live(D.events);
  const eventById = new Map(events.map((e) => [e.id, e]));
  const posOf = (m) => (m ? chOrder(m.chapter) * 10000 + (m.order || 0) : Infinity);

  // Choice effects, stored on choices; the reverse links are worked out here.
  const unlockedBy = new Map(); // missable id -> { d, c }
  const lockedBy = new Map(); // missable id -> [{ d, c }]
  decisions.forEach((d) => (d.choices || []).forEach((c) => {
    (c.unlocks || []).forEach((id) => unlockedBy.set(id, { d, c }));
    (c.locks || []).forEach((id) => { if (!lockedBy.has(id)) lockedBy.set(id, []); lockedBy.get(id).push({ d, c }); });
  }));

  // Every mission is tracked and gets a checkbox, so nothing goes unchecked (owner's call, 2026-12-04).
  // Before that, only missions where something opened or closed, with a decision, or a point of
  // no return got one. The helper stays so the untracked paths below still work if that comes back.
  const isTracked = () => true;

  // Effective prerequisites: untracked missions are skipped over (their own prerequisites stand in).
  const effReqCache = new Map();
  function effReq(m) {
    if (effReqCache.has(m.id)) return effReqCache.get(m.id);
    effReqCache.set(m.id, []); // guards against cycles in bad data
    const out = new Set();
    for (const rid of m.requires || []) {
      const r = missionById.get(rid);
      if (!r) continue;
      if (isTracked(r)) out.add(r.id); else effReq(r).forEach((x) => out.add(x));
    }
    const arr = [...out];
    effReqCache.set(m.id, arr);
    return arr;
  }
  function ancestors(id, acc = new Set()) {
    const m = missionById.get(id);
    (m && m.requires || []).forEach((r) => { if (!acc.has(r)) { acc.add(r); ancestors(r, acc); } });
    return acc;
  }

  // ---------- State ----------
  const defaults = {
    missionsDone: {}, itemsDone: {}, choices: {}, openChapters: {}, openSections: {},
    tab: "todo", spoiler: "minimal", showUnverified: false, kind: "all", showDone: false, region: "all"
  };
  let state = load();
  const revealed = new Set(); // ids revealed this session only
  const shownSummaries = new Set(); // mission summaries un-blurred this session only

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      const out = { ...defaults, ...s };
      ["missionsDone", "itemsDone", "choices", "openChapters", "openSections"].forEach((k) => { out[k] = { ...(s[k] || {}) }; });
      return mergeLinked(out);
    } catch (e) {
      return { ...defaults, missionsDone: {}, itemsDone: {}, choices: {}, openChapters: {}, openSections: {} };
    }
  }
  // A missable side mission and its ms- warning share one done state, kept on the mission. Ticks saved on the
  // warning (before the two were linked, or from an old backup) move to the mission, so the mission counts as
  // played and the warning can't stay "done" while the mission sits unchecked.
  function mergeLinked(st) {
    Object.keys(st.itemsDone).forEach((id) => {
      const i = itemById.get(id);
      if (i && i.for_mission) { st.missionsDone[i.for_mission] = true; delete st.itemsDone[id]; }
    });
    return st;
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ }
  }

  // ---------- DOM helper ----------
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }
  const chip = (text, cls) => h("span", { class: "chip " + (cls || "") }, text);
  // Vehicles, weapons and upgrades get their own colour on every card, so they stand out (owner's call, 2026-12-11).
  const KIND_TAG = { vehicle: "🚗 Vehicle", weapon: "🔫 Weapon", upgrade: "⬆ Upgrade" };
  const kindChip = (k) => KIND_TAG[k] ? chip(KIND_TAG[k], "chip-kind kind-" + k) : chip(KIND_LABEL[k] || k);
  const kindTags = (kinds) => [...new Set(kinds)].filter((k) => KIND_TAG[k]).map(kindChip);

  // Line icons (24x24, stroked in currentColor).
  const ICONS = {
    details: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    timing: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    sources: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    hint: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
    choice: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    outcomes: '<path d="M16 3h5v5M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.2-2.9L3 3M21 3l-6 6"/>',
    warning: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
  };
  function icon(name) {
    const s = h("span", { class: "icon", "aria-hidden": "true" });
    s.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
    return s;
  }

  // A row of icon buttons; each opens its own panel below (one at a time per card).
  // Open panels are remembered across re-renders by card key, so recording a choice doesn't close it.
  const openPanels = new Map(); // card key -> panel key
  function panels(cardKey, defs) {
    defs = defs.filter(Boolean);
    if (!defs.length) return null;
    const body = h("div", { class: "panel" });
    const buttons = defs.map((d) => h("button", {
      type: "button", class: "icon-btn", title: d.label, "aria-label": d.label,
      onclick: () => { openPanels.get(cardKey) === d.key ? openPanels.delete(cardKey) : openPanels.set(cardKey, d.key); sync(); }
    }, icon(d.icon)));
    function sync() {
      const cur = openPanels.get(cardKey);
      const def = defs.find((d) => d.key === cur);
      buttons.forEach((b, i) => { const on = defs[i].key === cur; b.classList.toggle("active", on); b.setAttribute("aria-expanded", on ? "true" : "false"); });
      body.hidden = !def;
      body.replaceChildren(...(def ? [h("div", { class: "panel-title" }, def.label), ...[def.content()].flat(Infinity).filter(Boolean)] : []));
    }
    sync();
    return [h("div", { class: "panel-bar" }, buttons), body];
  }

  // ---------- Position rules ----------
  let doneAnc = new Set(); // missions implied done because a later mission is checked (recomputed each render)
  const mDone = (id) => !!state.missionsDone[id];
  const itemDone = (i) => !!state.itemsDone[i.id] || !!(i.for_mission && (mDone(i.for_mission) || doneAnc.has(i.for_mission)));

  function chapterEnd(ch) {
    const ms = missions.filter((m) => m.chapter === ch.id);
    const pnrs = ms.filter((m) => m.point_of_no_return);
    return pnrs[pnrs.length - 1] || [...ms].reverse().find((m) => m.kind === "story") || ms[ms.length - 1];
  }
  function chapterReached(ch) {
    const idx = chapters.indexOf(ch);
    if (idx <= 0) return true;
    if (missions.some((m) => m.chapter === ch.id && mDone(m.id))) return true;
    const end = chapterEnd(chapters[idx - 1]);
    return end ? mDone(end.id) : false;
  }
  function missionAvailable(m) {
    if (mDone(m.id) || doneAnc.has(m.id)) return false;
    const ch = chapterById.get(m.chapter);
    if (ch && !chapterReached(ch)) return false;
    return effReq(m).every(mDone);
  }
  const missionVisible = (m) => mDone(m.id) || doneAnc.has(m.id) || missionAvailable(m) || state.spoiler === "full";
  const chapterVisible = (ch) => chapterReached(ch) || state.spoiler === "full";

  function missionLabel(id) {
    const m = missionById.get(id);
    if (!m) return id;
    return missionVisible(m) ? m.name : "a later mission";
  }
  function chapterLabel(id) {
    const ch = chapterById.get(id);
    if (!ch) return id;
    return chapterVisible(ch) ? ch.name : `Chapter ${ch.order}`;
  }
  // Swap any ids in free text for readable (and spoiler-safe) names.
  function describe(text) {
    return String(text || "").replace(/\b(?:ms|m|d)-[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z])?/g, (id) => {
      if (missionById.has(id)) return missionLabel(id);
      if (itemById.has(id)) return itemTitle(itemById.get(id));
      if (decisionById.has(id)) return decisionTitle(decisionById.get(id));
      return id;
    });
  }

  // ---------- Missable rules ----------
  function opened(item) {
    const p = item.opens || {};
    if (p.mission) {
      const m = missionById.get(p.mission);
      if (!m) return false;
      const done = mDone(m.id) || doneAnc.has(m.id);
      return p.when === "start" ? done || missionAvailable(m) : done;
    }
    if (p.chapter) { const ch = chapterById.get(p.chapter); return ch ? chapterReached(ch) : false; }
    return true;
  }
  function closed(item) {
    const p = item.closes || {};
    if (p.mission) return mDone(p.mission) || doneAnc.has(p.mission);
    if (p.chapter) {
      const idx = chapters.findIndex((c) => c.id === p.chapter);
      return idx >= 0 && chapters[idx + 1] ? chapterReached(chapters[idx + 1]) : false;
    }
    return false;
  }
  const expires = (item) => item.severity !== "soft" && !!(item.closes && (item.closes.mission || item.closes.chapter));
  const inMission = (item) => item.opens && item.closes && item.opens.mission && item.opens.mission === item.closes.mission;

  // What can take an open item away right now, from a mission you could play next:
  //   start / finish: that mission closes it;  chapter: finishing that mission ends the chapter it closes with;
  //   choice: a decision in that mission, not yet recorded, has an option that locks it.
  // In-mission pickups (open and close at the same mission) only count for choices; they're done during it.
  // [{ m, how, d, c }]
  function threats(item) {
    if (status(item).s !== "open") return [];
    if (item.grab) return []; // easy grabs never warn
    const out = [];
    const p = item.closes || {};
    if (!inMission(item)) {
      if (p.mission) {
        const m = missionById.get(p.mission);
        if (m && missionAvailable(m)) out.push({ m, how: p.when === "complete" ? "finish" : "start" });
      } else if (p.chapter) {
        const ch = chapterById.get(p.chapter);
        const end = ch && chapterEnd(ch);
        if (end && missionAvailable(end)) out.push({ m: end, how: "chapter" });
      }
    }
    (lockedBy.get(item.id) || []).forEach(({ d, c }) => {
      const m = d.mission && missionById.get(d.mission);
      if (m && missionAvailable(m) && !state.choices[d.id]) out.push({ m, how: "choice", d, c });
    });
    return out;
  }
  const isFirst = (t) => t.how !== "choice";
  function threatText(item, t) {
    const name = missionLabel(t.m.id);
    if (t.how === "choice") {
      return isRedacted(t.d) ? `Careful in ${name}: a choice there can lock this.`
        : `Careful in ${name}: picking "${t.c.label}" in "${decisionTitle(t.d)}" locks this.`;
    }
    const when = t.how === "start" ? `start ${name}` : `finish ${name}`;
    const tail = t.how === "chapter" ? ` (that ends ${chapterLabel(t.m.chapter)})` : "";
    return item.tracking === "lookout" ? `Only possible until you ${when}${tail}, which is open now.`
      : `Do this first: it closes when you ${when}${tail}, which is open now.`;
  }
  // Open items (shown with the current filters) that a given available mission puts at risk.
  function atRisk(m) {
    const first = [], locks = [];
    missables.forEach((i) => {
      if (!isShown(i) || i.tracking === "lookout") return;
      const th = threats(i).filter((t) => t.m.id === m.id);
      if (th.some(isFirst)) first.push(i); else if (th.length && !inMission(i)) locks.push(i); // in-mission ones count as "during"
    });
    return { first, locks };
  }
  // Open side missions that playing m would close or lock (owner's call, 2026-12-05). A missable side mission
  // reaches the app through its ms- warning (for_mission), so this reads those warnings' threats.
  function missionsClosedBy(m) {
    const out = [];
    missables.forEach((i) => {
      if (!i.for_mission || i.for_mission === m.id || !passesBaseFilters(i)) return;
      const th = threats(i).filter((t) => t.m.id === m.id);
      if (th.length) out.push({ i, t: th.find(isFirst) || th[0] });
    });
    return out;
  }
  // A tappable chip on a mission row, and the list it opens: which side missions you'd lose, and how.
  const openCloses = new Set();
  function closesFlag(m, key) {
    const list = missionsClosedBy(m);
    if (!list.length) return { chip: null, panel: null };
    const k = key + m.id;
    const open = openCloses.has(k);
    const hard = list.some(({ t }) => isFirst(t));
    const label = hard ? `⛔ Closes ${plural(list.length, "side mission")}` : `⚠ A choice can lock ${plural(list.length, "side mission")}`;
    const how = (t) => t.how === "start" ? "gone when you start this mission"
      : t.how === "finish" ? "gone when you finish this mission"
      : t.how === "chapter" ? `gone when this mission ends ${chapterLabel(t.m.chapter)}`
      : isRedacted(t.d) ? "a choice in this mission can lock it" : `picking "${t.c.label}" in "${decisionTitle(t.d)}" locks it`;
    return {
      chip: h("button", { type: "button", class: "chip chip-btn " + (hard ? "flag flag-must" : "chip-hard"), "aria-expanded": open ? "true" : "false",
        title: "Show which missions", onclick: () => { open ? openCloses.delete(k) : openCloses.add(k); render(); } }, label, open ? " ▴" : " ▾"),
      panel: open ? h("div", { class: "closes-list" },
        h("p", {}, hard ? "Play these first, or you lose them:" : "Watch your choice here, or you lose:"),
        h("ul", {}, list.map(({ i, t }) => h("li", {}, h("strong", {}, itemTitle(i)), ": ", how(t))))) : null
    };
  }

  // { s: open | upcoming | done | missed | waiting, reason }
  function status(item) {
    if (itemDone(item)) return { s: "done" };
    // An easy grab (grab: true) is never missable: once its window passes it just drops off, never "missed".
    if (item.grab && closed(item)) return { s: "passed" };
    if (item.lost_on && state.choices[item.id] === item.lost_on) {
      return { s: "missed", reason: item.lost_on === "fail" ? "You recorded that you failed it." : "You recorded that you passed it, which loses this." };
    }
    const lock = (lockedBy.get(item.id) || []).find(({ d, c }) => state.choices[d.id] === c.id);
    if (lock) return { s: "missed", reason: `Your choice in "${decisionTitle(lock.d)}" (${lock.c.label}) locked it.` };
    const gate = unlockedBy.get(item.id);
    if (gate && state.choices[gate.d.id] && state.choices[gate.d.id] !== gate.c.id) {
      return { s: "missed", reason: `Only unlocked by picking "${gate.c.label}" in "${decisionTitle(gate.d)}".` };
    }
    if (closed(item)) {
      const p = item.closes;
      const reason = p.mission
        ? `Closed when you ${p.when === "complete" ? "finished" : "started"} ${missionLabel(p.mission)}.`
        : `Closed at the end of ${chapterLabel(p.chapter)}.`;
      return { s: "missed", reason };
    }
    if (gate && !state.choices[gate.d.id]) return { s: "waiting" };
    return opened(item) ? { s: "open" } : { s: "upcoming" };
  }

  const isRedacted = (x) => (SPOILER_RANK[x.spoiler] || 0) > SPOILER_RANK[state.spoiler] && !revealed.has(x.id);
  // One-line reminder of what a mission was, under its name. Left out above your spoiler level until you've
  // played it. On missions you haven't checked off it's blurred, like a spoiler tag, until you click or tap it.
  function missionSummary(m) {
    if (!m.summary) return null;
    const played = mDone(m.id) || doneAnc.has(m.id);
    if (!played && isRedacted(m)) return null;
    const text = describe(m.summary);
    if (played) return h("p", { class: "mission-summary" }, text);
    return spoilerTag(m.id, "mission-summary", "👁 Show summary", `Show what happens in ${m.name}`, "Hide summary", text);
  }
  // A spoiler tag: the content is blurred to one line until clicked or tapped, and stays shown for this
  // session only. Used for mission summaries and, per the owner (2026-12-20), the hint line on every
  // item, event and decision card you haven't ticked off. `key` is the record's id, so the same record
  // shown in two places opens in both.
  function spoilerTag(key, cls, cover, showLabel, hideLabel, ...content) {
    const shown = shownSummaries.has(key);
    const label = (on) => on ? hideLabel : showLabel;
    return h("button", { type: "button", class: cls + " summary-toggle" + (shown ? "" : " is-hidden"), "data-cover": cover,
      "aria-expanded": shown ? "true" : "false", "aria-label": shown ? null : label(false), title: label(shown),
      onclick: (e) => {
        const b = e.currentTarget, on = b.classList.toggle("is-hidden") === false;
        on ? shownSummaries.add(key) : shownSummaries.delete(key);
        b.setAttribute("aria-expanded", on ? "true" : "false");
        b.title = label(on);
        on ? b.removeAttribute("aria-label") : b.setAttribute("aria-label", label(false));
      } },
      h("span", { class: "summary-text" }, content));
  }
  // The hint line on a card: plain once the card is ticked off, a spoiler tag until then.
  const cardLead = (key, done, ...content) => done ? h("p", { class: "lead" }, content)
    : spoilerTag(key, "lead lead-toggle", "👁 Show hint", "Show the hint", "Hide the hint", content);
  function passesBaseFilters(item) {
    if (item.verified === false && !state.showUnverified) return false;
    return true;
  }
  function isShown(item) {
    if (!passesBaseFilters(item)) return false;
    if (state.kind !== "all" && item.kind !== state.kind) return false;
    return true;
  }
  function closingPos(item) {
    const p = item.closes || {};
    if (p.mission && missionById.has(p.mission)) return posOf(missionById.get(p.mission)) + (p.when === "complete" ? 0.5 : 0);
    if (p.chapter) return chOrder(p.chapter) * 10000 + 9999;
    return Infinity;
  }
  const byClosing = (a, b) => closingPos(a) - closingPos(b);

  // Missable side missions: the warning comes from the linked ms- record.
  const missionItem = (m) => itemForMission.get(m.id);
  const missionMissed = (m) => { const i = missionItem(m); return !!i && status(i).s === "missed"; };
  function missableChip(m) {
    const i = missionItem(m);
    if (!i || !passesBaseFilters(i) || !expires(i) || status(i).s !== "open") return null;
    const p = i.closes;
    const cm = p.mission && missionById.get(p.mission);
    const when = cm && missionVisible(cm) ? `gone when you ${p.when === "complete" ? "finish" : "start"} ${cm.name}`
      : cm ? `gone partway through ${chapterLabel(cm.chapter)}` : `gone after ${chapterLabel(p.chapter)}`;
    return chip(`⚠ Missable · ${when}`, "flag flag-must");
  }

  // Tags on a mission card: missables you get from it (picked up during it, or opened by it), their
  // standout kinds, and its decisions. Side-mission warning cards aren't counted; missableChip covers those.
  function decisionsTag(m) {
    const n = m ? decisions.filter((d) => d.mission === m.id && decisionState(d) !== "hidden").length : 0;
    return n ? chip(n === 1 ? "🔀 Decision" : `🔀 ${n} decisions`, "chip-decisions") : null;
  }
  function missionTags(m) {
    const list = missables.filter((i) => !i.for_mission && i.opens && i.opens.mission === m.id && passesBaseFilters(i) && !itemDone(i));
    const grabs = list.filter((i) => i.grab); // easy grabs get their own tag, not "Missable"
    const must = list.filter((i) => !i.grab);
    const names = must.map(itemTitle);
    return [
      must.length ? h("span", { class: "chip chip-missable", title: names.join(", ") },
        must.length <= 2 ? "⚠ Missable: " + names.join(", ") : `⚠ ${must.length} missables`) : null,
      grabs.length ? chip(grabs.length === 1 ? "🃏 Card to grab" : `🃏 ${grabs.length} cards to grab`, "chip-grab") : null,
      ...kindTags(must.map((i) => i.kind)),
      decisionsTag(m)
    ];
  }

  // ---------- Decision rules ----------
  function decisionState(d) {
    if (d.verified === false && !state.showUnverified) return "hidden";
    if (state.choices[d.id]) return "made";
    if (d.mission) {
      const m = missionById.get(d.mission);
      if (!m) return "hidden";
      if (mDone(m.id) || doneAnc.has(m.id)) return "unrecorded";
      return missionAvailable(m) ? "ahead" : (missionVisible(m) ? "later" : "hidden");
    }
    const ch = chapterById.get(d.chapter);
    return ch && chapterReached(ch) ? "ahead" : "hidden";
  }

  // ---------- Actions ----------
  // Every progress change saves, redraws, and offers Undo in a toast (a stray tap is one tap to fix).
  const snapshot = () => ({ missionsDone: { ...state.missionsDone }, itemsDone: { ...state.itemsDone }, choices: { ...state.choices } });
  function commit(before, message) {
    save(); render();
    toast(message, () => { state = { ...state, ...before }; save(); render(); toast("Undone."); });
  }
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  // Ticking a mission ticks everything it needs first. Unticking one also unticks the ticked missions
  // that need it, since they're what keep it counted as played; otherwise its box would stay ticked.
  function setMission(id, done) {
    const m = missionById.get(id);
    const name = m ? m.name : id;
    const before = snapshot();
    if (done) {
      const added = [id, ...ancestors(id)].filter((x) => { const am = missionById.get(x); return am && isTracked(am) && !state.missionsDone[x]; });
      added.forEach((x) => { state.missionsDone[x] = true; });
      return commit(before, added.length > 1 ? `Ticked ${name} and ${plural(added.length - 1, "earlier mission")}.` : `Ticked ${name}.`);
    }
    const removed = [];
    const drop = (x) => { if (state.missionsDone[x]) { delete state.missionsDone[x]; removed.push(x); } };
    drop(id);
    Object.keys(state.missionsDone).forEach((x) => { if (ancestors(x).has(id)) drop(x); });
    computeImplied();
    if (doneAnc.has(id)) {
      // Still counted as played: a later chapter has been reached by another route. Change nothing.
      state = { ...state, ...before };
      render();
      return toast(`${name} counts as played because you've reached a later chapter. Untick that chapter's missions first.`);
    }
    if (removed.length > 1) {
      // Warn before unticking more than the one mission tapped (owner's call, 2026-12-05).
      const later = removed.slice(1).map((x) => missionById.get(x)).filter(Boolean).sort((a, b) => posOf(a) - posOf(b));
      const LIST_CAP = 8;
      const lines = later.slice(0, LIST_CAP).map((x) => "• " + x.name);
      if (later.length > LIST_CAP) lines.push(`• and ${later.length - LIST_CAP} more`);
      const ok = confirm(`Untick ${name}?\n\n${name} leads into ${later.length === 1 ? "this mission, so it will" : `these ${later.length} missions, so they will`} be unticked too:\n${lines.join("\n")}\n\nTicked items and recorded choices stay as they are.`);
      if (!ok) { state = { ...state, ...before }; render(); return; }
    }
    commit(before, removed.length > 1 ? `Unticked ${name} and ${plural(removed.length - 1, "later mission")} that need it.` : `Unticked ${name}.`);
  }
  function setItem(id, done) {
    const linked = itemById.get(id);
    if (linked && linked.for_mission) { delete state.itemsDone[id]; return setMission(linked.for_mission, done); }
    const before = snapshot();
    if (done) state.itemsDone[id] = true; else delete state.itemsDone[id];
    if (linked && linked.lost_on && state.choices[id]) delete state.choices[id]; // a tick or untick overrides a recorded result
    const ev = eventById.get(id);
    const title = linked ? itemTitle(linked) : ev ? eventTitle(ev) : id;
    commit(before, done ? `Ticked ${title}.` : `Unticked ${title}.`);
  }
  // Pass/fail items (lost_on) record the result in state.choices under the item's own id ("pass" | "fail"),
  // so saving, Undo, backups and reset carry it like a decision. The result that doesn't lose it counts as done.
  function setOutcome(id, outcome) {
    const item = itemById.get(id);
    if (!item) return;
    const before = snapshot();
    if (outcome) state.choices[id] = outcome; else delete state.choices[id];
    if (outcome && outcome !== item.lost_on) state.itemsDone[id] = true; else delete state.itemsDone[id];
    commit(before, outcome ? `Recorded: ${OUTCOME_LABEL[outcome].toLowerCase()} ${itemTitle(item)}.` : `Cleared the result for ${itemTitle(item)}.`);
  }
  const OUTCOME_LABEL = { pass: "Passed", fail: "Failed" };
  function outcomePicker(item, suffix) {
    const picked = state.choices[item.id];
    const name = "oc-" + item.id + (suffix || "");
    return h("fieldset", { class: "choices outcome-pick" },
      h("legend", {}, "How did it go?"),
      ["pass", "fail"].map((o) => h("label", { class: "choice" + (o === item.lost_on ? " is-losing" : "") },
        h("input", { type: "radio", name, value: o, checked: picked === o, onchange: () => setOutcome(item.id, o) }),
        h("span", {}, OUTCOME_LABEL[o]))),
      picked ? h("button", { type: "button", class: "link-btn", onclick: () => setOutcome(item.id, null) }, "Clear") : null);
  }
  function setChoice(decisionId, choiceId) {
    const before = snapshot();
    if (choiceId) state.choices[decisionId] = choiceId; else delete state.choices[decisionId];
    const d = decisionById.get(decisionId);
    const c = d && (d.choices || []).find((x) => x.id === choiceId);
    commit(before, choiceId ? `Recorded "${c ? c.label : choiceId}".` : `Cleared your choice${d ? ` in "${decisionTitle(d)}"` : ""}.`);
  }

  // ---------- Toast (with Undo) ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = 0;
  function toast(message, undo) {
    clearTimeout(toastTimer);
    toastEl.replaceChildren(...[h("span", { class: "toast-text" }, message),
      undo ? h("button", { type: "button", class: "toast-undo", onclick: () => { hideToast(); undo(); } }, "Undo") : null].filter(Boolean));
    toastEl.hidden = false;
    toastTimer = setTimeout(hideToast, undo ? 6000 : 3500);
  }
  function hideToast() { clearTimeout(toastTimer); toastEl.hidden = true; toastEl.replaceChildren(); }

  // ---------- Regions ----------
  // Picking the region you're in hides found-in-the-world items and events placed elsewhere.
  // Anything with no region shows everywhere, since no source places it.
  const regionsOf = (x) => x.region || [];
  const inRegion = (x) => state.region === "all" || !regionsOf(x).length || regionsOf(x).includes(state.region);
  const regionChip = (x) => regionsOf(x).length ? chip("📍 " + regionsOf(x).map((r) => REGION_LABEL[r] || r).join(" · "), "chip-region") : null;
  function regionPicker() {
    return h("div", { class: "region-pick", role: "group", "aria-label": "Where are you?" },
      h("span", { class: "muted" }, "Where are you?"),
      [["all", "Anywhere"], ...REGIONS].map(([id, label]) => h("button", { type: "button",
        class: "region-btn" + (state.region === id ? " is-on" : ""), "aria-pressed": state.region === id ? "true" : "false",
        onclick: () => { state.region = id; save(); render(); } }, label)));
  }
  function elsewhereNote(n) {
    if (!n) return null;
    return h("p", { class: "muted section-note" }, `${n} more in other regions. `,
      h("button", { type: "button", class: "link-btn", onclick: () => { state.region = "all"; save(); render(); } }, "Show all"));
  }

  // ---------- Cards ----------
  function itemCard(item, opts = {}) {
    const done = itemDone(item);
    const red = isRedacted(item);
    const st = opts.status || status(item);
    const checkId = "it-" + item.id + (opts.suffix || "");
    const th = done ? [] : threats(item);
    const doFirst = item.tracking !== "lookout" && th.some(isFirst);

    const flags = [
      doFirst ? chip("⚠ DO FIRST", "flag flag-first") : null,
      item.tracking === "lookout" ? chip("LOOK OUT", "flag flag-lookout") : null,
      expires(item) ? chip("MUST DO", "flag flag-must") : null,
      item.grab ? chip("🃏 EASY GRAB · not missable", "flag flag-grab") : null,
      !expires(item) && item.tracking !== "lookout" && !item.grab ? chip("NOTE", "flag flag-note") : null,
      item.time_limit && !red ? chip("⏱ " + item.time_limit, "chip-time") : null,
      COMPLETION_LABEL[item.completion] ? chip(COMPLETION_LABEL[item.completion], "chip-completion") : null,
      item.severity === "hard" ? chip("Hard to get later", "chip-hard") : null,
      inMission(item) ? chip("During a mission", "") : START_LABEL[item.start] ? chip(START_LABEL[item.start], "chip-start") : null,
      regionChip(item),
      kindChip(item.kind),
      item.for_mission ? decisionsTag(missionById.get(item.for_mission)) : null,
      PROTAGONIST_LABEL[item.protagonist] ? chip(PROTAGONIST_LABEL[item.protagonist]) : null,
      item.verified === false ? chip("Unverified", "chip-unverified") : null
    ];

    let lead = null;
    if (red) lead = h("p", { class: "lead muted" }, "Name and hint hidden at your spoiler level.");
    else if (item.tracking === "lookout" && (item.trigger_hint || item.response)) {
      lead = cardLead(item.id, done, item.trigger_hint ? h("span", { class: "trigger" }, describe(item.trigger_hint) + " ") : null,
        item.response ? h("strong", {}, describe(item.response)) : null);
    } else if (item.hint) lead = cardLead(item.id, done, describe(item.hint));

    const requires = (item.requires || []).map((id) => itemById.get(id)).filter(Boolean);
    const sev = ["permanent", "hard"].includes(item.severity) ? "sev-" + item.severity : "sev-soft";

    return h("li", { class: `card item ${sev}${done ? " done" : ""}${red ? " redacted" : ""}` },
      // Only the checkbox itself checks an item off, not the strip around it (owner's call, 2026-12-04).
      h("div", { class: "check" },
        h("input", { type: "checkbox", id: checkId, checked: done, "aria-label": "Mark done: " + itemTitle(item),
          onchange: (e) => setItem(item.id, e.target.checked) })),
      h("div", { class: "card-body" },
        h("div", { class: "card-title" }, h("span", { class: "name" }, itemTitle(item)),
          red ? revealBtn(item.id) : null),
        h("div", { class: "chips" }, flags),
        opts.reason || (st.s === "missed" && st.reason) ? h("p", { class: "reason" }, opts.reason || st.reason) : null,
        th.map((t) => h("p", { class: "do-first" + (isFirst(t) ? "" : " is-choice") }, "⚠ " + threatText(item, t))),
        lead,
        item.lost_on ? outcomePicker(item, opts.suffix) : null,
        panels(item.id + (opts.suffix || ""), [
          { key: "details", icon: "details", label: "Details", content: () => [
            item.what ? h("p", {}, describe(item.what)) : null,
            item.how ? h("p", {}, h("strong", {}, "How: "), describe(item.how)) : null,
            h("dl", {},
              item.location ? [h("dt", {}, "Where"), h("dd", {}, describe(item.location))] : null,
              requires.length ? [h("dt", {}, "Needs first"), h("dd", {}, requires.map(itemTitle).join(", "))] : null,
              item.reward ? [h("dt", {}, "Reward"), h("dd", {}, describe(item.reward))] : null,
              item.notes ? [h("dt", {}, "Notes"), h("dd", {}, describe(item.notes))] : null)] },
          { key: "timing", icon: "timing", label: "Timing", content: () => h("dl", {},
            h("dt", {}, "Opens"), h("dd", {}, pointText(item.opens, "open")),
            h("dt", {}, "Closes"), h("dd", {}, pointText(item.closes, "close")),
            unlockedBy.has(item.id) ? [h("dt", {}, "Needs"), h("dd", {}, `Choice "${unlockedBy.get(item.id).c.label}" in "${decisionTitle(unlockedBy.get(item.id).d)}"`)] : null) },
          sourcesPanel(item.sources)
        ])
      )
    );
  }

  // Spoiler level hides names and hints, never the detail panels (those are already behind a tap).
  // A hidden name is replaced by its clue, a short spoiler-safe label, so you can still tell entries apart.
  function itemTitle(item) {
    // A missable side mission's warning goes by the mission's name once the mission itself is on show.
    const m = item.for_mission && missionById.get(item.for_mission);
    if (m && !isRedacted(item) && missionVisible(m)) return m.name;
    if (!isRedacted(item)) return item.name;
    return item.clue || `A hidden ${(KIND_LABEL[item.kind] || "item").toLowerCase()}`;
  }
  function decisionTitle(d) {
    if (!isRedacted(d)) return d.name;
    if (d.clue) return d.clue;
    return d.mission ? `A choice in ${missionLabel(d.mission)}` : "A free-roam choice";
  }
  const revealBtn = (id) => h("button", { type: "button", class: "reveal-btn", title: "Show the real name", "aria-label": "Show the real name",
    onclick: () => { revealed.add(id); render(); } }, icon("eye"), "Reveal");

  function pointText(p, kind) {
    p = p || {};
    const note = p.note ? ` (${describe(p.note)})` : "";
    if (p.mission) {
      const verb = p.when === "complete" ? (kind === "open" ? "After you finish" : "When you finish") : "When you start";
      return `${verb} ${missionLabel(p.mission)}${note}`;
    }
    if (p.chapter) return (kind === "open" ? `During ${chapterLabel(p.chapter)}` : `By the end of ${chapterLabel(p.chapter)}`) + note;
    return (kind === "open" ? "From the start" : "Never closes") + note;
  }

  function sourcesPanel(sources) {
    if (!sources || !sources.length) return null;
    return { key: "sources", icon: "sources", label: `Sources (${sources.length})`, content: () => h("ol", { class: "sources" }, sources.map((s) =>
      /^https?:\/\//.test(s) ? h("li", {}, h("a", { href: s, target: "_blank", rel: "noopener noreferrer" }, s)) : h("li", {}, s))) };
  }

  function decisionCard(d, opts = {}) {
    const red = isRedacted(d);
    const picked = state.choices[d.id];
    const pickedChoice = (d.choices || []).find((c) => c.id === picked);
    const name = "dc-" + d.id + (opts.suffix || "");
    const needsAction = decisionState(d) === "unrecorded";

    return h("li", { class: `card decision imp-${d.impact}${picked ? " done" : ""}${red ? " redacted" : ""}${needsAction ? " needs-action" : ""}` },
      h("div", { class: "card-body" },
        h("div", { class: "card-title" }, h("span", { class: "name" }, decisionTitle(d)), red ? revealBtn(d.id) : null),
        h("div", { class: "chips" },
          needsAction ? chip("NEEDS ACTION", "flag flag-action") : null,
          chip(IMPACT_LABEL[d.impact] || d.impact, "chip-impact imp-" + d.impact),
          d.timed ? chip("⏱ TIMED", "flag flag-must") : null,
          d.reversible === "no" ? chip("Can't undo", "chip-hard") : null,
          d.time_limit && !red ? chip("⏱ " + d.time_limit, "chip-time") : null,
          d.mission && opts.showMission ? chip(missionLabel(d.mission)) : null,
          !d.mission ? chip("Free roam") : null,
          PROTAGONIST_LABEL[d.protagonist] ? chip(PROTAGONIST_LABEL[d.protagonist]) : null,
          d.verified === false ? chip("Unverified", "chip-unverified") : null),
        cardLead(d.id, !!picked, h("span", { class: "muted" }, "When: "), describe(d.moment),
          d.trigger_hint && !red ? [h("br"), h("span", { class: "trigger" }, describe(d.trigger_hint))] : null),
        opts.prompt ? h("p", { class: "reason" }, opts.prompt) : null,
        picked ? h("p", { class: "picked" }, "You picked: ", h("strong", {}, pickedChoice ? pickedChoice.label : picked),
          " ", h("button", { type: "button", class: "link-btn", onclick: () => setChoice(d.id, null) }, "Clear")) : null,
        panels(d.id + (opts.suffix || ""), [
          d.hint ? { key: "hint", icon: "hint", label: "Hint", content: () => h("p", {}, describe(d.hint)) } : null,
          { key: "choice", icon: "choice", label: "The choice: record what you picked", content: () => [
            d.situation ? h("p", {}, describe(d.situation)) : null,
            h("fieldset", { class: "choices" },
              h("legend", { class: "sr-only" }, "Record what you picked"),
              (d.choices || []).map((c) => h("label", { class: "choice" },
                h("input", { type: "radio", name, value: c.id, checked: picked === c.id, onchange: () => setChoice(d.id, c.id) }),
                h("span", {}, c.label))))] },
          { key: "outcomes", icon: "outcomes", label: "Outcomes" + (d.recommended || d.recommendation ? " & recommendation" : ""), content: () => [
            (d.choices || []).map((c) => h("div", { class: "outcome" + (c.id === d.recommended ? " recommended" : "") },
              h("strong", {}, c.label, c.id === d.recommended ? " ★ recommended" : ""),
              c.outcome ? h("p", {}, describe(c.outcome)) : null,
              c.gains ? h("p", { class: "gain" }, "+ " + describe(c.gains)) : null,
              c.loses ? h("p", { class: "loss" }, "− " + describe(c.loses)) : null,
              (c.locks || []).length ? h("p", { class: "loss" }, "Locks: " + c.locks.map(describe).join(", ")) : null,
              (c.unlocks || []).length ? h("p", { class: "gain" }, "Unlocks: " + c.unlocks.map(describe).join(", ")) : null)),
            d.recommendation ? h("p", { class: "muted" }, describe(d.recommendation)) : null,
            d.consequence_at ? h("p", { class: "muted" }, `The effect shows up at ${missionLabel(d.consequence_at)}.`) : null] },
          sourcesPanel(d.sources)
        ])
      )
    );
  }

  function eventTitle(e) {
    if (!isRedacted(e)) return e.name;
    return e.clue || `A hidden ${(EVENT_KIND_LABEL[e.kind] || "event").toLowerCase()}`;
  }
  const eventVisible = (e) => { const ch = e.chapter && chapterById.get(e.chapter); return !ch || chapterVisible(ch); };
  function rewardText(r) {
    const i = r.tracked && itemById.get(r.id);
    if (!i) return r.name;
    return itemTitle(i) + (itemDone(i) ? " ✓" : "");
  }

  function eventCard(e, opts = {}) {
    const seen = !!state.itemsDone[e.id];
    const red = isRedacted(e);
    const rewards = e.rewards || [];
    const when = [e.chapter ? `From ${chapterLabel(e.chapter)}` : null, e.opens_note ? describe(e.opens_note) : null].filter(Boolean).join(". ");
    return h("li", { class: `card item event ${e.missable ? "sev-hard" : "sev-soft"}${seen ? " done" : ""}${red ? " redacted" : ""}` },
      h("div", { class: "check" },
        h("input", { type: "checkbox", id: "ev-" + e.id + (opts.suffix || ""), checked: seen, "aria-label": "Seen it: " + eventTitle(e),
          onchange: (ev) => setItem(e.id, ev.target.checked) })),
      h("div", { class: "card-body" },
        h("div", { class: "card-title" }, h("span", { class: "name" }, eventTitle(e)), red ? revealBtn(e.id) : null),
        h("div", { class: "chips" },
          e.missable ? chip("⚠ Missable", "chip-missable") : null,
          ...kindTags(rewards.map((r) => r.kind || (itemById.get(r.id) || {}).kind)),
          decisionsTag(e.leads_to && missionById.get(e.leads_to)),
          chip(EVENT_KIND_LABEL[e.kind] || e.kind),
          regionChip(e),
          e.recurs === "no" ? chip("One time only", "chip-hard") : e.recurs === "yes" ? chip("Comes back") : null,
          rewards.length ? chip(rewards.length === 1 ? "1 reward" : `${rewards.length} rewards`, "chip-completion") : null,
          PROTAGONIST_LABEL[e.protagonist] ? chip(PROTAGONIST_LABEL[e.protagonist]) : null,
          e.verified === false ? chip("Unverified", "chip-unverified") : null),
        red ? h("p", { class: "lead muted" }, "Name and hint hidden at your spoiler level.")
          : e.trigger_hint || rewards.length ? cardLead(e.id, seen,
            e.trigger_hint ? h("span", { class: "trigger" }, describe(e.trigger_hint)) : null,
            rewards.length ? h("span", { class: "rewards" }, e.trigger_hint ? h("br") : null, h("span", { class: "muted" }, "Gives: "), rewards.map(rewardText).join(", ")) : null)
          : null,
        panels(e.id + (opts.suffix || ""), [
          { key: "details", icon: "details", label: "Details", content: () => [
            e.what ? h("p", {}, describe(e.what)) : null,
            e.how ? h("p", {}, h("strong", {}, "How: "), describe(e.how)) : null,
            h("dl", {},
              e.location ? [h("dt", {}, "Where"), h("dd", {}, describe(e.location))] : null,
              when ? [h("dt", {}, "When"), h("dd", {}, when)] : null,
              e.time_note ? [h("dt", {}, "Time"), h("dd", {}, describe(e.time_note))] : null,
              e.fail_note ? [h("dt", {}, "How it's lost"), h("dd", {}, describe(e.fail_note))] : null,
              e.leads_to ? [h("dt", {}, "Leads to"), h("dd", {}, missionLabel(e.leads_to))] : null,
              rewards.length ? [h("dt", {}, "Gives"), h("dd", {}, rewards.map(rewardText).join(", "))] : null,
              e.notes ? [h("dt", {}, "Notes"), h("dd", {}, describe(e.notes))] : null)] },
          sourcesPanel(e.sources)
        ])
      )
    );
  }

  // ---------- Views ----------
  // Every section folds up. Open/closed is remembered per key; `open` is the default until you touch it.
  function section({ key, title, sub, cls, open = true }, ...content) {
    const saved = state.openSections[key];
    return h("details", { class: "section " + (cls || ""), open: saved != null ? saved : open,
      ontoggle: (e) => { state.openSections[key] = e.target.open; save(); } },
      h("summary", {}, h("h2", {}, title, sub ? h("span", { class: "section-sub" }, sub) : null)), ...content);
  }

  // To Do is sorted by urgency (owner's call, 2026-12-04):
  //   Story: the next story missions, whose checkboxes move your position on.
  //   Closing soon: whatever a mission you could play now would close or lock.
  //   Keep an eye out: things that come to you, only to react to (owner's call, 2026-12-09):
  //     Out in the world: encounters you stumble on while free-roaming (start: wild), filtered by the region you're in,
  //       your region's first, then soonest deadline, then earliest chapter.
  //     Calls, texts and invites: they reach you wherever you are (start: contact).
  //   Do eventually: things you start yourself, open now, gone at a later deadline (soonest first), or kept for the record.
  //   Anytime: side missions that never close.
  // A missable side mission appears once, as its ms- card, which shares the mission's checkbox.
  function renderTodo() {
    const openItems = missables.filter((i) => status(i).s === "open" && isShown(i));
    // Items without a start fall back to the old rule: a lookout that isn't a side mission's warning.
    const isLookout = (i) => i.start ? i.start === "wild" || i.start === "contact" : i.tracking === "lookout" && !i.for_mission;
    const lookouts = openItems.filter(isLookout);
    const contacts = lookouts.filter((i) => i.start === "contact").sort(byClosing);
    const wildAll = lookouts.filter((i) => i.start !== "contact");
    const here = (i) => state.region !== "all" && regionsOf(i).includes(state.region) ? 0 : 1;
    const wild = wildAll.filter(inRegion).sort((a, b) => (here(a) - here(b)) || byClosing(a, b)
      || (chOrder(a.opens && a.opens.chapter) - chOrder(b.opens && b.opens.chapter)));
    const wildElsewhere = wildAll.length - wild.length;
    const freeDecisions = decisions.filter((d) => !d.mission && decisionState(d) === "ahead");
    const unrecorded = decisions.filter((d) => decisionState(d) === "unrecorded");

    const avail = missions.filter((m) => isTracked(m) && missionAvailable(m) && !missionMissed(m))
      .sort((a, b) => posOf(a) - posOf(b));
    const story = avail.filter((m) => m.kind === "story");
    // Side missions whose ms- card stands in for them (open, with a real deadline) are left out here.
    const cardFor = (m) => { const i = missionItem(m); return i && status(i).s === "open" && expires(i) ? i : null; };
    const anytime = avail.filter((m) => m.kind !== "story" && !cardFor(m));

    const used = new Set();
    const groups = avail.map((m) => {
      const here = (i) => threats(i).filter((t) => t.m.id === m.id);
      const pool = openItems.filter((i) => !isLookout(i));
      const during = pool.filter((i) => inMission(i) && i.opens.mission === m.id);
      const beforeStart = pool.filter((i) => here(i).some((t) => t.how === "start"));
      const beforeEnd = pool.filter((i) => here(i).some((t) => t.how === "finish" || t.how === "chapter"));
      const lockable = pool.filter((i) => !beforeStart.includes(i) && !beforeEnd.includes(i) && !during.includes(i) && here(i).some((t) => t.how === "choice"));
      [...during, ...beforeStart, ...beforeEnd, ...lockable].forEach((i) => used.add(i.id));
      return { m, during, beforeStart, beforeEnd, lockable };
    });
    // Side-mission warnings are counted by the "Closes N side missions" chip instead, so they aren't counted twice.
    const own = (arr) => arr.filter((i) => !i.for_mission).length;
    const counts = new Map(groups.map((g) => [g.m.id, { first: own(g.beforeStart) + own(g.beforeEnd), locks: own(g.lockable), during: g.during.filter((i) => !i.grab).length, grab: g.during.filter((i) => i.grab).length }]));
    const itemGroups = groups.filter((g) => g.during.length + g.beforeStart.length + g.beforeEnd.length + g.lockable.length || (g.m.point_of_no_return && g.m.kind === "story"));
    const eventually = openItems.filter((i) => !isLookout(i) && !used.has(i.id)).sort(byClosing);
    const doneItems = missables.filter((i) => itemDone(i) && isShown(i)).sort(byClosing);

    const endings = chapters.filter((ch) => ch.transition && chapterReached(ch)).filter((ch) => {
      const end = chapterEnd(ch);
      return end && missionAvailable(end);
    });

    const nothingChecked = !Object.keys(state.missionsDone).length;
    const soonCount = itemGroups.reduce((n, g) => n + g.during.length + g.beforeStart.length + g.beforeEnd.length + g.lockable.length, 0);
    const empty = !story.length && !wild.length && !contacts.length && !freeDecisions.length && !itemGroups.length && !eventually.length && !unrecorded.length && !endings.length && !anytime.length;

    return [
      nothingChecked ? h("p", { class: "notice" }, "Check off story missions under Story (or anything in the Missions tab) as you finish them. Everything below updates to match.") : null,
      story.length ? section({ key: "todo-story", title: "▶ Story", sub: `${story.length} · check off as you finish`, cls: "sec-upnext" },
        h("ul", { class: "upnext" }, story.map((m) => upNextRow(m, counts.get(m.id))))) : null,
      endings.map((ch) => h("div", { class: "notice notice-must" },
        h("strong", {}, `MUST DO before ${chapterLabel(ch.id)} ends: `), describe(ch.transition))),
      itemGroups.length ? section({ key: "todo-soon", title: "⚠️ Closing soon", sub: `${soonCount} · do before your next missions`, cls: "sec-next" },
        itemGroups.map((g) => missionGroup(g))) : null,
      wildAll.length || contacts.length || freeDecisions.length ? section({ key: "todo-lookout", title: "👀 Keep an eye out", sub: `${wild.length + contacts.length + freeDecisions.length} · comes to you while you play`, cls: "sec-lookout" },
        wildAll.length || freeDecisions.length ? [h("h3", { class: "sub-head" }, "🌴 Out in the world", h("span", { class: "section-sub" }, "stumbled on while free-roaming")),
          regionPicker(),
          wild.length || freeDecisions.length ? h("ul", { class: "cards" }, wild.map((i) => itemCard(i, { suffix: "-lo" })), freeDecisions.map((d) => decisionCard(d, { suffix: "-fr" })))
            : h("p", { class: "empty" }, "Nothing to watch for in this region right now."),
          elsewhereNote(wildElsewhere)] : null,
        contacts.length ? [h("h3", { class: "sub-head" }, "📱 Calls, texts and invites", h("span", { class: "section-sub" }, "reach you anywhere; answer them")),
          h("ul", { class: "cards" }, contacts.map((i) => itemCard(i, { suffix: "-ct" })))] : null) : null,
      eventually.length ? section({ key: "todo-eventually", title: "📋 Do eventually", sub: `${eventually.length} · you start these · soonest deadline first`, cls: "sec-later" },
        h("ul", { class: "cards" }, eventually.map((i) => itemCard(i, { suffix: "-ev" })))) : null,
      unrecorded.length ? section({ key: "todo-record", title: "📝 Record your choices", sub: `${unrecorded.length} · you've played these` },
        h("ul", { class: "cards" }, unrecorded.map((d) => decisionCard(d, { showMission: true, suffix: "-un",
          prompt: "Already played this? Tap the checkbox icon and record what you picked, so the guide can update." })))) : null,
      anytime.length ? section({ key: "todo-anytime", title: "Anytime", sub: `${anytime.length} · side missions that never close`, cls: "sec-anytime", open: false },
        h("ul", { class: "upnext" }, anytime.map((m) => upNextRow(m, counts.get(m.id))))) : null,
      empty && !nothingChecked ? h("p", { class: "empty" }, "Nothing open right now with these filters. 🎉") : null,
      doneItems.length ? h("details", { class: "done-section", open: state.showDone,
        ontoggle: (e) => { state.showDone = e.target.open; save(); } },
        h("summary", {}, `✓ Checked off`, h("span", { class: "section-sub" }, `${doneItems.length}`)),
        h("ul", { class: "cards" }, doneItems.map((i) => itemCard(i, { suffix: "-dn" })))) : null
    ];
  }

  // Chips on a mission you can play next: open items to do before it, items a choice in it can lock, pickups during it.
  function riskChips(n) {
    n = n || {};
    return [
      n.first ? chip(`⚠ ${n.first} to do first`, "flag flag-first") : null,
      n.locks ? chip(`⚠ choice can lock ${n.locks}`, "chip-hard") : null,
      n.during ? chip(`${n.during} during`, "chip-hard") : null,
      n.grab ? chip(`🃏 ${n.grab} to grab`, "chip-grab") : null
    ];
  }

  // One row per mission you can play next: check it off here, and open it to see and record its decisions.
  const openUpNext = new Set();
  function upNextRow(m, n) {
    const decs = decisions.filter((d) => d.mission === m.id && ["ahead", "made"].includes(decisionState(d)));
    const made = decs.filter((d) => state.choices[d.id]).length;
    const id = "un-" + m.id;
    const cf = closesFlag(m, "un-");
    const head = h("div", { class: "upnext-head" },
      h("input", { type: "checkbox", id, checked: mDone(m.id), "aria-label": "Mark done: " + m.name,
        onchange: (e) => setMission(m.id, e.target.checked) }),
      h("span", { class: "mission-name" }, m.name),
      missionSummary(m),
      h("span", { class: "chips" },
        m.kind === "side" ? chip("Side") : chip("Story"),
        missableChip(m),
        ...missionTags(m),
        m.point_of_no_return ? chip("⛔ PNR", "flag flag-must") : null,
        cf.chip,
        PROTAGONIST_LABEL[m.protagonist] ? chip(PROTAGONIST_LABEL[m.protagonist]) : null,
        ...riskChips(n)),
      cf.panel);
    if (!decs.length) return h("li", { class: "upnext-row" }, head);
    return h("li", { class: "upnext-row" }, head,
      h("details", { class: "upnext-decs", open: openUpNext.has(m.id),
        ontoggle: (e) => { e.target.open ? openUpNext.add(m.id) : openUpNext.delete(m.id); } },
        h("summary", {}, `${decs.length} decision${decs.length === 1 ? "" : "s"} in this mission`,
          h("span", { class: "section-sub" }, `${made}/${decs.length} recorded`)),
        h("ul", { class: "cards" }, decs.map((d) => decisionCard(d, { suffix: "-up" })))));
  }

  function missionGroup({ m, during, beforeStart, beforeEnd, lockable }) {
    const remaining = beforeStart.length + during.length + beforeEnd.length + lockable.length;
    const cf = closesFlag(m, "gr-");
    const oneTime = during.filter((i) => !i.grab).length; // easy grabs don't need a save
    const save1 = oneTime || m.point_of_no_return;
    return h("div", { class: "group" + (m.point_of_no_return ? " is-pnr" : "") },
      h("div", { class: "group-head" },
        h("div", {}, h("div", { class: "group-title" }, m.name),
          missionSummary(m),
          h("div", { class: "chips" },
            m.kind === "side" ? chip("Side") : chip("Story"),
            m.point_of_no_return ? chip("⛔ Point of no return", "flag flag-must") : null,
            ...missionTags(m),
            cf.chip,
            PROTAGONIST_LABEL[m.protagonist] ? chip(PROTAGONIST_LABEL[m.protagonist]) : null),
          cf.panel),
        h("span", { class: "group-count" }, remaining ? `${remaining} to do` : "")),
      save1 ? h("p", { class: "advice" }, "💾 Make a manual save before you start this one",
        oneTime ? ": it has one-time pickups." : ".") : null,
      m.point_of_no_return && m.pnr_note ? h("div", { class: "pad" }, panels("pnr-" + m.id, [
        { key: "pnr", icon: "warning", label: "What changes at this point of no return", content: () => h("p", {}, describe(m.pnr_note)) }])) : null,
      beforeStart.length ? [h("h3", {}, "Do before starting it"), h("ul", { class: "cards" }, beforeStart.map((i) => itemCard(i, { suffix: "-bs" })))] : null,
      during.length ? [h("h3", {}, "During the mission"), h("ul", { class: "cards" }, during.map((i) => itemCard(i, { suffix: "-du" })))] : null,
      beforeEnd.length ? [h("h3", {}, "Do before finishing it"), h("ul", { class: "cards" }, beforeEnd.map((i) => itemCard(i, { suffix: "-be" })))] : null,
      lockable.length ? [h("h3", {}, "A choice in it can lock these"), h("ul", { class: "cards" }, lockable.map((i) => itemCard(i, { suffix: "-lk" })))] : null
    );
  }

  function renderMissions() {
    return [
      h("p", { class: "notice" }, "Check missions off as you finish them, story and side. Later missions appear as you unlock them."),
      chapters.map((ch) => {
        const reached = chapterReached(ch);
        const ms = missions.filter((m) => m.chapter === ch.id);
        const tracked = ms.filter(isTracked);
        const doneCount = tracked.filter((m) => mDone(m.id) || doneAnc.has(m.id)).length;
        const tickedHere = tracked.filter((m) => mDone(m.id));
        const visible = ms.filter(missionVisible);
        const hidden = ms.length - visible.length;
        const saved = state.openChapters[ch.id];
        const open = saved != null ? saved : reached && doneCount < tracked.length;
        return h("details", { class: "chapter", open, ontoggle: (e) => { state.openChapters[ch.id] = e.target.open; save(); } },
          h("summary", {},
            h("span", { class: "chapter-name" }, chapterVisible(ch) ? ch.name : `Chapter ${ch.order}`),
            h("span", { class: "chapter-count" }, reached ? `${doneCount}/${tracked.length}` : "🔒 Locked")),
          chapterVisible(ch) ? [
            ch.intro ? h("p", { class: "chapter-intro" }, describe(ch.intro)) : null,
            h("ul", { class: "missions" }, visible.map(missionRow)),
            hidden ? h("p", { class: "muted pad" }, hidden === 1 ? "1 more mission appears as you progress." : `${hidden} more missions appear as you progress.`) : null,
            reached ? h("div", { class: "chapter-actions" },
              doneCount < tracked.length ? h("button", { type: "button", class: "btn btn-ghost", onclick: () => {
                const before = snapshot();
                tracked.forEach((m) => { state.missionsDone[m.id] = true; ancestors(m.id).forEach((a) => { const am = missionById.get(a); if (am && isTracked(am)) state.missionsDone[a] = true; }); });
                commit(before, `Marked every mission in ${ch.name} done. Items that close there count as missed unless ticked.`);
              } }, "Mark all done") : null,
              tickedHere.length ? h("button", { type: "button", class: "btn btn-ghost", onclick: () => {
                const before = snapshot();
                tickedHere.forEach((m) => delete state.missionsDone[m.id]);
                commit(before, `Cleared ${plural(tickedHere.length, "ticked mission")} in ${ch.name}.`);
              } }, "Clear chapter") : null) : null
          ] : h("p", { class: "muted pad" }, "Finish the previous chapter to unlock.")
        );
      })
    ];
  }

  function missionRow(m) {
    const tracked = isTracked(m);
    const done = mDone(m.id) || doneAnc.has(m.id);
    const avail = missionAvailable(m);
    const closesHere = missables.filter((i) => i.closes && i.closes.mission === m.id && passesBaseFilters(i)).length;
    const risk = avail && tracked ? atRisk(m) : { first: [], locks: [] };
    const cf = avail && tracked ? closesFlag(m, "mi-") : { chip: null, panel: null };
    const own = (arr) => arr.filter((i) => !i.for_mission).length;
    const id = "mi-" + m.id;
    // Counted as played because a later mission is ticked (or a later chapter reached): shown ticked, but dimmed.
    const implied = done && !mDone(m.id);
    return h("li", { class: `mission${done ? " done" : ""}${implied ? " implied" : ""}${tracked ? "" : " untracked"}${avail && tracked ? " available" : ""}` },
      tracked
        ? h("input", { type: "checkbox", id, checked: done, "aria-label": "Mark done: " + m.name,
          title: implied ? "Counted as played because a later mission is ticked" : null,
          onchange: (e) => setMission(m.id, e.target.checked) })
        : h("span", { class: "dot", "aria-hidden": "true" }, "•"),
      h("span", { class: "mission-name" }, m.name),
      missionSummary(m),
      h("span", { class: "chips" },
        m.kind === "side" ? chip("Side") : null,
        avail && tracked && !missionMissed(m) ? chip("Available", "chip-next") : null,
        missableChip(m),
        ...missionTags(m),
        !done && missionMissed(m) ? chip("Missed") : null,
        m.point_of_no_return ? chip("⛔ PNR", "flag flag-must") : null,
        cf.chip,
        ...riskChips({ first: own(risk.first), locks: own(risk.locks) }),
        closesHere ? chip(`${closesHere} close here`) : null),
      cf.panel
    );
  }

  function renderDecisions() {
    const byMission = (a, b) => posOf(missionById.get(a.mission)) - posOf(missionById.get(b.mission));
    const out = [h("p", { class: "notice" }, "Every decision you can see so far, including the ones that don't matter. Record what you picked, and the guide updates which items you can still get.")];

    // Missions you've checked off whose choice isn't recorded yet come first, so they don't get lost in the chapter lists.
    const needs = decisions.filter((d) => decisionState(d) === "unrecorded").sort(byMission);
    if (needs.length) out.push(section({ key: "dec-needs", title: "⚠️ Needs action", sub: `${needs.length} · played, choice not recorded`, cls: "sec-needs" },
      h("ul", { class: "cards" }, needs.map((d) => decisionCard(d, { showMission: true, suffix: "-na",
        prompt: "You've played this. Tap the checkbox icon to record what you picked." })))));

    let any = needs.length > 0;
    chapters.filter(chapterVisible).forEach((ch) => {
      const all = decisions.filter((d) => d.chapter === ch.id && decisionState(d) !== "hidden");
      if (!all.length) return;
      any = true;
      const made = all.filter((d) => state.choices[d.id]).length;
      const list = all.filter((d) => decisionState(d) !== "unrecorded").sort(byMission);
      const waiting = all.length - list.length;
      out.push(section({ key: "dec-" + ch.id, title: chapterLabel(ch.id), sub: `${made}/${all.length} recorded` },
        waiting ? h("p", { class: "muted section-note" }, `${waiting} more under Needs action above.`) : null,
        list.length ? h("ul", { class: "cards" }, list.map((d) => decisionCard(d, { showMission: true, suffix: "-all" }))) : null));
    });
    if (!any) out.push(h("p", { class: "empty" }, "No decisions unlocked yet."));
    return out;
  }

  function renderEvents() {
    const visible = events.filter(eventVisible);
    const shown = visible.filter(inRegion);
    const elsewhere = visible.length - shown.length;
    const later = events.length - visible.length;
    const byWhen = (a, b) => (b.missable - a.missable) || (chOrder(a.chapter) - chOrder(b.chapter)) || a.name.localeCompare(b.name);
    const unseen = shown.filter((e) => !state.itemsDone[e.id]).sort(byWhen);
    const seen = shown.filter((e) => state.itemsDone[e.id]).sort(byWhen);
    return [
      h("p", { class: "notice" }, "Random events and encounters you might only get once. Tick them off as you see them. Items they give are listed on each card; the ones that can be lost also have their own card under To Do."),
      regionPicker(),
      elsewhereNote(elsewhere),
      section({ key: "ev-unseen", title: "Not seen yet", sub: `${unseen.length}` },
        unseen.length ? h("ul", { class: "cards" }, unseen.map((e) => eventCard(e, { suffix: "-u" }))) : h("p", { class: "empty" }, "You've seen every event so far. 👌")),
      seen.length ? section({ key: "ev-seen", title: "Seen", sub: `${seen.length}`, open: false },
        h("ul", { class: "cards" }, seen.map((e) => eventCard(e, { suffix: "-s" })))) : null,
      later ? h("p", { class: "muted section-note" }, `${later} more in later chapters.`) : null
    ];
  }

  function renderMissed() {
    const missed = missables.map((i) => ({ i, st: status(i) })).filter(({ i, st }) => st.s === "missed" && isShown(i))
      .sort((a, b) => byClosing(a.i, b.i));
    return [
      h("p", { class: "notice" }, "Items whose window has closed, or that a choice locked. Got one after all? Check it off."),
      missed.length
        ? h("ul", { class: "cards" }, missed.map(({ i, st }) => itemCard(i, { status: st, suffix: "-ms" })))
        : h("p", { class: "empty" }, "Nothing missed so far. 👌")
    ];
  }

  // ---------- Search ----------
  // Behind the magnifier in the header, so it's there when needed and out of the way otherwise.
  // It only matches what you could already see: names (or clues, above your spoiler level), and
  // missions you've unlocked. Kind and NOTE/unverified filters don't apply, so nothing is "missing".
  let searchOpen = false, query = "";
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const SEARCH_CAP = 25;
  function renderSearch() {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    const match = (...texts) => { const hay = norm(texts.flat().filter(Boolean).join(" ")); return terms.every((t) => hay.includes(t)); };
    const ms = missions.filter((m) => missionVisible(m) && match(m.name, m.kind === "side" ? "side" : "story"));
    const items = missables.filter((i) => {
      const red = isRedacted(i);
      return match(itemTitle(i), KIND_LABEL[i.kind], red ? null : [i.hint, i.location, i.what, i.trigger_hint]);
    }).sort(byClosing);
    const decs = decisions.filter((d) => decisionState(d) !== "hidden" || state.spoiler === "full")
      .filter((d) => match(decisionTitle(d), d.mission && missionLabel(d.mission), isRedacted(d) ? null : (d.choices || []).map((c) => c.label)));
    const evs = events.filter((e) => eventVisible(e) && match(eventTitle(e), EVENT_KIND_LABEL[e.kind], "event",
      isRedacted(e) ? null : [e.trigger_hint, e.location, e.what, (e.rewards || []).map((r) => r.name)]));
    const capped = (arr) => arr.length > SEARCH_CAP ? h("p", { class: "muted pad" }, `${arr.length - SEARCH_CAP} more. Add a word to narrow it down.`) : null;
    const head = (title, n) => h("h2", { class: "search-head" }, title, h("span", { class: "section-sub" }, String(n)));
    const itemReason = (i) => {
      const st = status(i);
      if (st.s === "upcoming") return "Not open yet. Opens: " + pointText(i.opens, "open") + ".";
      if (st.s === "waiting") return "Depends on a choice you haven't recorded yet.";
      return null;
    };
    if (!ms.length && !items.length && !decs.length && !evs.length) {
      return h("p", { class: "empty" }, `Nothing matches "${query.trim()}". Missions you haven't unlocked aren't searched, to avoid spoilers.`);
    }
    return [
      ms.length ? [head("Missions", ms.length), h("div", { class: "chapter search-missions" }, h("ul", { class: "missions" }, ms.slice(0, SEARCH_CAP).map(missionRow))), capped(ms)] : null,
      items.length ? [head("Items", items.length), h("ul", { class: "cards" }, items.slice(0, SEARCH_CAP).map((i) => itemCard(i, { suffix: "-sr", reason: itemReason(i) }))), capped(items)] : null,
      decs.length ? [head("Decisions", decs.length), h("ul", { class: "cards" }, decs.slice(0, SEARCH_CAP).map((d) => decisionCard(d, { showMission: true, suffix: "-sr" }))), capped(decs)] : null,
      evs.length ? [head("Events", evs.length), h("ul", { class: "cards" }, evs.slice(0, SEARCH_CAP).map((e) => eventCard(e, { suffix: "-sr" }))), capped(evs)] : null
    ];
  }

  const searchBtn = document.getElementById("search-btn");
  const searchRow = document.getElementById("search-row");
  const searchInput = document.getElementById("search-input");
  function setSearch(open) {
    searchOpen = open;
    searchRow.hidden = !open;
    searchBtn.classList.toggle("active", open);
    searchBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { settingsEl.open = false; searchInput.focus(); }
    else { query = ""; searchInput.value = ""; searchInput.blur(); }
    render();
  }
  searchBtn.addEventListener("click", () => setSearch(!searchOpen));
  document.getElementById("search-close").addEventListener("click", () => setSearch(false));
  let searchTimer = 0;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { query = searchInput.value; render(); window.scrollTo(0, 0); }, 150);
  });
  searchInput.addEventListener("keydown", (e) => { if (e.key === "Escape") setSearch(false); if (e.key === "Enter") searchInput.blur(); });

  // ---------- Tabs ----------
  // Each tab keeps its own scroll position. Tapping the tab you're already on goes back to the top.
  const tabScroll = new Map();
  function switchTab(id) {
    if (searchOpen) setSearch(false);
    if (state.tab === id) { window.scrollTo(0, 0); return; }
    tabScroll.set(state.tab, window.scrollY);
    state.tab = id; save(); render();
    window.scrollTo(0, tabScroll.get(id) || 0);
  }

  // ---------- Shell ----------
  const app = document.getElementById("app");
  const tabsEl = document.getElementById("tabs");
  const kindSelect = document.getElementById("kind-select");

  function renderTabs() {
    // Same filters as the lists, so a badge never disagrees with what the tab shows.
    const openMust = missables.filter((i) => status(i).s === "open" && isShown(i) && expires(i)).length;
    const missedCount = missables.filter((i) => status(i).s === "missed" && isShown(i)).length;
    const unrecorded = decisions.filter((d) => decisionState(d) === "unrecorded").length;
    const counts = { todo: openMust, decisions: unrecorded, missed: missedCount };
    tabsEl.replaceChildren(...TABS.map(([id, label]) => {
      const icon = h("span", { class: "tab-icon" });
      icon.innerHTML = TAB_ICONS[id];
      if (counts[id]) icon.append(h("span", { class: "tab-count" + (id === "missed" ? " tab-count-bad" : "") }, counts[id]));
      const active = state.tab === id && !(searchOpen && query.trim());
      return h("button", { type: "button", role: "tab", class: "tab" + (active ? " active" : ""), "aria-selected": active ? "true" : "false",
        onclick: () => switchTab(id) },
        icon, h("span", { class: "tab-label" }, label));
    }));
  }

  function renderSettings() {
    document.querySelectorAll('input[name="spoiler"]').forEach((r) => { r.checked = r.value === state.spoiler; });
    document.getElementById("show-unverified").checked = state.showUnverified;
    if (!kindSelect.options.length) {
      kindSelect.append(h("option", { value: "all" }, "All kinds"), ...Object.entries(KIND_LABEL).map(([v, l]) => h("option", { value: v }, l)));
    }
    kindSelect.value = state.kind;
  }

  function computeImplied() {
    doneAnc = new Set();
    Object.keys(state.missionsDone).forEach((id) => ancestors(id, doneAnc));
    // Once a later chapter is reached, an earlier chapter's story missions can't still be open:
    // they were played (or missed). Side missions stay as they are, since many carry over.
    let lastReached = 0;
    chapters.forEach((ch, i) => { if (chapterReached(ch)) lastReached = i; });
    const passed = new Set(chapters.slice(0, lastReached).map((ch) => ch.id));
    missions.forEach((m) => { if (passed.has(m.chapter) && m.kind === "story" && !mDone(m.id)) doneAnc.add(m.id); });
  }

  // The Kind filter lives in Settings, so say on the page when it's hiding things.
  function filterNote() {
    if (state.kind === "all" || !["todo", "missed"].includes(state.tab)) return null;
    return h("p", { class: "filter-note" }, "Showing only: ", h("strong", {}, KIND_LABEL[state.kind] || state.kind), " ",
      h("button", { type: "button", class: "link-btn", onclick: () => { state.kind = "all"; save(); render(); } }, "Show all"));
  }

  function render() {
    computeImplied();
    const focusId = document.activeElement && document.activeElement.id;

    renderTabs();
    renderSettings();
    const searching = searchOpen && query.trim();
    const view = searching ? renderSearch
      : { todo: renderTodo, missions: renderMissions, decisions: renderDecisions, events: renderEvents, missed: renderMissed }[state.tab] || renderTodo;
    app.replaceChildren(...[
      D.sample ? h("p", { class: "notice notice-sample" }, "Sample data: placeholder entries to test the layout. Not real GTA 6 content.") : null,
      searching ? null : filterNote(),
      view()
    ].flat(Infinity).filter(Boolean));

    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) el.focus();
    }
  }

  // ---------- Settings events ----------
  document.querySelectorAll('input[name="spoiler"]').forEach((r) =>
    r.addEventListener("change", () => { state.spoiler = r.value; save(); render(); }));
  kindSelect.addEventListener("change", () => { state.kind = kindSelect.value; save(); render(); });
  document.getElementById("show-unverified").addEventListener("change", (e) => { state.showUnverified = e.target.checked; save(); render(); });
  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("Clear all checked missions, items and recorded choices?")) return;
    const before = snapshot();
    state = { ...state, missionsDone: {}, itemsDone: {}, choices: {}, openChapters: {} };
    settingsEl.open = false;
    commit(before, "All progress cleared.");
  });

  // ---------- Progress backup (move progress between devices) ----------
  // A code is "GTA6M1:" or "GTA6M1z:" (gzip) followed by URL-safe base64 of
  // { v: 1, m: [mission ids], i: [item ids], c: { decision id: choice id } }.
  // Only progress travels; display settings stay with each device.
  const toB64 = (bytes) => {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const fromB64 = (text) => {
    const s = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(s, (ch) => ch.charCodeAt(0));
  };
  const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

  async function makeBackupCode() {
    const payload = { v: 1, m: Object.keys(state.missionsDone), i: Object.keys(state.itemsDone), c: { ...state.choices } };
    let bytes = new TextEncoder().encode(JSON.stringify(payload));
    let tag = "";
    if (window.CompressionStream) {
      try { bytes = await pipe(bytes, new CompressionStream("gzip")); tag = "z"; } catch (e) { /* send it uncompressed */ }
    }
    return { code: `GTA6M1${tag}:${toB64(bytes)}`, payload };
  }

  async function readBackupCode(raw) {
    const match = /^GTA6M1(z?):([A-Za-z0-9_-]+)$/.exec(String(raw || "").replace(/\s+/g, ""));
    if (!match) throw new Error("That doesn't look like a backup code. It should start with GTA6M1.");
    let bytes;
    try { bytes = fromB64(match[2]); } catch (e) { throw new Error("The code is damaged. Copy it again in one piece."); }
    if (match[1]) {
      if (!window.DecompressionStream) throw new Error("This browser is too old to read the code. Try a current Chrome, Safari, Edge or Firefox.");
      try { bytes = await pipe(bytes, new DecompressionStream("gzip")); } catch (e) { throw new Error("The code is damaged. Copy it again in one piece."); }
    }
    let p;
    try { p = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { throw new Error("The code is damaged. Copy it again in one piece."); }
    if (!p || p.v !== 1 || !Array.isArray(p.m) || !Array.isArray(p.i) || !p.c || typeof p.c !== "object") {
      throw new Error("This code was made by a different version of the guide and can't be read.");
    }
    const ids = (arr) => arr.filter((x) => typeof x === "string" && x.length < 200);
    const choices = Object.fromEntries(Object.entries(p.c).filter(([k, v]) => typeof k === "string" && typeof v === "string"));
    return { m: ids(p.m), i: ids(p.i), c: choices };
  }

  const backupBox = document.getElementById("backup-code");
  const backupStatus = document.getElementById("backup-status");
  const setBackupStatus = (text, bad) => { backupStatus.textContent = text; backupStatus.classList.toggle("bad", !!bad); };

  document.getElementById("backup-copy").addEventListener("click", async () => {
    try {
      const { code, payload } = await makeBackupCode();
      backupBox.hidden = false;
      backupBox.value = code;
      backupBox.select();
      const summary = `${plural(payload.m.length, "mission")}, ${plural(payload.i.length, "item")}, ${plural(Object.keys(payload.c).length, "choice")}`;
      let copied = false;
      try { await navigator.clipboard.writeText(code); copied = true; } catch (e) { /* no clipboard access (file:// or permissions) */ }
      setBackupStatus(copied
        ? `Copied (${summary}). Paste it into the guide on your other device.`
        : `Code ready (${summary}). Copy it from the box above.`);
    } catch (e) {
      setBackupStatus("Couldn't make a backup code in this browser.", true);
    }
  });

  document.getElementById("backup-restore").addEventListener("click", async () => {
    if (backupBox.hidden || !backupBox.value.trim()) {
      backupBox.hidden = false;
      backupBox.value = "";
      backupBox.focus();
      setBackupStatus("Paste your backup code in the box, then tap Restore from code again.");
      return;
    }
    let p;
    try { p = await readBackupCode(backupBox.value); } catch (e) { setBackupStatus(e.message, true); return; }
    const summary = `${plural(p.m.length, "mission")}, ${plural(p.i.length, "item")}, ${plural(Object.keys(p.c).length, "choice")}`;
    if (!confirm(`Replace the progress in this browser with the backup (${summary})? What's saved here now will be overwritten.`)) return;
    const before = snapshot();
    state = {
      ...state,
      missionsDone: Object.fromEntries(p.m.map((id) => [id, true])),
      itemsDone: Object.fromEntries(p.i.map((id) => [id, true])),
      choices: p.c
    };
    mergeLinked(state);
    commit(before, `Restored ${summary}.`);
    backupBox.value = "";
    backupBox.hidden = true;
    setBackupStatus(`Restored ${summary}.`);
  });

  // Close the Settings sheet when you tap outside it.
  const settingsEl = document.getElementById("settings");
  document.addEventListener("click", (e) => { if (settingsEl.open && !settingsEl.contains(e.target)) settingsEl.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && settingsEl.open) { settingsEl.open = false; settingsEl.querySelector("summary").focus(); } });
  settingsEl.addEventListener("toggle", () => { if (settingsEl.open && searchOpen) setSearch(false); });

  // ---------- Install as an app (PWA) ----------
  // Chrome/Edge/Android fire beforeinstallprompt when the site can be installed: show an Install button.
  // iPhone/iPad Safari never does, so Settings explains Share → Add to Home Screen instead.
  const installBtn = document.getElementById("install-btn");
  const installHelp = document.getElementById("install-help");
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let installEvent = null;
  if (!standalone && isIOS) {
    document.getElementById("install-text").textContent = "Install as an app: tap the Share button in Safari, then Add to Home Screen. It opens full screen and works offline.";
    installHelp.hidden = false;
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installEvent = e;
    installBtn.hidden = false;
  });
  installBtn.addEventListener("click", async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice.catch(() => null);
    installEvent = null;
    installBtn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { installBtn.hidden = true; });

  // The service worker keeps a copy of the site so the installed app opens offline. It fetches fresh
  // files first whenever there's a connection, so updates still arrive as before.
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => { /* offline support is optional */ }); });
  }

  render();
})();
