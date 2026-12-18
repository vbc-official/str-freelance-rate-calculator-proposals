<#
.SYNOPSIS
PowerShell runner for standalone skill repository str-freelance-rate-calculator-proposals.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/str-freelance-rate-calculator-proposals'
)

$ErrorActionPreference = 'Stop'
$SkillId = '397'
$SkillSlug = 'str-freelance-rate-calculator-proposals'
$RepoUrl = 'https://github.com/vbc-official/str-freelance-rate-calculator-proposals.git'

$RequiredInputs = @(
    @{ Field = 'Target Annual Take-Home'; Detail = 'Desired net personal income after business expenses and self-employment taxes.' },
    @{ Field = 'Business Overhead & Taxes'; Detail = 'Annual software, equipment, insurance, accounting, and estimated tax rate (25-35%).' },
    @{ Field = 'Realistic Billable Hours'; Detail = 'Expected billable hours per week (typically 20-28 hrs) * working weeks (46-48).' },
    @{ Field = 'Project Scope & Client Value'; Detail = 'Deliverables, timeline, revision rounds, and estimated business impact for the client.' }
)
$Checklist = @(
    'Personal freelance rate calculator (floor rate vs target value rate)',
    '3-option client proposal template (Core / Recommended / Retainer)',
    'Scope-protection and change-order clause library',
    '50/50 or upfront retainer billing schedule'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Setting Profitable Freelance Rates, Retainers, and Scope Protection'
            Category = 'Startup, SaaS & Business Finance'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
