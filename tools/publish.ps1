<#
.SYNOPSIS
  Exports content/ to data/, commits the notes and the data, pushes, then marks the
  changelog's pending rows with the commit that published them.

.DESCRIPTION
  1. Runs export-vault.ps1 (stops if it reports errors).
  2. Commits content/ and data/ (never code, so code changes are committed on their own)
     and pushes to origin.
  3. In content/GTA 6 Changelog.md, every table row whose last cell is "pending" gets that
     cell replaced with "<check> <date> <commit>". That edit is committed and pushed as a
     small follow-up commit.

  Rows are only marked once the push has gone through, so "pending" always means "not on GitHub yet".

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

function Invoke-Push([string]$what) {
  git push -q
  if ($LASTEXITCODE) { throw "git push failed ($what). Changelog left as pending." }
  $ahead = git rev-list --count "@{u}..HEAD"
  if ([int]$ahead -ne 0) { throw "HEAD isn't on origin yet ($what). Changelog left as pending." }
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
  Invoke-Push "data"
  $sha = (git rev-parse --short HEAD).Trim()

  # 3. Mark the changelog, then commit and push that edit
  $log = Join-Path $content "GTA 6 Changelog.md"
  if (-not (Test-Path $log)) { Write-Output "Published $sha. (No changelog at $log.)"; exit 0 }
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
    Invoke-Push "changelog"
  }
  Write-Output "Published $sha. Marked $count changelog row(s) as on GitHub."
} finally { Pop-Location }
