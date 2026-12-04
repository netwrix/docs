#Requires -Version 7.4
# Step 4: check what Get-Help shows with the finished file. See README.md.
# It works on a temporary copy of the built module folder, so the folder you pass isn't changed.
param(
    [Parameter(Mandatory)] [string] $ModuleFolder,  # folder that contains Imanami.GroupID.Management.dll
    [Parameter(Mandatory)] [string] $HelpFile       # finished help XML from finalize.mjs
)
$ErrorActionPreference = 'Stop'
$module = 'Imanami.GroupID.Management'
if (-not (Test-Path -LiteralPath (Join-Path $ModuleFolder "$module.dll"))) { throw "$module.dll isn't in $ModuleFolder" }
$null = [xml](Get-Content -LiteralPath $HelpFile -Raw)  # fails on XML that isn't well formed

# Runs in a new process, so that Get-Help can't use help or a module that's already loaded.
$check = @'
param($folder, $module)
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $folder "$module.dll") -WarningAction SilentlyContinue
[xml] $xml = Get-Content -LiteralPath (Join-Path $folder "$module.dll-Help.xml") -Raw
$ns = [Xml.XmlNamespaceManager]::new($xml.NameTable)
$ns.AddNamespace('command', 'http://schemas.microsoft.com/maml/dev/command/2004/10')
$ns.AddNamespace('maml', 'http://schemas.microsoft.com/maml/2004/10')
$ns.AddNamespace('dev', 'http://schemas.microsoft.com/maml/dev/2004/10')
$common = [System.Management.Automation.PSCmdlet]::CommonParameters + [System.Management.Automation.PSCmdlet]::OptionalCommonParameters
$commands = @(Get-Command -Module $module -CommandType Cmdlet | Sort-Object Name)
$failed = 0
$defaults = 0
foreach ($command in $commands) {
    $n = $command.Name
    $p = @()
    try {
        $h = Get-Help $n -Full
        $synopsis = "$($h.Synopsis)".Trim()
        if (-not $synopsis -or $synopsis.StartsWith("$n [") -or $synopsis -eq $n) { $p += 'synopsis is generated or empty' }
        if (-not (($h.description | Out-String).Trim())) { $p += 'no description' }
        foreach ($name in $command.Parameters.Keys | Where-Object { $common -notcontains $_ }) {
            try { if (-not (((Get-Help $n -Parameter $name).description | Out-String).Trim())) { $p += "no description for -$name" } }
            catch { $p += "Get-Help -Parameter $name failed" }
        }
        $links = @($h.relatedLinks.navigationLink | Where-Object { "$($_.linkText)" -eq 'Online Version' })
        if ($links.Count -ne 1 -or "$($links[0].uri)" -notlike 'https://docs.netwrix.com/*') { $p += 'needs exactly one Online Version link to docs.netwrix.com' }
        foreach ($example in @($h.examples.example | Where-Object { $_ })) { if (-not "$($example.code)".Trim()) { $p += 'example without code' } }
        $text = $h | Out-String -Width 400
        if ($text -match '```|\u0080') { $p += 'code fence or placeholder characters shown' }
        if ($text -cmatch '(Nullable|List)1\b') { $p += 'garbled generic type name' }
        $xpath = "//command:command[command:details/command:name[normalize-space()='$n']]/command:parameters/command:parameter[dev:defaultValue]"
        foreach ($node in $xml.SelectNodes($xpath, $ns)) {
            $name = $node.SelectSingleNode('maml:name', $ns).InnerText
            $want = $node.SelectSingleNode('dev:defaultValue', $ns).InnerText
            $got = "$((Get-Help $n -Parameter $name).defaultValue)".Trim()
            if ($got -cne $want) { $p += "default for -$name shows '$got', expected '$want'" }
            $defaults++
        }
    }
    catch { $p += "Get-Help failed: $($_.Exception.Message)" }
    if ($p) { $failed++; "FAIL $n : $($p -join '; ')" }
}
"Checked $($commands.Count) cmdlets and $defaults defaults; cmdlets with problems: $failed"
if ($failed -or $commands.Count -eq 0) { exit 1 }
'@

$work = Join-Path ([IO.Path]::GetTempPath()) ([IO.Path]::GetRandomFileName())
try {
    Copy-Item -LiteralPath $ModuleFolder -Destination $work -Recurse
    # Help in a language folder could be read instead of the file being checked.
    Get-ChildItem -LiteralPath $work -Recurse -Filter "$module.dll-Help.xml" | Remove-Item -Force
    Copy-Item -LiteralPath $HelpFile -Destination (Join-Path $work "$module.dll-Help.xml") -Force
    $script = Join-Path $work 'check-help-run.ps1'
    Set-Content -LiteralPath $script -Value $check
    & (Get-Process -Id $PID).Path -NoProfile -NonInteractive -File $script $work $module
    $code = $LASTEXITCODE
}
finally {
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue
}
exit $code
