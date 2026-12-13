@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Pushing AI Data Everything to https://github.com/Thanedpol/ai-data-everything
if not exist ".git" (
  git init -b main
  git remote add origin https://github.com/Thanedpol/ai-data-everything.git
)
git add -A
git commit -m "Launch AI Data Everything learning platform"
git branch -M main
git push -u origin main
echo.
echo Done. Turn on GitHub Pages: Settings ^> Pages ^> Deploy from branch main / root
pause
