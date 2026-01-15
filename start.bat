@echo off
setlocal enabledelayedexpansion
pushd %~dp0

if not exist node_modules (
  echo Installing dependencies...
  npm install
)

set PORT=5173
start "movie-dashboard" http://localhost:%PORT%
echo Starting Vite dev server on port %PORT% ...
npm run dev -- --host --port %PORT%

popd
endlocal
