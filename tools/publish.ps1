<#
.SYNOPSIS
  Exports the vault data, commits data/ and pushes it, then marks the vault changelog's
  pending rows as published.

.DESCRIPTION
  1. Runs export-vault.ps1 (stops if it reports errors).
  2. Commits data/ (only data/, so code changes are never swept in) and pushes to origin.
  3. In the vault note "GTA 6 Changelog", every table row whose last cell is "pending" gets
     that cell replaced with "<check> <date> <commit>".

  Rows are only marked once the push has gone through, so "pending" always means "not on GitHub yet".

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\publish.ps1 -Message "Verify Ch03 decisions"
#>
[CmdletBinding()]
param(
  [string]$Message = "Update guide data",
  [string]$VaultProject
)

$ErrorActionPreference = "Stop"
$here = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
$repo = Split-Path $here -Parent

if (-not $VaultProject) { $VaultProject = $env:GTA6_VAULT_PROJECT }
if (-not $VaultProject) {
  $localFile = Join-Path $here "vault-path.local"
  if (Test-Path $localFile) { $VaultProject = (Get-Content $localFile -Encoding UTF8 -TotalCount 1).Trim() }
}
if (-not $VaultProject) { Write-Error "No vault folder. Pass -VaultProject, set GTA6_VAULT_PROJECT, or put the path in tools\vault-path.local."; exit 1 }

# 1. Export
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $here "export-vault.ps1") -VaultProject $VaultProject
if ($LASTEXITCODE) { Write-Error "Export failed. Nothing published."; exit 1 }

# 2. Commit and push data/
Push-Location $repo
try {
  # If the data changed, bump its ?v= tag in index.html so browsers don't keep a cached copy.
  git diff --quiet -- data
  if ($LASTEXITCODE -ne 0) {
    $indexPath = Join-Path $repo "index.html"
    $html = [IO.File]::ReadAllText($indexPath)
    $html = [regex]::Replace($html, 'data/guide\.js\?v=[^"]*', ('data/guide.js?v=' + (Get-Date -Format 'yyyyMMddHHmm')))
    [IO.File]::WriteAllText($indexPath, $html, (New-Object System.Text.UTF8Encoding $false))
    git add index.html
  }
  git add data
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) {
    git commit -q -m $Message
    if ($LASTEXITCODE) { throw "git commit failed" }
  } else {
    Write-Output "No data changes to commit."
  }
  git push -q
  if ($LASTEXITCODE) { throw "git push failed. Changelog left as pending." }
  $ahead = git rev-list --count "@{u}..HEAD"
  if ([int]$ahead -ne 0) { throw "HEAD isn't on origin yet. Changelog left as pending." }
  $sha = (git rev-parse --short HEAD).Trim()
} finally { Pop-Location }

# 3. Mark the changelog
$log = Join-Path $VaultProject "GTA 6 Changelog.md"
if (-not (Test-Path $log)) { Write-Output "Published $sha. (No changelog found at $log.)"; exit 0 }
$check = [char]::ConvertFromUtf32(0x2705)
$stamp = "$check $(Get-Date -Format 'yyyy-MM-dd') $sha"
$text = [IO.File]::ReadAllText($log)
$count = ([regex]::Matches($text, '(?m)^(\|.*\|\s*)pending(\s*\|)[ \t]*\r?$')).Count
$new = [regex]::Replace($text, '(?m)^(\|.*\|\s*)pending(\s*\|)([ \t]*\r?)$', ('$1' + $stamp + '$2$3'))
if ($count) { [IO.File]::WriteAllText($log, $new, (New-Object System.Text.UTF8Encoding $false)) }
Write-Output "Published $sha. Marked $count changelog row(s) as on GitHub."
