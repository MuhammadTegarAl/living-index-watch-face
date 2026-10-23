$ErrorActionPreference = 'Stop'
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
$nodePath = if ($nodeCommand) { $nodeCommand.Source } else { Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe' }
if (!(Test-Path -LiteralPath $nodePath)) { throw 'Install Node.js 22.18 or later, then run npm install and npm run dev.' }
$vitePath = Join-Path $PSScriptRoot 'node_modules/vite/bin/vite.js'
if (!(Test-Path -LiteralPath $vitePath)) { throw 'Install dependencies in prototype first: npm install (or pnpm install).' }
Push-Location $PSScriptRoot
try { & $nodePath $vitePath --host 127.0.0.1 --port 4173 --strictPort } finally { Pop-Location }
