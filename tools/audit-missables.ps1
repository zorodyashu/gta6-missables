<#
.SYNOPSIS
  Integrity audit for missables and the missions they hang on. Read-only; prints a short report.

.DESCRIPTION
  Complements export-vault.ps1 -CheckOnly (which checks ids, references and chapters). This checks
  what the exporter doesn't:
    1. Window order: a missable's opening mission must come before its closing mission in the
       requires chain, and its opening chapter must not be after its closing chapter.
    2. Verification: verified: true needs sources from two different sites (or "in-game").
    3. Research queue: tracked missables still unverified, with how many sites back them.
    4. Linked missions: every mission a tracked missable opens or closes at, or warns for, whose
       Unlock line is "not stated" or names fewer than two sites.
    5. Disputed deadlines: tracked missables whose sources disagree on when they close (closes_alt).
       The record uses the earliest claim as a placeholder; re-check these when the sources update.
  Used by the Missables Audit in content/GTA 6 Coverage Protocol.md (section 7).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\audit-missables.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\audit-missables.ps1 -AgentList
  Prints every ms- id with its closing mission on one line, for pasting into a research agent's brief.
#>
[CmdletBinding()]
param([string]$VaultProject, [switch]$AgentList)

$ErrorActionPreference = "Stop"
$here = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
if (-not $VaultProject) { $VaultProject = Join-Path (Split-Path $here -Parent) "content" }

# Site names as they appear in Unlock lines. A line naming two of these counts as two sources.
$Sites = @("GTABase","PowerPyx","VGC","KS","FinalBoss","Beebom","games.gg","GamingProMax","Dexerto","KeenGamer",
  "game-checklists","GameSpot","VICE","GuruGamer","meowdb","Ofzen","Rosenberry","FandomWire","XboxPlay","Bloxodes",
  "GamesFuze","IGN","GameRant","Gameriv","MagicGameWorld","Magic Game World","TechWiser","Red Bull","GameLeap","egamers",
  "PowerUp","gamerch","Skycoach","Beatcop","gta.wiki","in-game","owner")

function Read-Front([string]$path) {
  $text = [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8) -replace "`r`n", "`n"
  if ($text.Length -gt 0 -and [int]$text[0] -eq 65279) { $text = $text.Substring(1) }
  $m = [regex]::Match($text, '^---\n(.*?)\n---', 'Singleline')
  if (-not $m.Success) { return $null }
  $fm = @{ sources = @() }; $last = $null
  foreach ($line in ($m.Groups[1].Value -split "`n")) {
    if ($line -match '^\s+-\s*"?([^"]*)"?\s*$' -and $last) { $fm[$last] += , $Matches[1]; continue }
    if ($line -match '^([A-Za-z_][\w-]*)\s*:\s*(.*)$') {
      $last = $Matches[1]; $v = $Matches[2].Trim().Trim('"')
      if ($v.StartsWith("[")) { $v = @($v.Trim('[', ']') -split ',' | ForEach-Object { $_.Trim().Trim('"') } | Where-Object { $_ }) }
      elseif ($v -eq "") { $v = @() }
      $fm[$last] = $v
    }
  }
  $unlock = [regex]::Match($text, '(?m)^- Unlock:.*$').Value
  return @{ fm = $fm; unlock = $unlock; path = $path }
}

function Get-Hosts($sources) {
  @($sources | ForEach-Object {
      if ($_ -match '^https?://(?:www\.)?([^/]+)') { $Matches[1] } elseif ($_ -match 'in-game') { 'in-game' }
    } | Sort-Object -Unique)
}

$missions = @{}; $items = @()
Get-ChildItem -Path $VaultProject -Recurse -Filter *.md | Where-Object { $_.FullName -notmatch '\\_(Research|templates)\\' } | ForEach-Object {
  if ($_.Name -like "m-*") { $n = Read-Front $_.FullName; if ($n) { $missions[$_.BaseName] = $n } }
  elseif ($_.Name -like "ms-*") { $n = Read-Front $_.FullName; if ($n) { $items += $n } }
}
$tracked = @($items | Where-Object { "$($_.fm.missable)" -eq "true" -and "$($_.fm.retired)" -ne "true" })

# Transitive requires, memoised.
$memo = @{}
function Get-Ancestors([string]$id) {
  if ($memo.ContainsKey($id)) { return $memo[$id] }
  $memo[$id] = @{}  # guards cycles
  $set = @{}
  if ($missions.ContainsKey($id)) {
    foreach ($r in @($missions[$id].fm.requires)) { if ($r) { $set[$r] = 1; foreach ($a in (Get-Ancestors $r).Keys) { $set[$a] = 1 } } }
  }
  $memo[$id] = $set; return $set
}

if ($AgentList) {
  # One line to paste into a research agent's brief: every ms- id with its closing mission; (nm) = not missable.
  ($items | Where-Object { "$($_.fm.retired)" -ne "true" } | Sort-Object { $_.fm.id } | ForEach-Object {
    $c = if ($_.fm.closes_mission) { "$($_.fm.closes_mission)" -replace '^m-', '' } elseif ($_.fm.closes_chapter) { "$($_.fm.closes_chapter)" } else { "" }
    $nm = if ("$($_.fm.missable)" -ne "true") { " (nm)" } else { "" }
    ("$($_.fm.id)" -replace '^ms-', '') + $(if ($c) { " ($c)" } else { "" }) + $nm
  }) -join "; "
  return
}

$out = New-Object System.Collections.ArrayList
function Say($s) { [void]$out.Add($s) }

Say "== 1. Window order (opening must come before closing)"
$n1 = 0
foreach ($i in $tracked) {
  $f = $i.fm; $id = $f.id
  $o = "$($f.opens_mission)"; $c = "$($f.closes_mission)"
  # Only story openings: a side mission's branch never feeds the finale, so it can't be checked this way.
  $story = $o -and $missions.ContainsKey($o) -and "$($missions[$o].fm.kind)" -eq "story"
  if ($story -and $c -and $o -ne $c -and -not (Get-Ancestors $c).ContainsKey($o)) {
    Say "  $id`: opens at $o, but $c doesn't require it (directly or indirectly)"; $n1++
  }
  if ($f.opens_chapter -and $f.closes_chapter -and "$($f.opens_chapter)" -gt "$($f.closes_chapter)") {
    Say "  $id`: opens in $($f.opens_chapter) but closes in $($f.closes_chapter)"; $n1++
  }
}
if (-not $n1) { Say "  ok" }

Say "== 2. verified: true with fewer than two sites"
$n2 = 0
foreach ($i in $tracked) {
  if ("$($i.fm.verified)" -eq "true") {
    $h = Get-Hosts $i.fm.sources
    if ($h.Count -lt 2 -and "$($i.fm.verified)" -ne "in-game") { Say "  $($i.fm.id): $($h -join ', ')"; $n2++ }
  }
}
if (-not $n2) { Say "  ok" }

Say "== 3. Tracked but unverified (sites backing it)"
foreach ($i in ($tracked | Where-Object { "$($_.fm.verified)" -ne "true" } | Sort-Object { (Get-Hosts $_.fm.sources).Count })) {
  $h = Get-Hosts $i.fm.sources
  $close = if ($i.fm.closes_mission) { $i.fm.closes_mission } elseif ($i.fm.closes_chapter) { "end of $($i.fm.closes_chapter)" } else { "no deadline" }
  Say "  $($i.fm.id) [$($h.Count)] closes: $close"
}

Say "== 4. Linked missions with a weak Unlock line"
$linked = @{}
foreach ($i in $tracked) { foreach ($k in "opens_mission","closes_mission","for_mission") { $v = "$($i.fm[$k])"; if ($v) { $linked[$v] = 1 } } }
$n4 = 0
foreach ($mid in ($linked.Keys | Sort-Object)) {
  if (-not $missions.ContainsKey($mid)) { Say "  $mid`: no such mission note"; $n4++; continue }
  $u = $missions[$mid].unlock
  $named = @($Sites | Where-Object { $u -match [regex]::Escape($_) }).Count
  if (-not $u) { Say "  $mid`: no Unlock line"; $n4++ }
  elseif ($u -match 'not stated') { Say "  $mid`: unlock not stated"; $n4++ }
  elseif ($named -lt 2) { Say "  $mid`: one site ($(($missions[$mid].fm.requires) -join ', '))"; $n4++ }
}
if (-not $n4) { Say "  ok" }

Say "== 5. Disputed deadlines (placeholder close; re-check against the sources)"
$n5 = 0
foreach ($i in ($tracked | Where-Object { "$($_.fm.closes_alt)" } | Sort-Object { $_.fm.id })) {
  $c = if ($i.fm.closes_mission) { "$($i.fm.closes_mission)" } else { "end of $($i.fm.closes_chapter)" }
  Say "  $($i.fm.id): $c ($($i.fm.closes_by)) | other claim: $($i.fm.closes_alt)"; $n5++
}
if (-not $n5) { Say "  none" }

Say ("Tracked missables: {0}, linked missions: {1}" -f $tracked.Count, $linked.Count)
$out | ForEach-Object { Write-Host $_ }
