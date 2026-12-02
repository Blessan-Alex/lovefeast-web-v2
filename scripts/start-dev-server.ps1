# Love Feast — local dev server (mirrors IIS clean URLs via dev-router.php)
$root = Split-Path -Parent $PSScriptRoot
$phpCandidates = @(
    (Join-Path $env:LOCALAPPDATA 'Programs\Laragon\bin\php\php-8.3.37-Win32-vs16-x64\php.exe'),
    'C:\laragon\bin\php\php-8.3.37-Win32-vs16-x64\php.exe'
)
$php = $phpCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $php) {
    $php = Get-Command php -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source
}
if (-not $php) {
    Write-Error "PHP not found. Install Laragon or add php to PATH."
    exit 1
}
Set-Location $root
Write-Host "Starting http://localhost:8080 (Ctrl+C to stop)"
Write-Host "Admin: http://localhost:8080/admin/login.php  user=admin  (password: see scripts/imp04 — default devpassword if hash unchanged)"
& $php -S localhost:8080 -t public scripts/dev-router.php