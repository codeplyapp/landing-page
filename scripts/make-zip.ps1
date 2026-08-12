# ==============================================================================
# Buat paket ZIP template untuk dijual (exclude semua milik penjual).
# Jalankan: .\scripts\make-zip.ps1
# Hasil:    <repo-root>\dist\portofolio-landing-page-<versi>.zip
# ==============================================================================

param(
    [string]$Version = "1.0.0"
)

$ErrorActionPreference = "Stop"

$root = Split-Path $PSScriptRoot -Parent
$outDir = Join-Path $root "dist"
$stage = Join-Path $env:TEMP "portofolio-template-zip-stage"
$zip = Join-Path $outDir "portofolio-landing-page-$Version.zip"

# --- Bersihkan area kerja ----------------------------------------------------
if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
New-Item -ItemType Directory -Path $stage | Out-Null

# --- Salin seluruh isi repo, kecuali yang tidak pernah masuk paket -----------
$neverCopy = @(".git", ".next", "node_modules", ".agents", "dist")
Get-ChildItem -LiteralPath $root -Force | Where-Object {
    $_.Name -notin $neverCopy
} | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $stage $_.Name) -Recurse -Force
}

# --- Hapus milik penjual dari dalam paket -------------------------------------
$removeFiles = @(
    "AGENTS.md",
    "CLAUDE.md",
    "SALES.md",
    "config\sales.ts",
    "tsconfig.tsbuildinfo"
)
foreach ($name in $removeFiles) {
    $p = Join-Path $stage $name
    if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Recurse -Force }
}

# Halaman jualan (app/template) dan skrip penjual (scripts) tidak ikut dijual
$removeDirs = @("app\template", "scripts", ".github")
foreach ($name in $removeDirs) {
    $p = Join-Path $stage $name
    if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Recurse -Force }
}

# --- Kompresi ----------------------------------------------------------------
if (-not (Test-Path -LiteralPath $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }
if (Test-Path -LiteralPath $zip) { Remove-Item -LiteralPath $zip -Force }
Compress-Archive -Path (Join-Path $stage "*") -DestinationPath $zip -CompressionLevel Optimal

Write-Host ""
Write-Host "ZIP siap diunggah ke Lynk.id:"
Write-Host "  $zip"
Write-Host ""

# --- Bersihkan stage ----------------------------------------------------------
Remove-Item -LiteralPath $stage -Recurse -Force
