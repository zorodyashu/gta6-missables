<#
.SYNOPSIS
  Exports content/ to data/, commits the notes and the data, marks the changelog's
  pending rows with that commit, and pushes both commits in one push.

.DESCRIPTION
  1. Runs export-vault.ps1 (stops if it reports errors).
  2. Commits content/ and data/ (never code, so code changes are committed on their own).
  3. In content/GTA 6 Changelog.md, every table row whose last cell is "pending" gets that
     cell replaced with "<check> <date> <commit>", committed as a small follow-up commit.
  4. Pushes once. One push means one GitHub Pages build; two pushes seconds apart made the
     first build fail or get cancelled.

  If the push fails, the changelog commit is undone and its rows go back to "pending", so
  "pending" always means "not on GitHub yet".

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\publish.ps1 -Message "Verify Ch03 decisions"
#>
[CmdletBinding()]
param(
  [string]$Message = "Update guide data"
)

$ErrorActionPreference = "Stop"
$here = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
$repo = Split-Path $here -Parent
$content = Join-Path $repo "content"
$utf8 = New-Object System.Text.UTF8Encoding $false

function Invoke-Push {
  git push -q
  if ($LASTEXITCODE) { throw "git push failed. Changelog left as pending." }
  $ahead = git rev-list --count "@{u}..HEAD"
  if ([int]$ahead -ne 0) { throw "HEAD isn't on origin yet. Changelog left as pending." }
}

# 1. Export
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $here "export-vault.ps1")
if ($LASTEXITCODE) { Write-Error "Export failed. Nothing published."; exit 1 }

Push-Location $repo
try {
  # 2. Commit and push content/ and data/
  # If the data changed, bump its ?v= tag in index.html so browsers don't keep a cached copy.
  git diff --quiet -- data
  if ($LASTEXITCODE -ne 0) {
    $indexPath = Join-Path $repo "index.html"
    $html = [IO.File]::ReadAllText($indexPath)
    $html = [regex]::Replace($html, 'data/guide\.js\?v=[^"]*', ('data/guide.js?v=' + (Get-Date -Format 'yyyyMMddHHmm')))
    [IO.File]::WriteAllText($indexPath, $html, $utf8)
    git add index.html
  }
  git add content data
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) {
    git commit -q -m $Message
    if ($LASTEXITCODE) { throw "git commit failed" }
  } else {
    Write-Output "No content or data changes to commit."
  }
  $sha = (git rev-parse --short HEAD).Trim()

  # 3. Mark the changelog and commit that edit (not pushed yet)
  $log = Join-Path $content "GTA 6 Changelog.md"
  $count = 0
  if (Test-Path $log) {
    $check = [char]::ConvertFromUtf32(0x2705)
    $stamp = "$check $(Get-Date -Format 'yyyy-MM-dd') $sha"
    $text = [IO.File]::ReadAllText($log)
    $rx = '(?m)^(\|.*\|\s*)pending(\s*\|)([ \t]*\r?)$'
    $count = ([regex]::Matches($text, $rx)).Count
    if ($count) {
      [IO.File]::WriteAllText($log, [regex]::Replace($text, $rx, ('$1' + $stamp + '$2$3')), $utf8)
      git add -- $log
      git commit -q -m "Mark changelog: $count row(s) published in $sha"
      if ($LASTEXITCODE) { throw "git commit of the changelog failed" }
    }
  }

  # 4. One push for both commits, so GitHub Pages runs one build
  try {
    Invoke-Push
  } catch {
    if ($count) {
      # Undo only the changelog commit (index back one commit; other files untouched) and restore "pending".
      git reset -q HEAD~1
      [IO.File]::WriteAllText($log, $text, $utf8)
    }
    throw
  }
  Write-Output "Published $sha. Marked $count changelog row(s) as on GitHub."
} finally { Pop-Location }
