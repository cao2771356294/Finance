# 更新 nvstly/icons 本地静态索引脚本（PowerShell）
$ErrorActionPreference = "Stop"

$treeUrl = "https://api.github.com/repos/nvstly/icons/git/trees/main?recursive=1"
$headers = @{ "User-Agent" = "nvstly-icons-explorer"; "Accept" = "application/vnd.github+json" }

Write-Host "Fetching latest file tree from nvstly/icons..."
$resp = Invoke-RestMethod -Uri $treeUrl -Headers $headers

$cats = @{
    ticker_icons   = @()
    crypto_icons   = @()
    exchange_icons = @()
    forex_icons    = @()
}

foreach ($item in $resp.tree) {
    if ($item.type -ne "blob") { continue }
    $parts = $item.path.Split("/")
    if ($parts.Count -eq 2 -and $cats.ContainsKey($parts[0])) {
        if ($parts[1] -match "\.(png|svg|jpg|jpeg|webp)$") {
            $cats[$parts[0]] += $parts[1]
        }
    }
}

$root = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $root "data"
if (!(Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir | Out-Null }

$payload = [ordered]@{
    repo        = "nvstly/icons"
    branch      = "main"
    commit      = $resp.sha
    generatedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    categories  = [ordered]@{
        ticker   = ($cats["ticker_icons"] | Sort-Object)
        crypto   = ($cats["crypto_icons"] | Sort-Object)
        exchange = ($cats["exchange_icons"] | Sort-Object)
        forex    = ($cats["forex_icons"] | Sort-Object)
    }
}

$json = $payload | ConvertTo-Json -Depth 4 -Compress
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText((Join-Path $dataDir "icons-index.json"), $json, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $dataDir "icons-index.js"), "window.NVSTLY_ICONS_INDEX = $json;`n", $utf8NoBom)

$total = $payload.categories.ticker.Count + $payload.categories.crypto.Count + $payload.categories.exchange.Count + $payload.categories.forex.Count
Write-Host "Updated successfully! Total icons: $total (commit: $($resp.sha.Substring(0,7)))"
