#Requires -Version 5.1
<#
.SYNOPSIS
  Builds Iran Negasht and packages the competition submission ZIP.

.DESCRIPTION
  Runs the unit tests and production build, stages the source, built site,
  documentation and any supplied student items (form 1, film, certificate,
  database) in a folder named with the team leader's national code, then
  creates <NationalCode>.zip. Refuses to create a package when required
  items are missing unless -AllowIncomplete is given (draft only).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\package-submission.ps1 `
    -NationalCode 0012345678 `
    -Film D:\competition\irannegasht-film.mp4 `
    -Certificate D:\competition\certificate.jpg `
    -Form1 D:\competition\form1.pdf `
    -DatabaseDir C:\path\to\server
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$NationalCode,

  [string]$Film = "",
  [string]$Certificate = "",
  [string]$Form1 = "",
  [string]$DatabaseDir = "",
  [string]$OutputRoot = "",

  [switch]$AllowIncomplete,
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot

function ConvertTo-LatinDigits {
  param([string]$Value)
  $builder = New-Object System.Text.StringBuilder
  foreach ($ch in $Value.ToCharArray()) {
    $n = [int]$ch
    if ($n -ge 0x06F0 -and $n -le 0x06F9) { [void]$builder.Append([char](48 + ($n - 0x06F0))) }
    elseif ($n -ge 0x0660 -and $n -le 0x0669) { [void]$builder.Append([char](48 + ($n - 0x0660))) }
    elseif ($n -ge 48 -and $n -le 57) { [void]$builder.Append($ch) }
  }
  return $builder.ToString()
}

function Resolve-ProvidedPath {
  param([string]$Value, [string]$Label)
  if ([string]::IsNullOrWhiteSpace($Value)) { return $null }
  if (-not (Test-Path -LiteralPath $Value)) {
    throw "$Label was not found: $Value"
  }
  return (Resolve-Path -LiteralPath $Value).Path
}

function Invoke-Robocopy {
  param([string[]]$Arguments, [string]$Label)
  & robocopy @Arguments | Out-Null
  $code = $LASTEXITCODE
  $global:LASTEXITCODE = 0
  if ($code -ge 8) { throw "robocopy failed for $Label (exit code $code)." }
}

Write-Host ""
Write-Host "Iran Negasht submission packager" -ForegroundColor Cyan
Write-Host "Project: $projectRoot"

$code = ConvertTo-LatinDigits $NationalCode.Trim()
if ($code -notmatch '^\d{10}$') {
  Write-Host "ERROR: -NationalCode must be the team leader's 10-digit national code (Persian or Latin digits)." -ForegroundColor Red
  exit 2
}

$filmPath = Resolve-ProvidedPath $Film "-Film"
$certificatePath = Resolve-ProvidedPath $Certificate "-Certificate"
$form1Path = Resolve-ProvidedPath $Form1 "-Form1"
$databasePath = Resolve-ProvidedPath $DatabaseDir "-DatabaseDir"

if ([string]::IsNullOrWhiteSpace($OutputRoot)) {
  $outRoot = Join-Path $projectRoot "submission"
} else {
  if (-not [System.IO.Path]::IsPathRooted($OutputRoot)) {
    $OutputRoot = Join-Path $projectRoot $OutputRoot
  }
  $outRoot = [System.IO.Path]::GetFullPath($OutputRoot)
}

$missing = @()
if (-not $form1Path) { $missing += "Form 1 (use -Form1)" }
if (-not $filmPath) { $missing += "Film MP4 (use -Film)" }
if (-not $certificatePath) { $missing += "Association membership certificate (use -Certificate)" }
if (-not $databasePath) { $missing += "Database folder with seed script (use -DatabaseDir)" }

if ($missing.Count -gt 0) {
  Write-Host ""
  Write-Host "Items not supplied:" -ForegroundColor Yellow
  foreach ($item in $missing) { Write-Host "  - $item" -ForegroundColor Yellow }
  if (-not $AllowIncomplete) {
    Write-Host ""
    Write-Host "No package was created because the submission would be incomplete." -ForegroundColor Red
    Write-Host "Supply every item above, or re-run with -AllowIncomplete to build a DRAFT package only." -ForegroundColor Red
    exit 1
  }
  Write-Host "Proceeding with -AllowIncomplete: this is a DRAFT package, not ready to submit." -ForegroundColor Yellow
}

if (-not $SkipBuild) {
  $npmCommand = Get-Command "npm.cmd" -ErrorAction SilentlyContinue
  if (-not $npmCommand) { $npmCommand = Get-Command "npm" -ErrorAction SilentlyContinue }
  if (-not $npmCommand) {
    Write-Host "ERROR: npm was not found. Install Node.js 20 or newer and reopen the terminal." -ForegroundColor Red
    exit 3
  }
  $npmExe = $npmCommand.Source
  $nodeCommand = Get-Command "node.exe" -ErrorAction SilentlyContinue
  if (-not $nodeCommand) { $nodeCommand = Get-Command "node" -ErrorAction SilentlyContinue }
  if ($nodeCommand) {
    Write-Host ("Node: " + (& $nodeCommand.Source --version))
  }

  Push-Location $projectRoot
  try {
    Write-Host ""
    Write-Host "Running unit tests (npm test)..." -ForegroundColor Cyan
    & $npmExe test
    if ($LASTEXITCODE -ne 0) { throw "npm test failed. Package not created." }

    Write-Host ""
    Write-Host "Building production site (npm run build)..." -ForegroundColor Cyan
    & $npmExe run build
    if ($LASTEXITCODE -ne 0) { throw "npm run build failed. Package not created." }
  } finally {
    Pop-Location
  }
}

$distPath = Join-Path $projectRoot "dist"
if (-not (Test-Path -LiteralPath (Join-Path $distPath "index.html"))) {
  Write-Host "ERROR: dist\index.html was not found. Run npm run build first or omit -SkipBuild." -ForegroundColor Red
  exit 4
}

if (-not (Test-Path -LiteralPath $outRoot)) {
  New-Item -ItemType Directory -Path $outRoot | Out-Null
}
$stage = Join-Path $outRoot $code
if (Test-Path -LiteralPath $stage) {
  Remove-Item -LiteralPath $stage -Recurse -Force
}
New-Item -ItemType Directory -Path $stage | Out-Null

Write-Host ""
Write-Host "Staging files in $stage" -ForegroundColor Cyan

# 1. Source code (without dependencies, builds, version control, or the output folder).
$sourceTarget = Join-Path $stage "01_source"
$excludeDirs = @(".git", "node_modules", "dist", "submission")
$rootFull = (Resolve-Path -LiteralPath $projectRoot).Path.TrimEnd("\") + "\"
$outFull = [System.IO.Path]::GetFullPath($outRoot)
if ($outFull.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
  $relativeOut = $outFull.Substring($rootFull.Length).TrimEnd("\")
  if ($relativeOut -and ($excludeDirs -notcontains $relativeOut)) { $excludeDirs += $relativeOut }
}
$sourceArgs = @($projectRoot, $sourceTarget, "/E", "/XD") + $excludeDirs + @("/XF", ".env.local", "*.log", "/NFL", "/NDL", "/NJH", "/NJS", "/NP", "/R:2", "/W:1")
Invoke-Robocopy -Arguments $sourceArgs -Label "source code"

# 2. Built site.
$siteTarget = Join-Path $stage "02_built-site"
Invoke-Robocopy -Arguments @($distPath, $siteTarget, "/E", "/NFL", "/NDL", "/NJH", "/NJS", "/NP", "/R:2", "/W:1") -Label "built site"

# 3. Documentation, gathered at the top of the package for easy reading.
$docsTarget = Join-Path $stage "04_docs"
New-Item -ItemType Directory -Path $docsTarget | Out-Null
Invoke-Robocopy -Arguments @((Join-Path $projectRoot "docs"), (Join-Path $docsTarget "docs"), "/E", "/NFL", "/NDL", "/NJH", "/NJS", "/NP", "/R:2", "/W:1") -Label "docs"
$topDocs = @("INSTALL.md", "README.md", "THIRD-PARTY.md", ".env.example")
foreach ($name in $topDocs) {
  $file = Join-Path $projectRoot $name
  if (Test-Path -LiteralPath $file) { Copy-Item -LiteralPath $file -Destination (Join-Path $docsTarget $name) -Force }
}

# 4. Optional student-supplied items.
$included = @()
if ($form1Path) {
  $formTarget = Join-Path $stage "00_form1"
  New-Item -ItemType Directory -Path $formTarget | Out-Null
  Copy-Item -LiteralPath $form1Path -Destination $formTarget -Force
  $included += ("Form 1: " + (Split-Path -Leaf $form1Path))
}
if ($filmPath) {
  $filmTarget = Join-Path $stage "05_film"
  New-Item -ItemType Directory -Path $filmTarget | Out-Null
  Copy-Item -LiteralPath $filmPath -Destination $filmTarget -Force
  $included += ("Film: " + (Split-Path -Leaf $filmPath))
}
if ($certificatePath) {
  $certTarget = Join-Path $stage "06_certificate"
  New-Item -ItemType Directory -Path $certTarget | Out-Null
  Copy-Item -LiteralPath $certificatePath -Destination $certTarget -Force
  $included += ("Certificate: " + (Split-Path -Leaf $certificatePath))
}
if ($databasePath) {
  $dbTarget = Join-Path $stage "03_database"
  if ((Get-Item -LiteralPath $databasePath).PSIsContainer) {
    $dbArgs = @($databasePath, $dbTarget, "/E", "/XD", ".git", "node_modules", "__pycache__", ".venv", "venv", "/NFL", "/NDL", "/NJH", "/NJS", "/NP", "/R:2", "/W:1")
    Invoke-Robocopy -Arguments $dbArgs -Label "database folder"
  } else {
    New-Item -ItemType Directory -Path $dbTarget | Out-Null
    Copy-Item -LiteralPath $databasePath -Destination $dbTarget -Force
  }
  $included += ("Database folder: " + (Split-Path -Leaf $databasePath))
}

# 5. Judge-facing index.
$stamp = (Get-Date).ToUniversalTime().ToString("yyyy-MM-dd HH:mm 'UTC'")
$lines = @()
$lines += "Iran Negasht - competition submission package"
$lines += "Built: $stamp"
$lines += "Site: https://irannegasht.ir"
$lines += "Source repository: https://github.com/tajtaha/pars"
$lines += "Team leader national code (ZIP name): $code"
$lines += ""
$lines += "CONTENTS"
$lines += "  00_form1/       Completed official Form 1 (student item)"
$lines += "  01_source/      Complete source code (run 'npm install' then 'npm run dev')"
$lines += "  02_built-site/  Ready-to-serve static build (contents of dist/)"
$lines += "  03_database/    Database file and seed/creation script (server phase)"
$lines += "  04_docs/        INSTALL.md, README.md, THIRD-PARTY.md, .env.example and docs/"
$lines += "  05_film/        Final film (MP4 / H.264, 1280x720, 25 fps, 10-15 min, 60-90 MB)"
$lines += "  06_certificate/ School association membership certificate"
$lines += ""
$lines += "WHERE TO START"
$lines += "  Read 04_docs/INSTALL.md for step-by-step installation with screenshots."
$lines += "  Read 04_docs/docs/judges.md for where each judging item can be found."
$lines += "  Read 04_docs/docs/verification.md for the checks that were run."
$lines += "  Read 04_docs/docs/ai-usage.md for the AI usage report."
$lines += "  Read 04_docs/docs/future-plan.md for the development and commercialisation plan."
$lines += ""
$lines += "SUPPLIED IN THIS PACKAGE"
if ($included.Count -eq 0) { $lines += "  (draft package: no student-supplied items were included)" }
foreach ($line in $included) { $lines += "  - $line" }
$lines += ""
$lines += "STILL MISSING (must be added before submission)"
if ($missing.Count -eq 0) { $lines += "  None." }
foreach ($line in $missing) { $lines += "  - $line" }
$lines += ""
$lines += "TECHNICAL NOTES"
$lines += "  - Static site built with React + Vite; no server is required to run 02_built-site."
$lines += "  - Contact form validates in the browser and opens the visitor's email app."
$lines += "  - Server contract (Python / PHP / ASP.NET + database) is in 04_docs/docs/backend-contract.md."
$lines += "  - Tests: npm test (34 unit tests). Build: npm run build (also writes dist/sw.js)."
$lines += "  - License and source notes: 04_docs/THIRD-PARTY.md and 04_docs/docs/audio-credits.md."
$readmePath = Join-Path $stage "README-for-judges.txt"
Set-Content -LiteralPath $readmePath -Value $lines -Encoding ASCII

# 6. Create the ZIP named with the national code.
$zipPath = Join-Path $outRoot ($code + ".zip")
if (Test-Path -LiteralPath $zipPath) { Remove-Item -LiteralPath $zipPath -Force }
Write-Host ""
Write-Host "Creating $zipPath ..." -ForegroundColor Cyan
Compress-Archive -Path (Join-Path $stage "*") -DestinationPath $zipPath -CompressionLevel Optimal -Force

$zipItem = Get-Item -LiteralPath $zipPath
$sizeMb = [math]::Round($zipItem.Length / 1MB, 1)
Write-Host ""
if ($missing.Count -eq 0) {
  Write-Host "DONE: $($zipItem.Name) ($sizeMb MB)" -ForegroundColor Green
  Write-Host "Staging folder kept at: $stage"
  Write-Host "Verify the checklist in docs/packaging.md before sending."
} else {
  Write-Host "DRAFT DONE: $($zipItem.Name) ($sizeMb MB)" -ForegroundColor Yellow
  Write-Host "This package is INCOMPLETE and must not be submitted as-is. Missing:"
  foreach ($item in $missing) { Write-Host "  - $item" -ForegroundColor Yellow }
  Write-Host "Staging folder kept at: $stage"
}
exit 0
