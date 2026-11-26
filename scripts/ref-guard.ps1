<#
.SYNOPSIS
    Detect and repair git refs that were silently lost while being written.

.DESCRIPTION
    On some hardened Windows environments git cannot create NEW subdirectories
    under .git/refs/. Every ref path that needs such a directory (for example
    refs/heads/feature/x) is then dropped without any error: git reports
    success, but the loose ref file never appears and HEAD becomes unborn.

    The commit objects survive and the reflog entry IS written, so the ref can
    always be rebuilt from the reflog. Plain file IO (used by this script)
    works fine - only git's own lock/rename path is affected.

    Git metadata is resolved through git rev-parse, so linked worktrees are
    supported and a non-repository subdirectory cannot silently fall back to
    its parent repository.

    This script compares every target ref's resolved value with the last line
    of its reflog and, unless -Verify is given, rewrites the file directly.
    A ref resolves to its loose file when that exists, otherwise to its entry
    in packed-refs (git's own precedence) - refs that git gc has packed are
    healthy, and must not be reported as lost.

.PARAMETER RepoRoot
    Repository root. Defaults to the parent directory of this script.

.PARAMETER Verify
    Report only, write nothing. Exit code 1 when a mismatch is detected.

.PARAMETER All
    Check every local branch (including refs whose file is already gone but
    whose reflog still exists). Default is the current HEAD branch only.

.PARAMETER Force
    Also overwrite a ref file that exists but disagrees with the reflog.
    Without it, such a ref is only reported (it may have been set on purpose,
    for example when a commit was deliberately dropped).

.PARAMETER Quiet
    Print only when something is wrong or was repaired. Intended for hooks.

.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/ref-guard.ps1 -Verify

.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts/ref-guard.ps1 -All

.NOTES
    Exit codes: 0 = clean or fully repaired, 1 = problem found or unresolved,
                2 = fatal error (not a repository, unreadable HEAD, ...).
#>
[CmdletBinding()]
param(
    [string] $RepoRoot = '',
    [switch] $Verify,
    [switch] $All,
    [switch] $Force,
    [switch] $Quiet
)

$ErrorActionPreference = 'Stop'

# ---------------------------------------------------------------- helpers ---

function Write-Line {
    param([string] $Text, [switch] $Force)
    if ($Force -or -not $Quiet) { Write-Output $Text }
}

function Get-RepoRoot {
    param([string] $Explicit)
    if (-not [string]::IsNullOrWhiteSpace($Explicit)) {
        return [System.IO.Path]::GetFullPath($Explicit)
    }
    $scriptDir = $PSScriptRoot
    if ([string]::IsNullOrWhiteSpace($scriptDir)) { $scriptDir = (Get-Location).Path }
    return [System.IO.Path]::GetFullPath((Split-Path -Parent $scriptDir))
}

function Resolve-GitDirectories {
    param([string] $Root)

    $rootPath = [System.IO.Path]::GetFullPath($Root)
    $topLevel = (& git -C $rootPath rev-parse --show-toplevel).Trim()
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($topLevel)) {
        throw 'path is not the root of its own git worktree'
    }
    $topLevel = [System.IO.Path]::GetFullPath($topLevel).TrimEnd([System.IO.Path]::DirectorySeparatorChar)
    if ($topLevel -ne $rootPath) {
        throw 'path is not the root of its own git worktree'
    }

    $gitDir = (& git -C $rootPath rev-parse --path-format=absolute --git-dir).Trim()
    $commonDir = (& git -C $rootPath rev-parse --path-format=absolute --git-common-dir).Trim()
    if ($LASTEXITCODE -ne 0 -or -not [System.IO.Directory]::Exists($gitDir) -or -not [System.IO.Directory]::Exists($commonDir)) {
        throw 'git did not resolve its metadata directories'
    }

    return [pscustomobject]@{ GitDir = $gitDir; CommonDir = $commonDir }
}

function Get-HeadRefName {
    param([string] $GitDir)
    $headFile = Join-Path $GitDir 'HEAD'
    if (-not [System.IO.File]::Exists($headFile)) { return $null }
    $head = [System.IO.File]::ReadAllText($headFile).Trim()
    if ($head.StartsWith('ref:')) { return $head.Substring(4).Trim() }
    return $null   # detached HEAD - no branch ref to guard
}

function Get-LastReflogSha {
    param([string] $GitDir, [string] $RefName)
    $logPath = Join-Path (Join-Path $GitDir 'logs') ($RefName -replace '/', '\')
    if (-not [System.IO.File]::Exists($logPath)) { return $null }
    $lines = [System.IO.File]::ReadAllLines($logPath)
    for ($i = $lines.Length - 1; $i -ge 0; $i--) {
        $line = $lines[$i]
        if ($line.Trim().Length -eq 0) { continue }
        $m = [regex]::Match($line, '^[0-9a-f]{40} ([0-9a-f]{40}) ')
        if ($m.Success) { return $m.Groups[1].Value }
        return $null
    }
    return $null
}

function Get-PackedRefsMap {
    param([string] $GitDir)
    if ($null -ne $script:PackedRefsMap) { return $script:PackedRefsMap }
    $map = @{}
    $p = Join-Path $GitDir 'packed-refs'
    if ([System.IO.File]::Exists($p)) {
        foreach ($line in [System.IO.File]::ReadAllLines($p)) {
            # skip the header comment, blank lines and peeled-tag "^<sha>" rows
            if ($line.Length -eq 0 -or $line[0] -eq '#' -or $line[0] -eq '^') { continue }
            $i = $line.IndexOf(' ')
            if ($i -lt 1) { continue }
            $sha  = $line.Substring(0, $i).Trim()
            $name = $line.Substring($i + 1).Trim()
            if ($sha -match '^[0-9a-f]{40}$' -and $name.Length -gt 0) { $map[$name] = $sha }
        }
    }
    $script:PackedRefsMap = $map
    return $map
}

function Get-ResolvedRefSha {
    param([string] $GitDir, [string] $RefName)
    # Loose wins when it exists - that is git's own precedence. Fall back to
    # packed-refs: `git gc`/`git pack-refs` deletes the loose file after packing
    # it, and a ref that only lives in packed-refs is healthy, not lost.
    $p = Join-Path $GitDir ($RefName -replace '/', '\')
    if ([System.IO.File]::Exists($p)) { return [System.IO.File]::ReadAllText($p).Trim() }
    $map = Get-PackedRefsMap -GitDir $GitDir
    if ($map.ContainsKey($RefName)) { return $map[$RefName] }
    return $null
}

function Set-RefFile {
    param([string] $GitDir, [string] $RefName, [string] $Sha)
    $p   = Join-Path $GitDir ($RefName -replace '/', '\')
    $dir = Split-Path -Parent $p
    if (-not [System.IO.Directory]::Exists($dir)) {
        $null = [System.IO.Directory]::CreateDirectory($dir)
    }
    [System.IO.File]::WriteAllBytes($p, [System.Text.Encoding]::ASCII.GetBytes($Sha + "`n"))
    if (-not [System.IO.File]::Exists($p)) { return $false }
    return ([System.IO.File]::ReadAllText($p).Trim() -ceq $Sha)
}

function Get-AllLocalRefNames {
    param([string] $GitDir)
    $found = New-Object System.Collections.Generic.HashSet[string]
    foreach ($sub in @('refs\heads', 'logs\refs\heads')) {
        $root = Join-Path $GitDir $sub
        if (-not [System.IO.Directory]::Exists($root)) { continue }
        foreach ($f in [System.IO.Directory]::GetFiles($root, '*', [System.IO.SearchOption]::AllDirectories)) {
            $rel = $f.Substring($root.Length).TrimStart('\') -replace '\\', '/'
            [void]$found.Add('refs/heads/' + $rel)
        }
    }
    # A branch whose loose file was pruned by pack-refs has no directory entry
    # left; without this it would never be checked at all.
    foreach ($n in (Get-PackedRefsMap -GitDir $GitDir).Keys) {
        if ($n.StartsWith('refs/heads/')) { [void]$found.Add($n) }
    }
    return @($found) | Sort-Object
}

function Test-Sha {
    param([string] $Sha)
    return ($Sha -match '^[0-9a-f]{40}$')
}

# ------------------------------------------------------------------- main ---

try {
    $root = Get-RepoRoot -Explicit $RepoRoot
} catch {
    Write-Output ('FATAL: cannot resolve repository root: ' + $_.Exception.Message)
    exit 2
}

$gitDir = ''
$commonDir = ''
try {
    $paths = Resolve-GitDirectories -Root $root
    $gitDir = $paths.GitDir
    $commonDir = $paths.CommonDir
} catch {
    Write-Output ('FATAL: ' + $_.Exception.Message)
    exit 2
}

Write-Line ('ref-guard: repo = ' + $root)

$targets = New-Object System.Collections.ArrayList
if ($All) {
    foreach ($n in (Get-AllLocalRefNames -GitDir $commonDir)) { [void]$targets.Add($n) }
} else {
    $headRef = Get-HeadRefName -GitDir $gitDir
    if ($null -ne $headRef) { [void]$targets.Add($headRef) }
}

if ($targets.Count -eq 0) {
    Write-Line 'ref-guard: no branch ref to check (detached HEAD?)'
    exit 0
}

$problems = 0
$repaired = 0

foreach ($refName in $targets) {
    $expected = Get-LastReflogSha -GitDir $commonDir -RefName $refName
    $actual   = Get-ResolvedRefSha -GitDir $commonDir -RefName $refName

    $actualInvalid = ($null -ne $actual -and -not (Test-Sha $actual))

    if (-not (Test-Sha $expected)) {
        if ($null -eq $actual -or $actualInvalid) {
            $reason = if ($null -eq $actual) { 'no ref file and no valid reflog' } else { 'invalid ref file and no valid reflog' }
            Write-Line ('  [WARN ] ' + $refName + ' : ' + $reason) $true
            $problems++
        } elseif ([System.IO.File]::Exists((Join-Path (Join-Path $commonDir 'logs') ($refName -replace '/', '\')))) {
            Write-Line ('  [WARN ] ' + $refName + ' : invalid reflog; resolved ref cannot be verified') $true
            $problems++
        }
        continue
    }

    if ($actual -eq $expected) { continue }

    $problems++
    $state = if ($null -eq $actual) { 'LOST' } elseif ($actualInvalid) { 'CORRUPT' } else { 'STALE' }
    $actualDisplay = if ($null -eq $actual) { '<missing>' } elseif ($actualInvalid) { '<invalid>' } else { $actual.Substring(0, 12) }
    Write-Line ('  [' + $state + '] ' + $refName + ' : resolved=' + $actualDisplay + ' reflog=' + $expected.Substring(0, 12)) $true

    if ($Verify) { continue }

    # LOST and CORRUPT can always be rebuilt from a valid reflog.
    # STALE needs -Force: the ref may have been set on purpose.
    if ($state -eq 'STALE' -and -not $Force) {
        Write-Line ('  [SKIP ] ' + $refName + ' : stale, kept as-is (pass -Force to overwrite)') $true
        continue
    }

    if (Set-RefFile -GitDir $commonDir -RefName $refName -Sha $expected) {
        $repaired++
        Write-Line ('  [FIXED] ' + $refName + ' -> ' + $expected.Substring(0, 12)) $true
    } else {
        Write-Line ('  [FAILED] ' + $refName + ' : could not write and verify ref file') $true
    }
}

if ($problems -eq 0) {
    Write-Line 'ref-guard: OK - all checked refs match their reflog'
    exit 0
}

if ($Verify) {
    Write-Line ('ref-guard: ' + $problems + ' problem(s) found (verify mode, nothing written)')
    exit 1
}

Write-Line ('ref-guard: ' + $problems + ' problem(s) found, ' + $repaired + ' repaired')
if ($repaired -eq $problems) { exit 0 }
Write-Line ('ref-guard: ' + ($problems - $repaired) + ' problem(s) remain unresolved')
exit 1
