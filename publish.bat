@echo off
rem Double-click to publish the latest lessons to GitHub Pages.
cd /d "%~dp0"
where git >nul 2>nul || (echo Git is not installed. See README.md & pause & exit /b 1)
git add -A
git diff --cached --quiet && (echo No changes to publish. & pause & exit /b 0)
git commit -m "Update lessons %date%"
git push
echo.
echo Done. The website updates in about 1 minute.
pause
