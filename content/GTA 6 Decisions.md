---
created: "2026-12-04T16:30"
type: reference
tags: [gta6, gta6/index]
---

# GTA 6 Decisions

Every decision in the guide, in one place. The decision notes themselves live next to their mission (story missions in `Chapters/`, side missions in `Side Missions/`, free-roam ones in `Events & Encounters/`), and every mission note lists its own under **Decisions in This Mission**. To find them by tag, search `tag:#gta6/decision`.

## Needs verifying

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", mission, chapter, impact, sources
FROM #gta6/decision AND -"_templates"
WHERE verified = false
SORT chapter ASC, mission ASC
```

## By chapter

```dataview
TABLE WITHOUT ID link(file.link, name) AS "Decision", mission, impact, timed, reversible, verified
FROM #gta6/decision AND -"_templates"
SORT chapter ASC, mission ASC
```
