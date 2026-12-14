# Sync this folder to https://github.com/Thanedpol/ai-data-everything
#
#   -Once      commit and push what has changed, then exit (push-to-github.bat)
#   (default)  keep watching; push each time changes have settled (auto-sync.bat)
#
# Keep this file ASCII-only: Windows PowerShell 5.1 misreads UTF-8 without BOM.

param(
    [switch]$Once,
    [int]$CheckEverySeconds = 30,   # how often to look for changes
    [int]$QuietSeconds = 60         # wait until files stop changing this long
)

$ErrorActionPreference = 'Continue'
# Read git's UTF-8 output correctly (Thai file names) in Windows PowerShell.
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$repo = $PSScriptRoot
Set-Location -LiteralPath $repo
$remoteUrl = 'https://github.com/Thanedpol/ai-data-everything.git'
$logFile = Join-Path $repo 'sync.log'

function Log([string]$msg, [string]$color = 'Gray') {
    $line = '{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
    Write-Host $line -ForegroundColor $color
    Add-Content -LiteralPath $logFile -Value $line -Encoding UTF8
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Log 'Git is not installed. Get it from https://git-scm.com/download/win' Red
    exit 1
}

# First run in a folder that is not yet a git repo: connect it to GitHub.
if (-not (Test-Path -LiteralPath (Join-Path $repo '.git'))) {
    Log 'No .git here yet: connecting this folder to GitHub' Yellow
    git init -b main | Out-Null
    git remote add origin $remoteUrl
    git fetch origin main 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        git reset -q --mixed origin/main
        # Bring back files that are on GitHub but not in this folder, so the
        # first sync never deletes them. Files already here are left as they are.
        git checkout-index -a -q
    }
}

# Thai file names show as real names, not \340\270... escapes.
git config core.quotepath false

function Get-Changes { (git status --porcelain --untracked-files=all) -join "`n" }

function Sync-Now {
    git add -A
    git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        $files = @(git diff --cached --name-only)
        $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm'
        $subject = if ($files.Count -eq 1) { "Update $($files[0])" } else { "Update $($files.Count) files" }
        $body = ($files | Select-Object -First 30 | ForEach-Object { "- $_" }) -join "`n"
        git commit -q -m "$subject ($stamp)" -m $body
        if ($LASTEXITCODE -ne 0) { Log 'Commit failed (see message above).' Red; return $false }
        Log "Committed: $subject" Cyan
    }

    $branch = (git rev-parse --abbrev-ref HEAD 2>$null)
    if ($LASTEXITCODE -ne 0) { Log 'Nothing committed yet.' Green; return $true }
    $branch = "$branch".Trim()

    # Take in anything pushed from elsewhere (GitHub web, another PC) first.
    git ls-remote --exit-code --heads origin $branch 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        $out = git pull --rebase --autostash -q origin $branch 2>&1
        if ($LASTEXITCODE -ne 0) {
            git rebase --abort 2>&1 | Out-Null
            Log "Pull failed, nothing pushed. Fix it by hand, then run again:`n$out" Red
            return $false
        }
    }

    $ahead = (git rev-list --count "origin/$branch..HEAD" 2>$null)
    if ($LASTEXITCODE -ne 0) { $ahead = 1 }   # branch not on GitHub yet
    if ([int]$ahead -eq 0) { Log 'Up to date: nothing new to push.' Green; return $true }

    $out = git push -u origin $branch 2>&1
    if ($LASTEXITCODE -ne 0) { Log "Push failed (will retry next round):`n$out" Red; return $false }
    Log "Pushed $ahead commit(s) to GitHub ($branch)." Green
    return $true
}

if ($Once) { [void](Sync-Now); exit }

Log "Watching $repo - checks every $CheckEverySeconds s, pushes after $QuietSeconds s without changes. Close this window to stop." Yellow
$last = Get-Changes
$since = Get-Date
$pending = $last -ne ''
while ($true) {
    Start-Sleep -Seconds $CheckEverySeconds
    $now = Get-Changes
    if ($now -ne $last) { $last = $now; $since = Get-Date; $pending = $now -ne ''; continue }
    if ($pending -and ((Get-Date) - $since).TotalSeconds -ge $QuietSeconds) {
        $ok = Sync-Now | Select-Object -Last 1
        if ($ok -eq $true) { $pending = $false; $last = Get-Changes }
        else { $since = Get-Date }   # back off one quiet period before retrying
    }
}
