# CoreSync AI - Local Environment Setup Script
# Run this script in PowerShell to configure Node.js and prepare the folders.

$Workspace = "c:\Users\HP\OneDrive\Desktop\Internship xibea\Employee Manager"
$BinDir = Join-Path $Workspace ".bin"
$NodeZip = Join-Path $BinDir "node.zip"
$NodeDir = Join-Path $BinDir "node"
$NodeExe = Join-Path $NodeDir "node-v20.12.2-win-x64\node.exe"

# 1. Create .bin folder if it doesn't exist
if (-not (Test-Path $BinDir)) {
    Write-Host "[CoreSync Setup] Creating local .bin directory..."
    New-Item -ItemType Directory -Path $BinDir -Force | Out-Null
}

# 2. Download and Extract Node.js if not present
if (-not (Test-Path $NodeExe)) {
    Write-Host "[CoreSync Setup] Downloading Node.js v20.12.2 LTS (portable)..."
    curl.exe -L -o $NodeZip "https://nodejs.org/dist/v20.12.2/node-v20.12.2-win-x64.zip"
    
    Write-Host "[CoreSync Setup] Extracting Node.js zip (this may take a minute)..."
    Expand-Archive -Path $NodeZip -DestinationPath $NodeDir -Force
    
    if (Test-Path $NodeZip) {
        Remove-Item -Path $NodeZip -Force
    }
    Write-Host "[CoreSync Setup] Portable Node.js extraction completed successfully."
} else {
    Write-Host "[CoreSync Setup] Local Node.js is already configured."
}

# 3. Verify paths
$NodeBin = Join-Path $NodeDir "node-v20.12.2-win-x64"
$env:Path = "$NodeBin;" + $env:Path

Write-Host "[CoreSync Setup] Verifying environment version:"
Write-Host "Node.js: " -NoNewline
& node -v
Write-Host "NPM:     " -NoNewline
& npm -v

Write-Host "[CoreSync Setup] Environment successfully configured. Ready to run Next.js and NestJS."
