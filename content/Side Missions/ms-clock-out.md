---
created: "2026-12-02T19:00"
type: gta-missable
id: ms-clock-out
name: "Lucia's timed call"
for_mission: m-clock-out
missable: true
kind: side-mission
tracking: lookout
start: contact
severity: permanent
protagonist: jason
opens_mission: m-day-release
opens_when: complete
opens_chapter: ch01
opens_note:
closes_mission:
closes_when:
closes_chapter: ch01
closes_note: "No exact cutoff is sourced; treat the end of Chapter 1 free roam as the latest point"
hint: "Keep your phone handy in the days after the big day out."
trigger: phone-call
trigger_hint: "If Lucia calls during free roam asking for a ride..."
response: "Accept, then reach the community center marker before the deadline."
time_limit: "Before 4 p.m. in-game"
completion: none
location: "Key Lento Community Center"
requires: []
reward:
spoiler: minimal
verified: true
reviewed:
sources:
  - "https://ksgamingmedia.com/gta6/guides/chapter-1/"
  - "https://ksgamingmedia.com/gta6/chapters/1/"
  - "https://finalboss.io/gta-6-missables"
  - "https://finalboss.io/gta-6-chapter-1-walkthrough"
tags: [gta6, gta6/item, gta6/side-mission, gta6/missable]
---

# Lucia's timed call

## What

Clock Out: a short timed pickup job that starts with a call from Lucia.

## How

Accept the call, drive to the Key Lento Community Center marker before 4 p.m. in-game, pick her up, and follow the GPS home.

## Notes

## Research

- KS Gaming Media and FinalBoss (both pages) agree on the call, the "Clock Out" name, the community center, and the 4 p.m. limit. KS places it after Day Release and flags it missable and timed.
- FinalBoss lists Clock Out as skippable for 100%, hence `completion: none`.
- Neither source names a closing mission. It's listed as Chapter 1 content, so only `closes_chapter` is set.
