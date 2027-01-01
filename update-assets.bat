@echo off
cd /d "%~dp0"
node scripts/assets-manifest.mjs
echo.
echo Done. Now open index.html and refresh.
pause
