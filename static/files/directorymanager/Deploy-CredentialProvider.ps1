<#
.SYNOPSIS
    GPO computer-startup script: replaces Netwrix Directory Manager Credential Provider 3.1.0 (or nothing)
    with 3.1.1, copies the customer settings/branding files, then restarts the endpoint once.

.DESCRIPTION
    Decision on every boot:
      * 3.1.1 (or newer) installed -> no install, no restart. Files MISSING from the install folder are
                                      copied (an edited CPSettings.xml or logo is never overwritten).
                                      If the bundle's own Control Panel entry is missing (the bundle fails to
                                      write it when the first install ends with 'restart required'), the
                                      bundle is run once more, quietly, to register itself. Once per version.
      * 3.1.0, older, or none      -> 1. uninstall the old Credential Provider
                                      2. empty the install folder (the old install leaves a 'cache' folder
                                         behind) and verify that it is empty
                                      3. install 3.1.1 with PasswordCenterClientBundle.exe /quiet /norestart
                                      4. copy CPSettings.xml and logo.bmp into the install folder
                                      5. restart the endpoint (once; see the loop guard below)

    Restart loop guard: restart-requested.txt in the log folder records when a restart was requested. If
    one was requested in the last 24 hours the script will not request another. The marker is cleared as
    soon as the script finds 3.1.1 installed.

    Share contents (same folder as this script), self-contained bundle, no MSI:
      PasswordCenterClientBundle.exe, CPSettings.xml, logo.bmp, Deploy-CredentialProvider.ps1

    GPO: Computer Configuration > Policies > Windows Settings > Scripts > Startup > PowerShell Scripts.
    The computer account (Domain Computers) needs Read on the share and NTFS folder.

.PARAMETER NoRestart
    Do everything except the final restart (for testing).

.EXAMPLE
    powershell.exe -NoProfile -ExecutionPolicy Bypass -File \\DC1\creds\CPPack\Deploy-CredentialProvider.ps1
#>
[CmdletBinding()]
param(
    # GPO startup leaves $PSScriptRoot empty, so fall back to the share.
    [string]$SourcePath = $(if ($PSScriptRoot) { $PSScriptRoot } else { '\\DC1\creds\CPPack' }),
    [version]$TargetVersion = '3.1.1.0',
    [string]$ProductName = 'Netwrix Directory Manager Credential Provider',
    # Uninstall entries with a DisplayName matching this are the product (any version, old or new name).
    [string]$ProductPattern = '(Netwrix|GroupID|Imanami|Directory Manager).*Credential Provider',
    [string]$InstallDir = (Join-Path $env:ProgramFiles 'Imanami\Password Center Client (x64)'),
    # Files copied from the share into the install folder. Names that are not on the share are skipped.
    [string[]]$CustomFiles = @('CPSettings.xml', 'logo.bmp'),
    [int]$RestartDelaySeconds = 30,
    [switch]$NoRestart,
    [string]$LogDir = "$env:ProgramData\Netwrix\CredentialProviderDeploy"
)

$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Path $LogDir -Force | Out-Null
$log = Join-Path $LogDir 'deploy.log'
$restartMarker = Join-Path $LogDir 'restart-requested.txt'
function Write-Log($m) { "$(Get-Date -Format s)  $m" | Add-Content -Path $log }

$uninstallKeys = 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
                 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*'

# All uninstall entries (64/32-bit views, includes hidden ones) that belong to the Credential Provider.
function Get-ProductEntries {
    Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -and $_.DisplayName -match $ProductPattern }
}

# Uninstalls every existing Credential Provider (3.1.0, older, or a stray entry).
function Remove-OldProduct {
    $entries = @(Get-ProductEntries)
    if (-not $entries) { Write-Log 'No existing Credential Provider found to uninstall.'; return }
    foreach ($e in $entries) { Write-Log "Found: $($e.DisplayName) $($e.DisplayVersion) [$($e.PSChildName)]" }

    # 1) MSI entries: the registry key name is the product code.
    foreach ($e in $entries | Where-Object { $_.PSChildName -match '^\{[0-9A-Fa-f-]{36}\}$' -and $_.WindowsInstaller -eq 1 }) {
        $ml = Join-Path $LogDir ("uninstall-" + $e.PSChildName.Trim('{}') + '.log')
        $p = Start-Process -FilePath msiexec.exe -ArgumentList "/x $($e.PSChildName) /qn /norestart /l*v `"$ml`"" -Wait -PassThru
        Write-Log "msiexec /x $($e.PSChildName) exit code: $($p.ExitCode)"
    }

    # 2) Anything still registered (for example a bundle entry): use its own uninstall command.
    foreach ($e in @(Get-ProductEntries)) {
        $cmd = if ($e.QuietUninstallString) { $e.QuietUninstallString }
               elseif ($e.UninstallString)  { "$($e.UninstallString) /quiet /norestart" }
               else { $null }
        if (-not $cmd) { Write-Log "No uninstall command for $($e.DisplayName) [$($e.PSChildName)]"; continue }
        $p = Start-Process -FilePath cmd.exe -ArgumentList "/s /c `"$cmd`"" -Wait -PassThru -WindowStyle Hidden
        Write-Log "Uninstall command for $($e.DisplayName) exit code: $($p.ExitCode)"
    }

    $left = @(Get-ProductEntries)
    if ($left) { Write-Log "WARNING: still registered after uninstall: $(($left | ForEach-Object { $_.DisplayName + ' ' + $_.DisplayVersion }) -join '; ')" }
    else       { Write-Log 'Old Credential Provider uninstalled.' }
}

# Empties the install folder (leftovers such as 'cache') and verifies it. Returns $true when empty.
function Clear-InstallDir {
    if (-not (Test-Path -LiteralPath $InstallDir)) { Write-Log 'Install folder does not exist, nothing to clear.'; return $true }
    $prefix = $InstallDir.TrimEnd('\') + '\'
    for ($i = 1; $i -le 3; $i++) {
        # Stop anything still running from the folder (for example the embedded browser) so it releases its files.
        Get-Process -ErrorAction SilentlyContinue |
            Where-Object { $_.Path -and $_.Path.StartsWith($prefix, [System.StringComparison]::OrdinalIgnoreCase) } |
            Stop-Process -Force -ErrorAction SilentlyContinue
        Get-ChildItem -LiteralPath $InstallDir -Force -ErrorAction SilentlyContinue |
            Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
        if (-not (Get-ChildItem -LiteralPath $InstallDir -Force -ErrorAction SilentlyContinue)) {
            Write-Log 'Install folder verified empty.'
            return $true
        }
        Start-Sleep -Seconds 2
    }
    $left = @(Get-ChildItem -LiteralPath $InstallDir -Force -Recurse -ErrorAction SilentlyContinue |
              Select-Object -First 10 -ExpandProperty FullName)
    Write-Log "WARNING: install folder is NOT empty after cleanup. Left: $($left -join '; ')"
    return $false
}

# Copies the custom files. $Overwrite = $true replaces existing files; $false copies only files that are missing.
function Copy-CustomFiles([bool]$Overwrite) {
    if (-not (Test-Path -LiteralPath $InstallDir)) { throw "Install folder not found: $InstallDir" }
    foreach ($name in $CustomFiles) {
        $from = Join-Path $SourcePath $name
        $to   = Join-Path $InstallDir $name
        if (-not (Test-Path -LiteralPath $from)) { Write-Log "Not on share, skipped: $name"; continue }
        if ((Test-Path -LiteralPath $to) -and -not $Overwrite) { continue }
        Copy-Item -LiteralPath $from -Destination $to -Force
        Write-Log "Copied $name to $InstallDir"
    }
}

# Runs the bundle quietly with the given log file name and returns its exit code.
# SOURCEPATH gets a doubled trailing backslash so '\"' is not read as an escaped quote.
function Invoke-Bundle([string]$LogName) {
    $exe = Join-Path $SourcePath 'PasswordCenterClientBundle.exe'
    if (-not (Test-Path -LiteralPath $exe)) { throw "Bundle not found: $exe" }
    $src = $SourcePath.TrimEnd('\') + '\'
    $bundleArgs = @('/quiet', '/norestart', '/log', "`"$(Join-Path $LogDir $LogName)`"", "SOURCEPATH=`"$src\`"")
    $p = Start-Process -FilePath $exe -Wait -PassThru -WindowStyle Hidden -ArgumentList $bundleArgs
    return $p.ExitCode
}

# The bundle's own Control Panel entry is the product entry that is NOT a Windows Installer product.
# When the first install ends with 'restart required' the bundle fails to write it ('Failed to open
# registration key'), so it is missing after the restart.
function Test-BundleRegistered {
    @(Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -eq $ProductName -and $_.WindowsInstaller -ne 1 }).Count -gt 0
}

# After the restart nothing is pending, so one more quiet run lets the bundle register itself.
# Tried once per version; the product is already installed, so the MSI is not touched.
function Complete-BundleRegistration {
    if (Test-BundleRegistered) { return }
    $marker = Join-Path $LogDir "finalize-$TargetVersion.txt"
    if (Test-Path -LiteralPath $marker) {
        Write-Log 'Bundle registration is missing and finalize was already attempted for this version. Skipping.'
        return
    }
    Set-Content -LiteralPath $marker -Value (Get-Date -Format s)
    Write-Log 'Bundle registration is missing. Running the bundle once more to finalize it.'
    $code = Invoke-Bundle 'bundle-finalize.log'
    Write-Log "Finalize bundle exit code: $code. Bundle registered now: $(Test-BundleRegistered)"
}

try {
    # Highest installed version of the current product. The old "Netwrix GroupID Credential Provider"
    # name does not count here, so it is always replaced.
    $installed = Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -eq $ProductName -and $_.DisplayVersion } |
        ForEach-Object { try { [version]$_.DisplayVersion } catch { } } |
        Sort-Object -Descending | Select-Object -First 1

    if ($installed -and $installed -ge $TargetVersion) {
        Write-Log "Installed $installed >= target $TargetVersion. No install needed."
        Copy-CustomFiles -Overwrite $false      # only fills in files that are missing
        Remove-Item -LiteralPath $restartMarker -Force -ErrorAction SilentlyContinue
        Complete-BundleRegistration             # no-op when the bundle's Control Panel entry exists
        Copy-CustomFiles -Overwrite $false      # in case the bundle's own cleanup removed anything
        exit 0
    }

    $exe = Join-Path $SourcePath 'PasswordCenterClientBundle.exe'
    if (-not (Test-Path -LiteralPath $exe)) { throw "Bundle not found: $exe" }
    Write-Log "Installed: $(if ($installed) { $installed } else { 'none' }). Replacing with $TargetVersion from $exe"

    # 1) uninstall the old version, 2) make sure the install folder is empty
    Remove-OldProduct
    [void](Clear-InstallDir)    # a leftover (for example a locked file) is logged but does not stop the install

    # 3) install
    $code = Invoke-Bundle 'bundle.log'
    Write-Log "Bundle exit code: $code"

    # 0 = success, 3010/1641 = success but a restart is pending. Anything else: no copy, no restart.
    if ($code -notin 0, 3010, 1641) { exit $code }

    # 4) the customer's settings and logo
    Copy-CustomFiles -Overwrite $true
    Write-Log 'Install and file copy complete.'

    # 5) restart, once
    if ($NoRestart) { Write-Log 'NoRestart set, restart skipped.'; exit 0 }
    if ((Test-Path -LiteralPath $restartMarker) -and
        ((Get-Date) - (Get-Item -LiteralPath $restartMarker).LastWriteTime).TotalHours -lt 24) {
        Write-Log 'A restart was already requested in the last 24 hours. Not requesting another (loop guard).'
        exit 0
    }
    Set-Content -LiteralPath $restartMarker -Value (Get-Date -Format s)
    Write-Log "Restarting in $RestartDelaySeconds seconds to complete the update."
    & shutdown.exe /r /t $RestartDelaySeconds /d p:4:1 /c "Netwrix Directory Manager Credential Provider $TargetVersion was installed. Restarting to complete the update."
    exit 0
}
catch {
    Write-Log "ERROR: $_"
    exit 1
}
