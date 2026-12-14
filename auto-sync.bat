@echo off
rem Watch this folder and push to GitHub automatically after every change.
rem Keep this window open (minimise it). Close it to stop.
chcp 65001 >nul
cd /d "%~dp0"
title AI Data Everything - auto sync to GitHub
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync-to-github.ps1"
pause
