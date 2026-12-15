<#
.SYNOPSIS
  Exports the GTA 6 guide data from the Obsidian vault into data/guide.json and data/guide.js.

.DESCRIPTION
  The vault is the source of truth (see the vault note "GTA 6 Data Spec"). This script reads every
  chapter, mission, missable and decision note under the project's Chapters folder, checks ids and
  references, and writes one flat schema-v1 document for the site.

  Stops without writing on errors (duplicate ids, broken references) unless -Force is given.
  Warnings (missing fields, unknown enum values) are printed but don't block.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\export-vault.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\export-vault.ps1 -CheckOnly
#>
[CmdletBinding()]
param(
  [string]$VaultProject,
  [string]$OutDir,
  [switch]$CheckOnly,
  [switch]$Force
)

$ErrorActionPreference = "Stop"
$here = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
if (-not $OutDir) { $OutDir = Join-Path (Split-Path $here -Parent) "data" }
# Notes folder: -VaultProject if given, else the repo's own content/ folder.
if (-not $VaultProject) { $VaultProject = Join-Path (Split-Path $here -Parent) "content" }
$VaultProject = (Resolve-Path $VaultProject).Path
$script:Errors = New-Object System.Collections.ArrayList
$script:Warnings = New-Object System.Collections.ArrayList
function Add-Err($msg) { [void]$script:Errors.Add($msg) }
function Add-Warn($msg) { [void]$script:Warnings.Add($msg) }

# ---------------------------------------------------------------- parsing

function ConvertFrom-Scalar([string]$raw) {
  $v = $raw.Trim()
  if ($v -eq "" -or $v -eq "null" -or $v -eq "~") { return $null }
  if ($v.Length -ge 2 -and $v.StartsWith('"') -and $v.EndsWith('"')) {
    return $v.Substring(1, $v.Length - 2).Replace('\"', '"').Replace('\\', '\')
  }
  if ($v.Length -ge 2 -and $v.StartsWith("'") -and $v.EndsWith("'")) {
    return $v.Substring(1, $v.Length - 2).Replace("''", "'")
  }
  if ($v -ceq "true") { return $true }
  if ($v -ceq "false") { return $false }
  if ($v -match '^-?\d+$') { return [int]$v }
  if ($v -match '^-?\d+\.\d+$') { return [double]::Parse($v, [Globalization.CultureInfo]::InvariantCulture) }
  return $v
}

function ConvertFrom-Value([string]$raw) {
  $v = $raw.Trim()
  if ($v.StartsWith("[") -and $v.EndsWith("]")) {
    $inner = $v.Substring(1, $v.Length - 2).Trim()
    $list = New-Object System.Collections.ArrayList
    if ($inner -ne "") {
      foreach ($part in ($inner -split ',')) {
        $item = ConvertFrom-Scalar $part
        if ($null -ne $item -and "$item" -ne "") { [void]$list.Add($item) }
      }
    }
    return , $list
  }
  return ConvertFrom-Scalar $v
}

function Remove-Code([string]$text) {
  # Drop fenced code blocks (Dataview queries) and HTML comments.
  $t = [regex]::Replace($text, '(?ms)^```.*?^```[ \t]*$', '')
  $t = [regex]::Replace($t, '(?s)<!--.*?-->', '')
  return $t.Trim()
}

function Read-Note([string]$path) {
  $text = [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8) -replace "`r`n", "`n"
  if ($text.Length -gt 0 -and $text[0] -eq [char]0xFEFF) { $text = $text.Substring(1) }
  $m = [regex]::Match($text, '^---\n(.*?)\n---[ \t]*(?:\n(.*))?$', 'Singleline')
  if (-not $m.Success) { return $null }

  $fm = @{}
  $lastKey = $null
  foreach ($line in ($m.Groups[1].Value -split "`n")) {
    if ($line -match '^\s*$' -or $line -match '^\s*#') { continue }
    if ($line -match '^\s*-\s*(.*)$' -and $lastKey) {
      if (-not ($fm[$lastKey] -is [System.Collections.IList])) { $fm[$lastKey] = New-Object System.Collections.ArrayList }
      $item = ConvertFrom-Scalar $Matches[1]
      if ($null -ne $item) { [void]$fm[$lastKey].Add($item) }
      continue
    }
    if ($line -match '^([A-Za-z_][\w-]*)\s*:\s*(.*)$') {
      $lastKey = $Matches[1]
      $fm[$lastKey] = ConvertFrom-Value $Matches[2]
    }
  }

  $body = $m.Groups[2].Value
  $sections = @{}
  $h1 = $null
  $current = $null
  $buf = New-Object System.Text.StringBuilder
  $inFence = $false
  foreach ($line in ($body -split "`n")) {
    if ($line -match '^```') { $inFence = -not $inFence }
    if (-not $inFence -and $line -match '^#\s+(.+?)\s*$' -and -not $h1) { $h1 = $Matches[1]; continue }
    if (-not $inFence -and $line -match '^##\s+(.+?)\s*$') {
      if ($current) { $sections[$current] = Remove-Code $buf.ToString() }
      $current = $Matches[1].ToLowerInvariant(); [void]$buf.Clear(); continue
    }
    if ($current) { [void]$buf.AppendLine($line) }
  }
  if ($current) { $sections[$current] = Remove-Code $buf.ToString() }

  return @{ Path = $path; Fm = $fm; Sections = $sections; H1 = $h1 }
}

# ---------------------------------------------------------------- helpers

function Get-Id($v) {
  if ($null -eq $v) { return $null }
  $s = "$v".Trim()
  $s = $s -replace '^\[\[', '' -replace '\]\]$', ''
  $s = ($s -split '\|')[0].Trim()
  if ($s -eq "") { return $null }
  return $s
}
function Get-IdList($v) {
  $out = New-Object System.Collections.ArrayList
  if ($null -eq $v) { return , $out }
  $items = if ($v -is [System.Collections.IList]) { $v } else { @("$v" -split ',') }
  foreach ($i in $items) { $id = Get-Id $i; if ($id) { [void]$out.Add($id) } }
  return , $out
}
function Get-Text($v) {
  if ($null -eq $v) { return $null }
  $s = "$v".Trim()
  if ($s -eq "") { return $null }
  return $s
}
function Get-Section($note, [string]$name) { return Get-Text $note.Sections[$name.ToLowerInvariant()] }
function Get-List($v) {
  $out = New-Object System.Collections.ArrayList
  if ($null -eq $v) { return , $out }
  if ($v -is [System.Collections.IList]) { foreach ($i in $v) { if ("$i".Trim()) { [void]$out.Add("$i".Trim()) } } }
  elseif ("$v".Trim()) { [void]$out.Add("$v".Trim()) }
  return , $out
}
function Get-Bool($v, [bool]$default = $false) { if ($v -is [bool]) { return $v }; if ("$v" -eq "true") { return $true }; if ("$v" -eq "false") { return $false }; return $default }

# Drop null / empty-string values so the JSON stays tidy (false, 0 and [] are kept).
function Compress-Record($rec) {
  $out = [ordered]@{}
  foreach ($k in $rec.Keys) {
    $v = $rec[$k]
    if ($null -eq $v) { continue }
    if ($v -is [string] -and $v -eq "") { continue }
    $out[$k] = $v
  }
  return $out
}

function New-Point($fm, [string]$prefix) {
  $p = [ordered]@{
    mission = Get-Id $fm["${prefix}_mission"]
    when    = Get-Text $fm["${prefix}_when"]
    chapter = Get-Id $fm["${prefix}_chapter"]
    note    = Get-Text $fm["${prefix}_note"]
  }
  if ($p.mission -and -not $p.when) { $p.when = "start" }
  return Compress-Record $p
}

$Enums = @{
  spoiler     = @("minimal", "standard", "full")
  missionKind = @("story", "side", "other")
  protagonist = @("any", "jason", "lucia", "each")
  replayable  = @("yes", "no", "unknown")
  itemKind    = @("weapon", "vehicle", "clothing", "side-mission", "character", "collectible", "property", "purchase", "upgrade", "activity", "random-event", "trophy", "world-state", "economy", "other")
  tracking    = @("checklist", "lookout")
  severity    = @("permanent", "hard", "soft")
  trigger     = @("phone-call", "text", "invitation", "flyer", "story", "encounter", "world-event", "pickup", "other")
  completion  = @("trophy", "100-percent", "none", "unknown")
  garage      = @("included", "needs-slot", "unknown")
  lostOn      = @("fail", "pass")
  start       = @("wild", "contact", "you", "mission")
  region      = @("vice-city", "leonida-keys", "grassrivers", "port-gellhorn", "ambrosia", "mount-kalaga")
  when        = @("start", "complete")
  decisionKind = @("dialogue", "action", "approach", "crew", "target", "other")
  impact      = @("none", "cosmetic", "minor", "major", "critical")
  affects     = @("story", "ending", "character", "relationship", "money", "missables", "world", "trophies", "gameplay", "nothing")
  reversible  = @("no", "replay", "reload", "unknown")
}
function Test-Enum($rec, [string]$field, [string]$enum, [string]$where) {
  $v = $rec[$field]
  if ($null -eq $v) { return }
  $vals = if ($v -is [System.Collections.IList]) { $v } else { @($v) }
  foreach ($x in $vals) { if ($Enums[$enum] -notcontains "$x") { Add-Warn "$where`: $field '$x' isn't a known value ($($Enums[$enum] -join ', '))" } }
}
function Test-Required($rec, [string[]]$fields, [string]$where) {
  foreach ($f in $fields) {
    $v = $rec[$f]
    if ($null -eq $v -or ($v -is [string] -and $v -eq "")) { Add-Warn "$where`: missing $f" }
  }
}

# ---------------------------------------------------------------- read the vault

if (-not (Test-Path (Join-Path $VaultProject "Chapters"))) { throw "Chapters folder not found under: $VaultProject" }

# Records are found by their `type`, not their folder, so notes can be filed by subject
# (Chapters, Side Missions, Weapons, ...). _Research (raw notes), _templates and .obsidian are never read.
$notes = Get-ChildItem -Path $VaultProject -Recurse -Filter *.md |
  Where-Object { $_.FullName.Substring($VaultProject.Length).TrimStart('\') -notmatch '^(_Research|_templates|\.obsidian)(\\|$)' } |
  ForEach-Object { Read-Note $_.FullName } | Where-Object { $_ }

$chapters = New-Object System.Collections.ArrayList
$missions = New-Object System.Collections.ArrayList
$missables = New-Object System.Collections.ArrayList
$missableMissions = @{} # mission id -> note path, for missions marked missable: true (checked against for_mission links)
$decisions = New-Object System.Collections.ArrayList
$events = New-Object System.Collections.ArrayList
$where = @{}   # id -> file, for messages
$allIds = @{}
# Items marked `missable: false` stay in the vault but are left out of the export:
# they're recorded for reference, so the tracker never shows them. `tracker: false` is the
# older name for the same flag and is still honoured.
# References to them from decisions and other missables are dropped quietly.
# Exception: `grab: true` (easy grab, not missable: a card inside a mission area, per the owner 2026-12-15)
# is exported, so the app can flag it without treating it as missable.
$hiddenIds = @{}
foreach ($n in $notes) {
  if ("$($n.Fm['type'])" -eq "gta-missable" -and -not (Get-Bool $n.Fm["retired"]) -and -not (Get-Bool $n.Fm["grab"]) -and ("$($n.Fm['missable'])" -eq "false" -or "$($n.Fm['tracker'])" -eq "false")) { $hid = Get-Id $n.Fm["id"]; if ($hid) { $hiddenIds[$hid] = $true } }
}
# Every item's name, hidden ones included, so an event can list everything it gives (owner's call, 2026-12-05).
$itemNames = @{}; $itemKinds = @{}
foreach ($n in $notes) { if ("$($n.Fm['type'])" -eq "gta-missable" -and -not (Get-Bool $n.Fm["retired"])) { $iid = Get-Id $n.Fm["id"]; if ($iid) { $itemNames[$iid] = $(if ($n.Fm["name"]) { Get-Text $n.Fm["name"] } else { Get-Text $n.H1 }); $itemKinds[$iid] = Get-Text $n.Fm["kind"] } } }
function Remove-Hidden($list) {
  $out = New-Object System.Collections.ArrayList
  foreach ($x in $list) { if (-not $hiddenIds.ContainsKey($x)) { [void]$out.Add($x) } }
  return , $out
}


foreach ($n in $notes) {
  $fm = $n.Fm
  $type = "$($fm['type'])"
  if ($type -notin @("gta-chapter", "gta-mission", "gta-missable", "gta-decision", "gta-encounter")) { continue }
  if (Get-Bool $fm["retired"]) { continue }
  if ($type -eq "gta-missable" -and $hiddenIds.ContainsKey((Get-Id $fm["id"]))) { continue }
  $id = Get-Id $fm["id"]
  $file = [IO.Path]::GetFileNameWithoutExtension($n.Path)
  $rel = $n.Path.Substring($VaultProject.Length).TrimStart('\')
  if (-not $id -or $id -cmatch 'NN|-$') { Add-Err "$rel`: id is missing or still a template placeholder"; continue }
  if ($allIds.ContainsKey($id)) { Add-Err "Duplicate id '$id' in $rel and $($where[$id])"; continue }
  $allIds[$id] = $type; $where[$id] = $rel
  if ($type -ne "gta-chapter" -and $file -ne $id) { Add-Warn "$rel`: file name doesn't match id '$id'" }

  $name = Get-Text $fm["name"]; if (-not $name) { $name = Get-Text $n.H1 }
  $common = [ordered]@{ spoiler = (Get-Text $fm["spoiler"]); verified = (Get-Bool $fm["verified"]); sources = (Get-List $fm["sources"]) }
  $notes_ = Get-Section $n "Notes"

  switch ($type) {
    "gta-chapter" {
      $rec = [ordered]@{ id = $id; name = $name; order = $fm["order"]
        summary = (Get-Section $n "Summary"); intro = (Get-Section $n "Intro"); transition = (Get-Section $n "Transition"); notes = $notes_ }
      foreach ($k in $common.Keys) { $rec[$k] = $common[$k] }
      [void]$chapters.Add((Compress-Record $rec))
    }
    "gta-mission" {
      $rec = [ordered]@{ id = $id; name = $name; chapter = (Get-Id $fm["chapter"]); order = $fm["order"]
        kind = (Get-Text $fm["kind"]); requires = (Get-IdList $fm["requires"]); protagonist = (Get-Text $fm["protagonist"])
        point_of_no_return = (Get-Bool $fm["point_of_no_return"]); pnr_note = (Get-Section $n "Point of No Return")
        replayable = (Get-Text $fm["replayable"]); summary = (Get-Section $n "Summary"); notes = $notes_ }
      $op = New-Point $fm "opens"; $cl = New-Point $fm "closes"
      if (Get-Bool $fm["missable"]) { $missableMissions[$id] = $rel }
      if ($op.Count) { $rec.opens = $op }
      if ($cl.Count) { $rec.closes = $cl }
      foreach ($k in $common.Keys) { $rec[$k] = $common[$k] }
      [void]$missions.Add((Compress-Record $rec))
    }
    "gta-missable" {
      $rec = [ordered]@{ id = $id; name = $name; clue = (Get-Text $fm["clue"]); for_mission = (Get-Id $fm["for_mission"]); kind = (Get-Text $fm["kind"]); tracking = (Get-Text $fm["tracking"]); start = (Get-Text $fm["start"])
        severity = (Get-Text $fm["severity"]); protagonist = (Get-Text $fm["protagonist"])
        opens = (New-Point $fm "opens"); closes = (New-Point $fm "closes")
        hint = (Get-Text $fm["hint"]); trigger = (Get-Text $fm["trigger"]); trigger_hint = (Get-Text $fm["trigger_hint"])
        response = (Get-Text $fm["response"]); time_limit = (Get-Text $fm["time_limit"]); completion = (Get-Text $fm["completion"])
        location = (Get-Text $fm["location"]); region = (Get-IdList $fm["region"]); requires = (Remove-Hidden (Get-IdList $fm["requires"])); reward = (Get-Text $fm["reward"])
        garage = (Get-Text $fm["garage"]); lost_on = (Get-Text $fm["lost_on"]); grab = $(if (Get-Bool $fm["grab"]) { $true } else { $null }); what = (Get-Section $n "What"); how = (Get-Section $n "How"); notes = $notes_ }
      foreach ($k in $common.Keys) { $rec[$k] = $common[$k] }
      [void]$missables.Add((Compress-Record $rec))
    }
    "gta-decision" {
      $choices = New-Object System.Collections.ArrayList
      $table = $n.Sections["choices"]
      if ($table) {
        $headers = $null
        foreach ($line in ($table -split "`n")) {
          $t = $line.Trim()
          if (-not $t.StartsWith("|")) { continue }
          $cells = @($t.Trim('|').Split('|') | ForEach-Object { $_.Trim() })
          if (-not $headers) { $headers = @($cells | ForEach-Object { $_.ToLowerInvariant() }); continue }
          if ($cells[0] -match '^:?-{3,}') { continue }
          $row = @{}
          for ($i = 0; $i -lt $headers.Count; $i++) { $row[$headers[$i]] = if ($i -lt $cells.Count) { $cells[$i] } else { "" } }
          $cid = Get-Id $row["id"]
          if (-not $cid -or $cid -match '^d-\.' ) { continue }
          [void]$choices.Add((Compress-Record ([ordered]@{
            id = $cid; label = (Get-Text $row["label"]); outcome = (Get-Text $row["outcome"])
            gains = (Get-Text $row["gains"]); loses = (Get-Text $row["loses"])
            unlocks = (Remove-Hidden (Get-IdList $row["unlocks"])); locks = (Remove-Hidden (Get-IdList $row["locks"])) })))
        }
      }
      $rec = [ordered]@{ id = $id; name = $name; clue = (Get-Text $fm["clue"]); mission = (Get-Id $fm["mission"]); chapter = (Get-Id $fm["chapter"])
        protagonist = (Get-Text $fm["protagonist"]); moment = (Get-Text $fm["moment"]); hint = (Get-Text $fm["hint"])
        trigger = (Get-Text $fm["trigger"]); trigger_hint = (Get-Text $fm["trigger_hint"]); time_limit = (Get-Text $fm["time_limit"])
        kind = (Get-Text $fm["kind"]); timed = (Get-Bool $fm["timed"]); impact = (Get-Text $fm["impact"]); affects = (Get-List $fm["affects"])
        consequence_at = (Get-Id $fm["consequence_at"]); reversible = (Get-Text $fm["reversible"])
        situation = (Get-Section $n "Situation"); choices = $choices; recommended = (Get-Id $fm["recommended"])
        recommendation = (Get-Section $n "Recommendation"); notes = $notes_ }
      foreach ($k in $common.Keys) { $rec[$k] = $common[$k] }
      [void]$decisions.Add((Compress-Record $rec))
    }
    "gta-encounter" {
      # One-time events show on the site as experiences in their own right (owner's call, 2026-12-05).
      # Rewards list every item the event gives, by name; `tracked` says the item has its own card.
      $rw = New-Object System.Collections.ArrayList
      foreach ($r in (Get-IdList $fm["rewards"])) {
        if (-not $itemNames.ContainsKey($r)) { Add-Err "$rel`: rewards '$r' isn't an item record"; continue }
        [void]$rw.Add([ordered]@{ id = $r; name = $itemNames[$r]; kind = $itemKinds[$r]; tracked = (-not $hiddenIds.ContainsKey($r)) })
      }
      $rec = [ordered]@{ id = $id; name = $name; clue = (Get-Text $fm["clue"]); kind = (Get-Text $fm["kind"]); missable = (Get-Bool $fm["missable"])
        trigger = (Get-Text $fm["trigger"]); trigger_hint = (Get-Text $fm["trigger_hint"]); leads_to = (Get-Id $fm["leads_to"]); rewards = $rw
        recurs = (Get-Text $fm["recurs"]); protagonist = (Get-Text $fm["protagonist"]); chapter = (Get-Id $fm["opens_chapter"]); opens_note = (Get-Text $fm["opens_note"])
        time_note = (Get-Text $fm["time_note"]); location = (Get-Text $fm["location"]); region = (Get-IdList $fm["region"]); fail_note = (Get-Text $fm["fail_note"])
        what = (Get-Section $n "What"); how = (Get-Section $n "How"); notes = $notes_ }
      if (-not $rw.Count) { $rec.Remove("rewards") }
      foreach ($k in $common.Keys) { $rec[$k] = $common[$k] }
      [void]$events.Add((Compress-Record $rec))
    }
  }
}

# ---------------------------------------------------------------- validate

$chapterIds = @{}; foreach ($c in $chapters) { $chapterIds[$c.id] = $c }
$missionIds = @{}; foreach ($m in $missions) { $missionIds[$m.id] = $m }
$itemIds = @{}; foreach ($i in $missables) { $itemIds[$i.id] = $i }

foreach ($c in $chapters) {
  $w = "chapter $($c.id)"
  Test-Required $c @("name", "order", "spoiler") $w
  Test-Enum $c "spoiler" "spoiler" $w
}

foreach ($m in $missions) {
  $w = "mission $($m.id)"
  Test-Required $m @("name", "chapter", "order", "kind", "protagonist", "spoiler") $w
  Test-Enum $m "kind" "missionKind" $w; Test-Enum $m "protagonist" "protagonist" $w
  Test-Enum $m "replayable" "replayable" $w; Test-Enum $m "spoiler" "spoiler" $w
  if ($m.chapter -and -not $chapterIds.ContainsKey($m.chapter)) { Add-Err "$w`: chapter '$($m.chapter)' doesn't exist" }
  foreach ($r in $m.requires) { if (-not $missionIds.ContainsKey($r)) { Add-Err "$w`: requires unknown mission '$r'" } }
  if ($m.sources.Count -eq 0) { Add-Warn "$w`: no sources" }
}

function Resolve-Point($p, [string]$w, [string]$label) {
  if (-not $p -or -not $p.Contains("mission")) { if ($p -and $p.Contains("chapter") -and -not $chapterIds.ContainsKey($p.chapter)) { Add-Err "$w`: $label chapter '$($p.chapter)' doesn't exist" }; return }
  $mid = $p.mission
  if (-not $missionIds.ContainsKey($mid)) { Add-Err "$w`: $label mission '$mid' doesn't exist"; return }
  $real = $missionIds[$mid].chapter
  if ($p.Contains("chapter") -and $p.chapter -ne $real) { Add-Warn "$w`: $label chapter '$($p.chapter)' doesn't match $mid's chapter '$real' (using '$real')" }
  $p.chapter = $real
  Test-Enum $p "when" "when" "$w ($label)"
}

foreach ($i in $missables) {
  $w = "missable $($i.id)"
  Test-Required $i @("name", "kind", "tracking", "severity", "protagonist", "what", "how", "spoiler") $w
  Test-Enum $i "kind" "itemKind" $w; Test-Enum $i "tracking" "tracking" $w; Test-Enum $i "severity" "severity" $w
  Test-Enum $i "protagonist" "protagonist" $w; Test-Enum $i "trigger" "trigger" $w; Test-Enum $i "completion" "completion" $w
  Test-Enum $i "spoiler" "spoiler" $w; Test-Enum $i "garage" "garage" $w; Test-Enum $i "lost_on" "lostOn" $w
  # The app's Passed/Failed selector keeps its own done state, which a for_mission record hands to its mission.
  if ($i.lost_on -and $i.for_mission) { Add-Err "$w`: lost_on can't be used with for_mission" }
  # Easy grabs are never missable, so they never expire and carry no warning (owner's call, 2026-12-15).
  if ($i.grab -and $i.severity -ne "soft") { Add-Warn "$w`: grab items should be severity soft (they can't be lost)" }
  if ($i.grab -and ($i.for_mission -or $i.lost_on)) { Add-Err "$w`: grab can't be used with for_mission or lost_on" }
  # start says how it begins; the app sections To Do by it (owner's call, 2026-12-09).
  Test-Enum $i "start" "start" $w; Test-Enum $i "region" "region" $w
  if (-not $i.start) { Add-Warn "$w`: no start (wild, contact, you or mission)" }
  elseif ($i.start -eq "wild" -and -not $i.region) { Add-Warn "$w`: found in the world but no region, so it shows whatever region you pick" }
  $isIn = $i.opens -and $i.closes -and $i.opens.mission -and ($i.opens.mission -eq $i.closes.mission)
  if ($i.start -and (($i.start -eq "mission") -ne [bool]$isIn)) { Add-Warn "$w`: start '$($i.start)' doesn't match its window (in-mission items open and close at the same mission)" }
  if ($i.start -and (($i.tracking -eq "lookout") -ne ($i.start -in @("wild", "contact")))) { Add-Warn "$w`: tracking '$($i.tracking)' doesn't match start '$($i.start)' (lookouts are wild or contact)" }
  Resolve-Point $i.opens $w "opens"
  Resolve-Point $i.closes $w "closes"
  foreach ($r in $i.requires) { if (-not $itemIds.ContainsKey($r)) { Add-Err "$w`: requires unknown missable '$r'" } }
  if ($i.tracking -eq "lookout" -and -not $i.response) { Add-Warn "$w`: lookout without a response" }
  if ($i.for_mission) {
    $fmid = $i.for_mission
    if (-not $missionIds.ContainsKey($fmid)) { Add-Err "$w`: for_mission '$fmid' doesn't exist" }
    elseif (-not $missableMissions.ContainsKey($fmid)) { Add-Err "$w`: for_mission '$fmid' isn't marked missable: true" }
    else {
      $mc = $missionIds[$fmid].closes; $ic = $i.closes
      $same = ($mc.mission -eq $ic.mission) -and ($mc.when -eq $ic.when) -and ($mc.mission -or $mc.chapter -eq $ic.chapter)
      if (-not $same) { Add-Warn "$w`: closing point doesn't match its mission $fmid" }
    }
  }
  if ($i.sources.Count -eq 0) { Add-Warn "$w`: no sources" }
}

# A mission marked missable: true needs exactly one ms- record pointing back at it with for_mission:
# the app only warns through ms- records, so without one the mission shows as an ordinary side mission.
$linked = @{}
foreach ($i in $missables) { if ($i.for_mission) { if ($linked.ContainsKey($i.for_mission)) { Add-Err "missable $($i.id): $($i.for_mission) already has a warning record ($($linked[$i.for_mission]))" } else { $linked[$i.for_mission] = $i.id } } }
foreach ($mid in $missableMissions.Keys) {
  if (-not $linked.ContainsKey($mid)) { Add-Err "mission $mid`: marked missable: true but no ms- record has for_mission: $mid, so the site won't warn about it" }
}

foreach ($d in $decisions) {
  $w = "decision $($d.id)"
  Test-Required $d @("name", "chapter", "protagonist", "moment", "kind", "impact", "reversible", "situation", "spoiler") $w
  Test-Enum $d "kind" "decisionKind" $w; Test-Enum $d "impact" "impact" $w; Test-Enum $d "affects" "affects" $w
  Test-Enum $d "reversible" "reversible" $w; Test-Enum $d "protagonist" "protagonist" $w; Test-Enum $d "trigger" "trigger" $w
  Test-Enum $d "spoiler" "spoiler" $w
  if ($d.mission) {
    if (-not $missionIds.ContainsKey($d.mission)) { Add-Err "$w`: mission '$($d.mission)' doesn't exist" }
    elseif ($d.chapter -ne $missionIds[$d.mission].chapter) { Add-Warn "$w`: chapter doesn't match its mission's chapter (using the mission's)"; $d.chapter = $missionIds[$d.mission].chapter }
  }
  if ($d.chapter -and -not $chapterIds.ContainsKey($d.chapter)) { Add-Err "$w`: chapter '$($d.chapter)' doesn't exist" }
  if ($d.consequence_at -and -not $missionIds.ContainsKey($d.consequence_at)) { Add-Err "$w`: consequence_at mission '$($d.consequence_at)' doesn't exist" }
  if ($d.choices.Count -lt 2) { Add-Warn "$w`: fewer than two choices" }
  $choiceIds = @($d.choices | ForEach-Object { $_.id })
  foreach ($c in $d.choices) {
    if (-not $c.id.StartsWith("$($d.id).")) { Add-Warn "$w`: choice id '$($c.id)' should start with '$($d.id).'" }
    foreach ($x in @($c.unlocks) + @($c.locks)) { if ($x -and -not $itemIds.ContainsKey($x)) { Add-Err "$w`: choice $($c.id) points at unknown missable '$x'" } }
  }
  if ($d.recommended -and $choiceIds -notcontains $d.recommended) { Add-Err "$w`: recommended '$($d.recommended)' isn't one of its choices" }
  if ($d.sources.Count -eq 0) { Add-Warn "$w`: no sources" }
}

foreach ($e in $events) {
  $w = "event $($e.id)"
  Test-Required $e @("name", "kind", "spoiler") $w
  Test-Enum $e "spoiler" "spoiler" $w; Test-Enum $e "protagonist" "protagonist" $w; Test-Enum $e "trigger" "trigger" $w; Test-Enum $e "region" "region" $w
  if ($e.chapter -and -not $chapterIds.ContainsKey($e.chapter)) { Add-Err "$w`: opens_chapter '$($e.chapter)' doesn't exist" }
  if ($e.leads_to -and -not $missionIds.ContainsKey($e.leads_to)) { Add-Err "$w`: leads_to mission '$($e.leads_to)' doesn't exist" }
}

# ---------------------------------------------------------------- report + write

$chapters = @($chapters | Sort-Object { [int]$_.order })
$chOrder = @{}; foreach ($c in $chapters) { $chOrder[$c.id] = [int]$c.order }
$missions = @($missions | Sort-Object { $chOrder[$_.chapter] }, { [int]$_.order })
$missables = @($missables | Sort-Object { $_.id })
$decisions = @($decisions | Sort-Object { $_.id })
$events = @($events | Sort-Object { $_.name })

Write-Host ("Read {0} chapters, {1} missions, {2} missables, {3} decisions, {4} events" -f $chapters.Count, $missions.Count, $missables.Count, $decisions.Count, $events.Count)
if ($hiddenIds.Count) { Write-Host ("  left out: {0} items marked missable: false (vault only)" -f $hiddenIds.Count) }
Write-Host ("  verified: {0}/{1} missables, {2}/{3} decisions" -f @($missables | Where-Object { $_.verified }).Count, $missables.Count, @($decisions | Where-Object { $_.verified }).Count, $decisions.Count)
# Review status (vault only, never exported): a record whose `reviewed` date is blank or older than
# the newest entry in the Data Spec's own Changelog may not match the current model yet. An entry
# marked "No review needed." (an optional field old records can do without) doesn't count.
$specPath = Join-Path $VaultProject "GTA 6 Data Spec.md"
if (Test-Path $specPath) {
  $specText = [IO.File]::ReadAllText($specPath)
  $cl = $specText.IndexOf("`n## Changelog")
  $m_ = if ($cl -ge 0) { @([regex]::Matches($specText.Substring($cl), '(?m)^- (\d{4}-\d{2}-\d{2}).*$') | Where-Object { $_.Value -notmatch 'No review needed\.' })[0] } else { $null }
  if ($m_ -and $m_.Success) {
    $modelDate = $m_.Groups[1].Value
    $due = @{}; $total = 0
    foreach ($n in $notes) {
      $t = "$($n.Fm['type'])"; if ($t -notlike "gta-*" -or (Get-Bool $n.Fm["retired"])) { continue }
      $total++
      $r = "$($n.Fm['reviewed'])"
      if (-not $r -or $r -lt $modelDate) { $k = $t.Substring(4); $due[$k] = 1 + [int]$due[$k] }
    }
    $dueCount = 0; foreach ($v in $due.Values) { $dueCount += $v }
    $parts = ($due.Keys | Sort-Object | ForEach-Object { "$_ $($due[$_])" }) -join ", "
    if ($dueCount) { Write-Host ("  review due: {0}/{1} records not reviewed since the last model change ({2}): {3}" -f $dueCount, $total, $modelDate, $parts) }
    else { Write-Host ("  reviewed: all {0} records are current with the model ({1})" -f $total, $modelDate) }
  }
}
if ($script:Warnings.Count) { Write-Host "`nWarnings ($($script:Warnings.Count)):" -ForegroundColor Yellow; $script:Warnings | ForEach-Object { Write-Host "  - $_" -ForegroundColor Yellow } }
if ($script:Errors.Count) { Write-Host "`nErrors ($($script:Errors.Count)):" -ForegroundColor Red; $script:Errors | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red } }

# Size budget. The data ships pretty-printed and untrimmed until guide.js passes this (Key Decisions,
# 2026-12-05, in content/GTA 6 Missables.md). Past it, compress the JSON and drop fields the app never shows.
$SizeBudget = 2MB
function Test-DataSize([string]$path) {
  if (-not (Test-Path $path)) { return }
  $n = (Get-Item $path).Length
  if ($n -gt $SizeBudget) { Write-Host ("`nguide.js is {0:N1} MB, over the {1} MB budget. Time to shrink it: see Key Decisions (2026-12-05) in the hub." -f ($n / 1MB), ($SizeBudget / 1MB)) -ForegroundColor Yellow }
}
if ($CheckOnly) { Test-DataSize (Join-Path $OutDir "guide.js") }

if ($CheckOnly) { Write-Host "`nCheck only. Nothing written."; exit ([int]($script:Errors.Count -gt 0)) }
if ($script:Errors.Count -and -not $Force) { Write-Host "`nNot written: fix the errors above, or rerun with -Force." -ForegroundColor Red; exit 1 }

$doc = [ordered]@{
  schema_version = 1
  generated      = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ss")
  chapters       = $chapters
  missions       = $missions
  missables      = $missables
  decisions      = $decisions
  events         = $events
}
$json = ConvertTo-Json -InputObject $doc -Depth 12
# PowerShell 5.1 escapes some characters as \u00XX; that's valid JSON, so leave it.

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }
$utf8 = New-Object System.Text.UTF8Encoding($false)

# If nothing but the timestamp changed, leave both files alone, so a publish with no real
# changes doesn't create a commit.
$jsonPath = Join-Path $OutDir "guide.json"
$stampRx = '"generated":\s*"[^"]*"'
if ((Test-Path $jsonPath) -and (([regex]::Replace([IO.File]::ReadAllText($jsonPath), $stampRx, '') -replace '\r', '') -ceq (([regex]::Replace($json, $stampRx, '')) -replace '\r', ''))) {
  Write-Host "`nNo data changes. $jsonPath and guide.js left as they are." -ForegroundColor Green
  exit 0
}

[IO.File]::WriteAllText((Join-Path $OutDir "guide.json"), $json, $utf8)
$js = "// GENERATED by tools/export-vault.ps1 from the Obsidian vault. Don't edit by hand.`n" +
      "// Schema v1, see the vault note `"GTA 6 Data Spec`".`n" +
      "window.GUIDE_DATA = $json;`n"
[IO.File]::WriteAllText((Join-Path $OutDir "guide.js"), $js, $utf8)
Write-Host "`nWrote $(Join-Path $OutDir 'guide.json') and guide.js" -ForegroundColor Green
Test-DataSize (Join-Path $OutDir "guide.js")
