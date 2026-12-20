# Execute only on an authorized disposable Windows endpoint, not on the host.
param([switch]$Prepare)
$ErrorActionPreference = 'Stop'
$root = 'C:\DOMSKY-FIM'
if ($Prepare) {
  New-Item -ItemType Directory -Path $root -Force | Out-Null
  Write-Host "Prepared $root. Configure realtime FIM and wait for initial scan."
  exit 0
}
if (!(Test-Path -LiteralPath $root -PathType Container)) {throw 'Use -Prepare first.'}
if ((Get-Service -Name WazuhSvc).Status -ne 'Running') {throw 'Wazuh agent is not running.'}
$id = [guid]::NewGuid().ToString('N')
$name = "domsky-fim-$id.txt"
$file = Join-Path $root $name
$steps = @()
function TimeUtc { (Get-Date).ToUniversalTime().ToString('o') }
function Add-Step($action,$hash) {
  $script:steps += [ordered]@{action=$action;at=(TimeUtc);sha256=$hash}
}
$stream = [System.IO.File]::Open($file, [System.IO.FileMode]::CreateNew)
try {
  $bytes = [System.Text.Encoding]::ASCII.GetBytes("DOMSKY authorized benign test $id")
  $stream.Write($bytes, 0, $bytes.Length)
} finally { $stream.Dispose() }
Add-Step 'created' (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant()
Start-Sleep -Seconds 15
Add-Content -LiteralPath $file -Value 'Second benign revision' -Encoding ASCII
Add-Step 'modified' (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant()
Start-Sleep -Seconds 15
Remove-Item -LiteralPath $file
Add-Step 'deleted' $null
$manifest = [ordered]@{schema='domsky-fim-v1';marker=$name;operations=$steps}
$out = Join-Path (Get-Location) "domsky-probe-$id.json"
$manifest | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $out -Encoding UTF8
Write-Host "Marker: $name"
Write-Host "Manifest: $out"
Write-Host 'Wait for dashboard findings and export only matching entries locally. This manifest alone does not prove Wazuh detected anything.'
