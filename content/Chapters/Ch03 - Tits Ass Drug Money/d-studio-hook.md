---
created: "2026-12-02T19:00"
type: gta-decision
id: d-studio-hook
name: "Pick a hook in the studio"
mission: m-dealers-choice
chapter: ch03
protagonist: jason
moment: "In the recording studio, before you go to see the boss"
hint: "Stick around in the studio if you want to weigh in on the music."
trigger:
trigger_hint:
time_limit:
kind: dialogue
timed: true
impact: cosmetic
affects: [world]
consequence_at: m-cooties
reversible: no
recommended:
spoiler: minimal
verified: false
reviewed:
sources:
  - "https://www.videogameschronicle.com/guide/gta-6-dealers-choice-walkthrough-should-you-choose-cut-or-pure/"
  - "https://www.gtabase.com/gta-6/missions/dealers-choice"
  - "https://beebom.com/gta-6-choices-consequences/"
  - "https://xboxplay.games/gta-6/gta-6-best-hook-for-drequan-in-dealer-aposs-choice-guide-77646"
tags: [gta6, gta6/decision]
---

# Pick a hook in the studio

## Situation

During the studio session, Jason is asked which hook or lyric he likes best. You can also skip the session by asking to see Boobie.

## Choices

| ID | Label | Outcome | Gains | Loses | Unlocks | Locks |
| --- | --- | --- | --- | --- | --- | --- |
| d-studio-hook.a | Stay for the session and pick a hook | Jason picks one of two hooks (the first is picked for him if the timer runs out). The chosen hook is the version of the song used in Cooties and later played on the rap radio station. | The studio scene, and your pick of the song version | Nothing reported |  |  |
| d-studio-hook.b | Ask to see Boobie | You skip the session and the hook question. | A shorter mission | The hook question |  |  |

## Recommendation

Personal preference. The hook only changes which version of the song you hear later.

## Notes

## Research

- VGC mentions a choice of which lyric Jason prefers in the recording studio, and doesn't say whether it matters.
- GTABase says asking to see Boobie skips the recording session and its hook question.
- Neither source lists the hook options. `verified: false` because nobody confirms the effect, which is assumed to be none.
- 2026-12-04 second-source pass: **Disagreement with the assumed impact, data not changed.** Beebom's choices guide (https://beebom.com/gta-6-choices-consequences/) says the lyric you pick changes Real Dreamz's song, and that version plays on the radio and in cutscenes. That suggests `impact: cosmetic` rather than `none`. The hook options still aren't named.
- 2026-12-07: **Song effect confirmed.** XboxPlay's Dealer's Choice hook guide agrees with Beebom: the hook you pick is the one used in the later Chapter 3 mission Cooties, and that version is added to the rap radio station (VCRR). It says the mission itself plays out the same, lists two crude hook titles plus letting the timer run out, and says the first hook is picked if time runs out. Nerdschalk's hook-options page (https://nerdschalk.com/gta-6-dealers-choice-hook-options/) gives the same two hooks on Cross/A and Circle/B. So `impact` none to cosmetic, `affects` to [world], `timed` true and `consequence_at` m-cooties. The hook titles are left out of the labels because of their wording. Still `verified: false` because skipping the session by asking to see Boobie (.b) is GTABase-only: Nerdschalk has you follow Dre'Quan to check on Boobie after the session, and nobody says which song version you get if you skip.
