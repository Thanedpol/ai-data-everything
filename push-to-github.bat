@echo off
rem One-click: commit every change in this folder and push it to GitHub.
rem Double-click this file after you add or edit anything.
chcp 65001 >nul
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync-to-github.ps1" -Once
echo.
pause
