---
created: "2026-12-04T23:00"
type: gta-encounter
id: ev-valet-mix-up
name: "Valet mix-up at the Y Hotel"
clue: "A guest in a hurry"
kind: encounter
missable: true
trigger: encounter
trigger_hint: "If a guest at the hotel entrance mistakes Lucia for staff…"
leads_to:
rewards: [ms-valet-dragon-gate-furia]
recurs: unknown
protagonist: lucia
opens_chapter: ch04
opens_note: "During the stay at the Y Hotel in Chapter 4"
time_note: "Night (Leonidex, KS Gaming Media)"
location: "Y Hotel entrance, Ocean Beach"
region: [vice-city]
fail_note: "No source says how it's lost. KS Gaming Media isn't sure it stays available after Chapter 4, which is when the couple leave the hotel"
spoiler: minimal
verified: false
reviewed: 2026-12-04
sources:
  - "https://leonidex.com/wiki/discoveries/the-valets-mistake"
  - "https://ksgamingmedia.com/gta6/guides/chapter-4/"
  - "https://playday.one/2026/11/26/gta-6-chapter-4-things-not-to-miss/"
tags: [gta6, gta6/event, gta6/missable]
---

# Valet mix-up at the Y Hotel

## What

A hotel encounter: a wealthy guest takes Lucia for the valet and hands her the keys to his sports car. She gets a quick reaction prompt ([[d-valet-reaction]], flavor only) and keeps the car.

## How

As Lucia, spend time around the Y Hotel entrance at night during the hotel stay, rather than heading straight up to the suite.

## Notes

- Also called: the valet's mistake, the valet stand.
- Reward: [[ms-valet-dragon-gate-furia|the car]]. Car name differs: Piccia Dragon Gate Furia (Leonidex, KS) or Grotti Furia (PlayDay).

## Research

- 2026-12-04 (events sweep): split out of `ms-valet-dragon-gate-furia` under the owner's event rule. The window is the reason it's here: the encounter is tied to living at the hotel, and the couple leave it at the end of Chapter 4.
- PlayDay's Chapter 4 list (independent of Leonidex): a wealthy motorist mistakes you for valet staff during the Y Hotel stay and hands over a Furia, which Randy may buy for over $25,000. It doesn't call it missable or name a deadline.
- KS Gaming Media (which draws on Leonidex) says it's unclear whether it stays available after Chapter 4. No source says it recurs, so `recurs: unknown`, `verified: false`.
