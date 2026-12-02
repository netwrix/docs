#Requires -Version 7.4
# Step 2: import the staged pages with PlatyPS and export the help XML. See README.md.
param(
    [Parameter(Mandatory)] [string] $Pages,  # staging folder from stage.mjs
    [Parameter(Mandatory)] [string] $Out     # path for the exported XML
)
$ErrorActionPreference = 'Stop'
# finalize.mjs corrects the output of this exact version.
Import-Module Microsoft.PowerShell.PlatyPS -RequiredVersion 1.0.3

$files = @(Get-ChildItem -LiteralPath $Pages -Filter *.md)
if ($files.Count -eq 0) { throw "No pages in $Pages" }
# A fixed order, so the same pages always give the same file.
$names = [string[]] $files.FullName
[Array]::Sort($names, [StringComparer]::OrdinalIgnoreCase)

$help = @()
$failed = 0
foreach ($file in $names) {
    try {
        $one = Import-MarkdownCommandHelp -Path $file
        $messages = @($one.Diagnostics.Messages | Where-Object { "$($_.Severity)" -match 'Error|Warning' })
        foreach ($m in $messages) { "$([IO.Path]::GetFileName($file)): $($m.Severity) $($m.Source): $($m.Message)" }
        if ($messages | Where-Object { "$($_.Severity)" -match 'Error' }) { $failed++ }
        $help += $one
    }
    catch {
        "$([IO.Path]::GetFileName($file)): import failed: $($_.Exception.Message)"
        $failed++
    }
}
"Imported $($help.Count) of $($names.Count) pages; pages with errors: $failed"
if ($failed) { exit 1 }

$work = Join-Path ([IO.Path]::GetTempPath()) ([IO.Path]::GetRandomFileName())
try {
    $null = Export-MamlCommandHelp -CommandHelp $help -OutputFolder $work -Force
    $xml = @(Get-ChildItem -LiteralPath $work -Recurse -Filter '*.dll-Help.xml')
    if ($xml.Count -ne 1) { throw "Expected one help file from PlatyPS, found $($xml.Count)" }
    Copy-Item -LiteralPath $xml[0].FullName -Destination $Out -Force
    "Exported $Out"
}
finally {
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue
}
