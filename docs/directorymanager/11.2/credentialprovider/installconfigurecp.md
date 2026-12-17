---
title: "Installation and Configuration"
description: "Install, deploy, and configure the Netwrix Directory Manager Credential Provider on Windows computers, including Group Policy and Intune deployment."
sidebar_position: 1
---

# Installation and Configuration
---

## Table of Contents

1. [Introduction](#introduction)
2. [Glossary](#glossary)
3. [First-Time Setup Guide](#first-time-setup-guide)
4. [Configuration Methods](#configuration-methods)
5. [Configuration Reference](#configuration-reference)
6. [Common Deployment Scenarios](#common-deployment-scenarios)
7. [Troubleshooting & FAQ](#troubleshooting--faq)
8. [Security Best Practices](#security-best-practices)
9. [Rollback Instructions](#rollback-instructions) (includes upgrade procedure)
10. [Support](#support)

---

## Introduction

The Netwrix Directory Manager Credential Provider, formerly known as Netwrix GroupID Credential Provider, is a Windows Credential Provider that extends the Windows login screen to provide self-service password reset and account unlock functionality. Use it to reset your password or unlock your account directly from the Windows login screen without administrator assistance.

### What This Documentation Covers

- Step-by-step installation and configuration for first-time users
- Upgrade procedure (back up configuration, install the new bundle)
- Detailed configuration reference for all available settings
- Common scenarios with example configurations
- Troubleshooting guide for resolving common issues
- Security considerations and best practices

### Prerequisites

- **Windows 10 or Windows 11** (64-bit)
- **Administrator access** to the target machine
- **Visual C++ 2026 Redistributable** (x64) - included in installer
- **Network access** to your password reset portal (HTTPS recommended)
- **Minimum 700 MB** free disk space for installation

### Upgrade Policy

To upgrade the Credential Provider:

1. Back up the installed `CPSettings.xml` and, if you use a custom logo, `logo.bmp`.
2. Copy the backed-up files into the same folder as the new `PasswordCenterClientBundle.exe`. The installer copies a `CPSettings.xml` that it finds in its own folder into the installation folder.
3. Run the new bundle and restart the computer. The 3.1.1 bundle removes version 3.1.0 automatically. If an earlier version is installed, uninstall it first (see [Rollback Instructions](#rollback-instructions)) and restart the computer.

To upgrade many computers, use the [PowerShell startup script](#1-deploy-with-the-powershell-startup-script) or the Intune supersedence in [Step 1B](#step-1b-enterprise-deployment-via-microsoft-intune-entra-id).

Your configuration settings in Group Policy are preserved and apply to the new version.

---

## Glossary

Understanding these terms will help you configure the credential provider effectively:

| Term | Definition |
|------|------------|
| **Credential Provider** | A Windows component that handles user authentication at the login screen. Windows supports multiple credential providers simultaneously (password, PIN, fingerprint, etc.). |
| **CLSID** | Class Identifier - A unique GUID (Globally Unique Identifier) that identifies a COM class in Windows. The credential provider uses `{c8765b62-7058-4d7f-9421-11a75d623206}` as its identifier. |
| **CPSettings.xml** | Configuration file that contains all settings for the credential provider. Located in the installation directory by default. |
| **CEF** | Chromium Embedded Framework - An open-source framework used to embed a Chromium-based web browser in the credential provider for rendering password reset web pages. |
| **PLAP** | Pre-Logon Access Provider - A credential provider that appears before the user selects a logon option, typically used for VPN connections before login. |
| **GPO** | Group Policy Object - A Windows feature that allows centralized management of settings across multiple computers in an Active Directory environment. |
| **Tile** | The visual element on the Windows login screen representing a credential provider or user account. |
| **Filter** | A mechanism to control which other credential providers appear on the login screen when the Netwrix credential provider is active. |
| **Registry** | Windows database that stores system and application configuration settings. |
| **Installer bundle** | The executable installer package (`PasswordCenterClientBundle.exe`) that installs the Credential Provider and its prerequisites. |

### Common CLSIDs Referenced in Filters

These are Windows built-in credential provider CLSIDs that you may want to filter (show/hide):
---
- `{60b78e88-ead8-445c-9cfd-0b87f74ea6cd}` - Password Credential Provider (standard Windows password login)
- `{2135F72A-90B5-4ED3-A7F1-8BB705AC276A}` - Picture Password Provider
- `{8AF662BF-65A0-4D0A-A540-A338A999D36F}` - Fingerprint Provider
- `{BEC09223-B018-416D-A0AC-523971B639F5}` - Windows Hello Face Provider
- `{D6886603-9D2F-4EB2-B667-1971041FA96B}` - PIN Provider
---
**Why these CLSIDs matter**: The FilterLogon and FilterUnlock settings use these CLSIDs to control which credential providers appear alongside the Netwrix provider. This helps simplify the login experience for users.

---

## First-Time Setup Guide

This section describes how to install and configure the Netwrix Directory Manager Credential Provider for the first time.

### Quick Start Checklist

**Essential steps to install and configure:**

1. [ ] Install the bundle (`PasswordCenterClientBundle.exe`)
2. [ ] Configure password reset URLs in CPSettings.xml
3. [ ] Restart the machine
4. [ ] Verify the credential provider appears on login screen
5. [ ] Test password reset functionality

**Time Required**: Approximately 15-20 minutes

---

### Step 1: Manual Installation

This method is suitable for single computers or small deployments where centralized management isn't required.

#### Installation Steps

1. **Download the Installer**
   - Obtain `Netwrix Directory Manager Credential Provider` from your Netwrix Product Library or link shared by your Account Manager
   - Verify the file is digitally signed by Netwrix

2. **Run the Installer**
   - Navigate to the folder where you copied the installer bundle
   - Right-click `PasswordCenterClientBundle.exe` and select "Run as administrator"


3. **Installation Complete**
   - The installer will copy all necessary files
   - Register the credential provider with Windows
   - Install Visual C++ 2026 Redistributable if not already present
   - **Important**: A system reboot is required to activate the credential provider

4. **Reboot the System**
   - The installer will prompt for a reboot
   - Save all work and restart the computer
   - After reboot, the credential provider will be active

**Default Installation Location**:
```
C:\Program Files\Imanami\Password Center Client (x64)\
```

**Installed Files**:
- `Imanami.PasswordCenter.Credential64.dll` - Core credential provider
- `DirectoryManagerBrowser.exe` - Browser launcher
- `NDMBrowser.exe` - CEF-based browser
- `CPSettings.xml` - Configuration file (see Step 2)
- Additional CEF runtime files and resources

#### Post-Installation Verification

After reboot, the Windows logon screen will display with the credential provider active:

![Windows Logon Screen](/images/directorymanager/11.2/portal/user/manage/windows_screen.webp)

The logon screen will show:
- **Netwrix logo** (or custom logo if configured)
- **Title text** under the logo (customizable via CPTitle setting)
- **"Forgot Password?"** link (default text, customizable)
- **"Unlock Account"** link (default text, customizable)

These options route users to the URLs configured in the `CPSettings.xml` file.

#### Quick Configuration of CPSettings.xml

The `CPSettings.xml` file is created during installation with default values. Before first use, you should customize these key settings:

**Location**: `C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml`

**Essential Settings to Configure**:

Open `CPSettings.xml` in a text editor (as administrator) and modify these values:

1. **Forgot Password Link Text**:
   ```xml
   <ForgetPasswordText value="Forgot Password?" />
   ```
   Customize the text that appears on the Windows logon screen for the password reset option.

2. **Unlock Account Link Text**:
   ```xml
   <UnlockAccountText value="Unlock Account" />
   ```
   Customize the text that appears on the Windows logon screen for the unlock option.

3. **Password Reset URL**:
   ```xml
   <ResetMyPasswordUrl value="https://MachineName:port/Portalname" />
   ```
   Set the URL where users will be redirected to reset their password:
   - **For GroupID 10**: `https://MachineName:port/portalname`
   - **For GroupID 11**: `https://MachineName:port/portalname/Home/PasswordReset`

4. **Account Unlock URL**:
   ```xml
   <UnlockMyAccountUrl value="https://MachineName:port/Portalname" />
   ```
   Set the URL where users will be redirected to unlock their account:
   - **For GroupID 10**: `https://MachineName:port/Portalname`
   - **For GroupID 11**: `https://MachineName:port/portalname/Home/UnlockAccount`

5. **Credential Provider Title**:
   ```xml
   <CPTitle value="Log on to: Netwrix GroupID" />
   ```
   This text appears as the title under the Netwrix logo on the Windows logon screen.

**Important**: After modifying `CPSettings.xml`, restart the computer or lock/unlock the session twice for changes to take effect.

For complete configuration options, see [Configure Required Settings](#step-3-configure-required-settings) below.

---

### Step 1A: Enterprise Deployment via Group Policy

To deploy the Credential Provider to multiple computers in an Active Directory environment, use a Group Policy PowerShell startup script. You manage the deployment centrally, and each computer installs or updates the Credential Provider automatically at startup.

**Prerequisites**:
- Active Directory domain environment
- Domain Administrator or delegated GPO management rights
- Network share accessible by all target computers
- Installer bundle (`PasswordCenterClientBundle.exe`)

**Deployment Steps**:

#### 1. Deploy with the PowerShell startup script

Use a Group Policy computer startup script to install the Credential Provider. The script keeps the Credential Provider at version 3.1.1 on every domain computer, and it copies your `CPSettings.xml` and logo to each one.

[Download Deploy-CredentialProvider.ps1](/files/directorymanager/Deploy-CredentialProvider.ps1)

**What the script does**

Each time a computer starts, the script checks the installed version:

- **Version 3.1.1 or later is installed**: The script doesn't install or restart. It copies only the files that are missing from the installation folder, so it never overwrites an edited `CPSettings.xml` or logo.
- **Version 3.1.0, an older version, or no version is installed**: The script uninstalls the old Credential Provider, empties the installation folder, runs `PasswordCenterClientBundle.exe /quiet /norestart`, copies `CPSettings.xml` and `logo.bmp` into the installation folder, and restarts the computer once.

The script writes a restart marker so it never requests a second restart within 24 hours. It logs its activity to `C:\ProgramData\Netwrix\CredentialProviderDeploy\deploy.log`.

**Prerequisites**

- Active Directory domain and rights to create and link GPOs
- A network share that Domain Computers can read

**Deploy the Credential Provider with the script**

1. Open `Deploy-CredentialProvider.ps1` and change the `$SourcePath` default in the `param` block to your share path, for example `\\fileserver\software\CredentialProvider`. When the script runs as a Group Policy startup script, it can't detect its own folder and uses this default, which is `\\DC1\creds\CPPack`.
2. Create the share folder and copy these files into it:

   - `PasswordCenterClientBundle.exe`
   - `CPSettings.xml`
   - `logo.bmp` (optional, your own logo)
   - `Deploy-CredentialProvider.ps1`

   Example: `\\fileserver\software\CredentialProvider\`

3. Give **Domain Computers** Read permission on both the share and the NTFS folder. The script runs as the computer account (SYSTEM), not as a user.
4. Open Group Policy Management (`gpmc.msc`) on a domain controller or management workstation.

   ![Group Policy Management console](/images/directorymanager/11.2/portal/user/manage/gp_policy.webp)

   :::note
   The Group Policy Management console is available if the Group Policy Management feature is installed.
   :::

5. Right-click your domain or the OU that contains the target computers, and select **Create a GPO in this domain, and Link it here**. Name it, for example, `Deploy Netwrix Credential Provider`, and click **OK**.

   ![Create a GPO in this domain and link it here option](/images/directorymanager/11.2/portal/user/manage/new_gpo.webp)

   To use an existing GPO, right-click the OU, select **Link an Existing GPO**, and choose the GPO. ensure the link is enabled.

6. Right-click the GPO, select **Edit**, and go to **Computer Configuration** → **Policies** → **Windows Settings** → **Scripts (Startup/Shutdown)** → **Startup**.
7. On the **PowerShell Scripts** tab, click **Add**, and enter the script path, for example `\\fileserver\software\CredentialProvider\Deploy-CredentialProvider.ps1`. Leave **Script Parameters** blank.
8. (Optional) If the computers also run other startup scripts, choose the order in the same dialog.
9. If the execution policy blocks the script, go to **Computer Configuration** → **Administrative Templates** → **Windows Components** → **Windows PowerShell**, enable **Turn on Script Execution**, and select **Allow all scripts**. Alternatively, remove the entry from the **PowerShell Scripts** tab, and on the **Scripts** tab, click **Add**, enter `powershell.exe` in **Script Name**, and enter the following in **Script Parameters**:

   ```text
   -NoProfile -ExecutionPolicy Bypass -File "\\fileserver\software\CredentialProvider\Deploy-CredentialProvider.ps1"
   ```

10. On a test computer, run `gpupdate /force` and restart. After the restart, check `deploy.log` for the install result and lock the computer (**Win** + **L**) to confirm the Credential Provider appears.

**Script parameters**

To change a default, edit the `param` block in the script. To test without restarting, run the script from an elevated PowerShell prompt with `-NoRestart`.

| Parameter | Default | Description |
| --- | --- | --- |
| `SourcePath` | Script folder, or `\\DC1\creds\CPPack` | Folder that holds the bundle and the custom files |
| `TargetVersion` | `3.1.1.0` | Version the script installs and maintains |
| `ProductName` | `Netwrix Directory Manager Credential Provider` | Product name the script uses |
| `ProductPattern` | `(Netwrix\|GroupID\|Imanami\|Directory Manager).*Credential Provider` | Pattern that matches the uninstall entries of any Credential Provider version, under the old or new name |
| `InstallDir` | `C:\Program Files\Imanami\Password Center Client (x64)` | Installation folder the script clears and copies files into |
| `CustomFiles` | `CPSettings.xml`, `logo.bmp` | Files copied into the installation folder. Files not on the share are skipped |
| `RestartDelaySeconds` | `30` | Seconds before the restart after an install |
| `NoRestart` | Off | Skips the final restart (for testing) |
| `LogDir` | `C:\ProgramData\Netwrix\CredentialProviderDeploy` | Folder for the script and installer logs |

Example: install on a test computer without restarting it.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "\\fileserver\software\CredentialProvider\Deploy-CredentialProvider.ps1" -NoRestart
```

**Files required in the network share**

```
\\fileserver\software\CredentialProvider\
├── PasswordCenterClientBundle.exe
├── CPSettings.xml
├── logo.bmp                          (optional)
└── Deploy-CredentialProvider.ps1
```

#### 2. Configure Registry Settings via GPO (Configuration)

1. **In the same GPO**, configure credential provider settings:
   - Navigate to: `Computer Configuration` → `Preferences` → `Windows Settings` → `Registry`

2. **Add Registry Items**:
   - Right-click → New → Registry Item
   - Configure each setting:

**Example Registry Items**:

| Action | Hive | Key Path | Value Name | Value Type | Value Data |
|--------|------|----------|------------|------------|------------|
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | ResetMyPasswordUrl | REG_SZ | https://portal.company.com/reset |
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | UnlockMyAccountUrl | REG_SZ | https://portal.company.com/unlock |
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | WindowTitle | REG_SZ | Company Password Reset |
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | CPTitle | REG_SZ | Company Self-Service |
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | Log | REG_SZ | false |
| Update | HKEY_LOCAL_MACHINE | SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings | DisableAutoFilter | REG_SZ | false |

3. **Configure Item-Level Targeting** (Optional):
   - Use to apply settings only to specific computer groups
   - Right-click registry item → Properties → Common tab
   - ☑ Item-level targeting → Targeting button
   - Add conditions (e.g., Computer in Group, Operating System)

#### 3. Test in Pilot Group

**Before full deployment, test with a small group**:

1. **Create Test OU**:
   - Create "Pilot Computers" OU
   - Move 2-3 test computers to this OU

2. **Link GPO to Test OU**:
   - Link "Deploy Netwrix Credential Provider" GPO to Pilot OU
   - Ensure no conflicting GPOs

3. **Force Policy Update on Test Computer**:
   ```cmd
   gpupdate /force
   shutdown /r /t 0
   ```

4. **Verify Installation**:
   - After reboot, check installation:
   ```powershell
   Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" | Where-Object { $_.DisplayName -like "*Credential Provider*" } | Select-Object DisplayName, DisplayVersion
   ```
   - Verify credential provider appears on login screen
   - Test password reset functionality

5. **Review Event Logs**:
   - Check for installation errors
   - Event Viewer → Applications and Services Logs → Microsoft → Windows → GroupPolicy

#### 4. Deploy to Production

1. **Link GPO to Production OUs**:
   - After successful pilot testing
   - Link GPO to main Workstations or All Computers OU

2. **Staggered Rollout** (Recommended):
   - Week 1: Deploy to 10% of computers
   - Week 2: Deploy to 50% of computers
   - Week 3: Deploy to all remaining computers
   - Use Security Filtering or WMI filters to control deployment scope

3. **Monitor Deployment**:
   - Check Group Policy Results on sample computers:
   ```cmd
   gpresult /h gpreport.html
   ```
   - Monitor Windows Event Logs for installation issues
   - Collect feedback from help desk

#### 5. Verify Deployment Status

**Check GPO Application**:
```powershell
Get-ADComputer -Filter * -SearchBase "OU=Workstations,DC=company,DC=com" | ForEach-Object {
    $computer = $_.Name
    Write-Host "Checking $computer..."
    Invoke-Command -ComputerName $computer -ScriptBlock {
        Get-ItemProperty -Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" |
        Where-Object {$_.DisplayName -like "*Credential*"}
    } -ErrorAction SilentlyContinue
}
```

**Check Installation Status**:
- Active Directory Users and Computers → Computers
- Right-click computer → Properties → Software
- Verify credential provider is listed

**Client Machine Deployment**:

After the GPO is configured and linked, client machines within the scope of the policy will automatically receive and install the credential provider:

1. **Automatic Installation Trigger**:
   - Installation occurs automatically during the next computer startup
   - The modified domain policy applies to all computers within the linked OU
   - No user intervention is required on client machines

2. **Force Installation Immediately** (Optional):

   On client machines, administrators can force the policy update and installation without waiting for the next scheduled refresh:

   ```cmd
   gpupdate /force
   ```

   Then restart the computer to complete installation:
   ```cmd
   shutdown /r /t 0
   ```

3. **Verify on Client Machines**:

   After restart, the Windows logon screen will display the credential provider with:
   - Netwrix logo (or custom logo if configured)
   - "Forgot Password?" link
   - "Unlock Account" link
   - Custom title text under the logo

   ![Windows Logon screen](/images/directorymanager/11.2/portal/user/manage/windows_screen.webp)

   The credential provider is now active and ready for use on client workstations.

#### Troubleshooting GPO Deployment

**Issue: Software Not Installing**

1. **Verify GPO Link**:
   - Check GPO is linked to correct OU
   - Verify link isn't disabled
   - Check GPO status is "Enabled"

2. **Check Computer Account**:
   - Verify computer is in target OU
   - Check "Authenticated Users" has Read permission on GPO

3. **Verify Network Share Access**:
   ```cmd
   net use \\fileserver\software\CredentialProvider
   ```
   - Should succeed without errors
   - Check from a domain computer account context

4. **Check the script log on the client**:
   - Open `C:\ProgramData\Netwrix\CredentialProviderDeploy\deploy.log`
   - Look for entries that contain `ERROR:` or `WARNING:`
   - Installer output is in `bundle.log` in the same folder

5. **Force Policy Refresh**:
   ```cmd
   gpupdate /force /boot
   ```

**Issue: Installation Fails**

1. **Check the bundle exit code**:
   - `deploy.log` records `Bundle exit code`
   - `0` means success, and `3010` or `1641` means success with a restart pending
   - Any other code stops the script before it copies files or restarts

2. **Check the execution policy**:
   - If the script doesn't run, see step 9 in [Deploy with the PowerShell startup script](#1-deploy-with-the-powershell-startup-script)

3. **Prerequisites Missing**:
   - Verify the Visual C++ Redistributable installs correctly
   - Review `bundle.log` for details

**Issue: Computer Doesn't Restart Again After a Failed Update**

- The script requests a restart only once every 24 hours.
- To retry sooner, delete `restart-requested.txt` from `C:\ProgramData\Netwrix\CredentialProviderDeploy`.

---

### Step 1B: Enterprise Deployment via Microsoft Intune (Entra ID)

For organizations using Microsoft Intune and Entra ID (Azure AD), deploy the credential provider to cloud-managed or hybrid-joined devices.

**Prerequisites**:
- Microsoft Intune subscription
- Global Administrator or Intune Administrator role
- Windows 10/11 devices enrolled in Intune
- Devices are Entra ID (Azure AD) joined or hybrid-joined
- Installer bundle (`PasswordCenterClientBundle.exe`)

**Deployment Steps**:

#### 1. Prepare the Installation Package

1. **Convert the Bundle to IntuneWin Format**:

   Microsoft Intune requires applications to be packaged in `.intunewin` format.

   **Download Microsoft Win32 Content Prep Tool**:
   - Download from: https://github.com/Microsoft/Microsoft-Win32-Content-Prep-Tool
   - Extract `IntuneWinAppUtil.exe`

2. **Create Source Folder**:
   ```
   C:\IntuneApps\CredentialProvider\
   ```
   - Copy `PasswordCenterClientBundle.exe` to this folder

3. **Run Content Prep Tool**:
   ```cmd
   cd C:\IntuneApps
   IntuneWinAppUtil.exe -c C:\IntuneApps\CredentialProvider -s PasswordCenterClientBundle.exe -o C:\IntuneApps\Output
   ```

   Parameters:
   - `-c`: Source folder containing the bundle
   - `-s`: Source setup file (bundle filename)
   - `-o`: Output folder for the .intunewin file

4. **Verify Output**:
   - Output file: `C:\IntuneApps\Output\PasswordCenterClientBundle.intunewin`
   - This file is ready for upload to Intune

#### 2. Upload Application to Microsoft Intune

1. **Sign in to Microsoft Intune Admin Center**:
   - URL: https://intune.microsoft.com
   - Sign in with Global Admin or Intune Admin credentials

2. **Navigate to Apps**:
   - Click: **Apps** (left navigation)
   - Click: **All apps**
   - Click: **+ Add** (top toolbar)

3. **Select App Type**:
   - App type: **Windows app (Win32)**
   - Click: **Select**

#### 3. Configure App Information

**Step 1: App Information**

1. **Select App Package File**:
   - Click: **Select app package file**
   - Browse and select: `PasswordCenterClientBundle.intunewin`
   - Click: **OK**

2. **Fill in Application Details**:
   - **Name**: `Netwrix Directory Manager Credential Provider`
   - **Description**:
     ```
     Windows Credential Provider for self-service password reset and account unlock.
     Integrates with the Netwrix Directory Manager portal.
     ```
   - **Publisher**: `Netwrix`
   - **App Version**: `3.1.1.0`
   - **Category**: Select **Computer Management** (optional)
   - **Show this as a featured app in the Company Portal**: No (not applicable for device-targeted app)
   - **Information URL**: `https://www.netwrix.com` (optional)
   - **Privacy URL**: `https://www.netwrix.com/privacy.html` (optional)
   - **Developer**: `Netwrix`
   - **Owner**: `IT Department` (optional)
   - **Notes**: (optional)
   - **Logo**: Upload company or Netwrix logo (optional, 512x512 PNG recommended)

3. **Click**: **Next**

**Step 2: Program**

1. **Install Command**:
   ```cmd
   PasswordCenterClientBundle.exe /quiet /norestart
   ```

2. **Uninstall Command**:
   ```cmd
   msiexec /x {835DB25B-61E4-484E-BD85-083F05712C14} /quiet /norestart
   ```

3. **Install Behavior**:
   - Select: **System**
   - This ensures installation runs in SYSTEM context before user login

4. **Device Restart Behavior**:
   - Select: **Determine behavior based on return codes**
   - Or: **Force a restart** (if you want mandatory reboot)
   - Recommended: Use return codes for flexibility

5. **Click**: **Next**

**Step 3: Requirements**

Define which devices can install this application:

1. **Operating System Architecture**:
   - ☑ 64-bit
   - ☐ 32-bit (credential provider is x64 only)

2. **Minimum Operating System**:
   - Select: **Windows 10 20H2** or **Windows 10 21H2**
   - Or: **Windows 11 22H2** if only deploying to Windows 11

3. **Disk Space Required (MB)**:
   - Enter: `700` MB (approximate size including CEF components)

4. **Physical Memory Required (MB)**:
   - Leave blank or enter `4096` (4 GB) for modern systems

5. **Number of Logical Processors Required**:
   - Leave blank (not required)

6. **CPU Speed Required (MHz)**:
   - Leave blank (not required)

7. **Click**: **Next**

**Step 4: Detection Rules**

Configure how Intune detects if the application is already installed:

**Choose Detection Rule Format**: **Manually configure detection rules**

1. **Click**: **+ Add**

2. **Configure Detection Rule**:
   - **Rule type**: **Registry**
   - **Key path**: `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{835DB25B-61E4-484E-BD85-083F05712C14}`
   - **Value name**: `DisplayVersion`
   - **Detection method**: **String comparison**
   - **Operator**: **Equals**
   - **Value**: `3.1.1.0`
   - **Associated with a 32-bit app on 64-bit clients**: No

:::note
The product code `{835DB25B-61E4-484E-BD85-083F05712C14}` identifies version 3.1.1.0. A different version has a different product code. To find the code for the version you deploy, install it on a test computer and look under `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall` for the entry named **Netwrix Directory Manager Credential Provider**.
:::

3. **Alternative Detection Rule** (Registry Key Existence):
   - **Rule type**: **Registry**
   - **Key path**: `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}`
   - **Detection method**: **Key exists**
   - **Associated with a 32-bit app on 64-bit clients**: No

4. **Click**: **OK**

5. **Click**: **Next**

**Step 5: Dependencies**

If your app depends on other applications (e.g., Visual C++ Redistributable):

1. **Add Dependencies** (if needed):
   - Click: **+ Add**
   - Search for "Visual C++ 2026 Redistributable"
   - If not present, add VC++ Redist as separate app first
   - Select appropriate dependency
   - Dependency type: **Auto install**

2. **Or Skip** if dependencies are included in the bundle:
   - The credential provider bundle includes the VC++ Redistributable
   - Click: **Next** without adding dependencies

**Step 6: Supersedence**

For a version upgrade, create the new app as a separate Intune app (with the new product code and version in its detection rule), and make it supersede the old app:

1. Click **+ Add**, and select the app for the old version, for example `Netwrix Directory Manager Credential Provider` 3.1.0.
2. Set **Uninstall previous version** to **Yes**. Intune runs the old app's uninstall command before it installs the new version.
3. Click **Select**, and then **Next**.

For first-time deployment, skip this step and click **Next** without adding supersedence.

See [Upgrade Policy](#upgrade-policy) for the upgrade procedure on a single computer.

**Step 7: Assignments**

Configure which devices/users receive this application:

1. **Required** (Recommended for device-wide installation):
   - Click: **+ Add group** under **Required**
   - Search and select device groups:
     - Example: "All Corporate Devices"
     - Example: "Workstations"
     - Or specific OU-synced groups: "Workstations-Finance", "Workstations-HR"
   - **Mode**: **Included**
   - Click: **OK**

2. **Available for Enrolled Devices** (Optional):
   - Use if you want users to install from Company Portal
   - Not recommended for credential provider (should be device-level)

3. **Exclude Groups** (Optional):
   - Add groups to exclude from installation
   - Example: "Pilot Excluded", "VIP Devices"

4. **End User Notifications**:
   - Select: **Hide all toast notifications**
   - Credential provider should install silently

5. **Delivery Optimization Priority**:
   - Select: **Not configured** or **Foreground**

6. **Click**: **Next**

**Step 8: Review + Create**

1. **Review all settings**:
   - Verify app information
   - Check install/uninstall commands
   - Confirm detection rules
   - Verify assigned groups

2. **Click**: **Create**

3. **Wait for Upload**:
   - Application uploads to Intune (may take several minutes)
   - Progress indicator shows upload status

#### 4. Configure Credential Provider Settings via Intune

After deploying the application, configure settings using Configuration Profiles:

1. **Create Configuration Profile**:
   - Navigate to: **Devices** → **Configuration profiles**
   - Click: **+ Create profile**
   - Platform: **Windows 10 and later**
   - Profile type: **Templates** → **Custom**
   - Click: **Create**

2. **Basic Information**:
   - Name: `Netwrix Credential Provider Configuration`
   - Description: `Registry settings for Netwrix Directory Manager Credential Provider`
   - Click: **Next**

3. **Configuration Settings**:
   - Click: **+ Add**
   - Configure OMA-URI settings for each registry value:

**OMA-URI Settings**:

| Setting | Configuration |
|---------|--------------|
| **Name** | Reset Password URL |
| **Description** | URL for password reset portal |
| **OMA-URI** | `./Device/Vendor/MSFT/Policy/Config/ADMX_CredentialProviders/ResetMyPasswordUrl` |
| **Data type** | String |
| **Value** | `<enabled/><data id="ResetMyPasswordUrl" value="https://portal.company.com/reset"/>` |

Alternatively, use **Registry** OMA-URI format:

| Setting | Configuration |
|---------|--------------|
| **Name** | Reset Password URL |
| **OMA-URI** | `./Vendor/MSFT/Registry/HKLM/SOFTWARE/Policies/Imanami/GroupID/Version 10.0/PasswordCenterClient/Settings/ResetMyPasswordUrl` |
| **Data type** | String |
| **Value** | `https://portal.company.com/reset` |

Repeat for each setting:
- `UnlockMyAccountUrl`
- `WindowTitle`
- `CPTitle`
- `DisableAutoFilter`
- `Log`

4. **Assignments**:
   - Click: **Next**
   - **Assign to**: Same groups as the application
   - Click: **Next**

5. **Review + Create**:
   - Review settings
   - Click: **Create**

#### 5. Monitor Deployment

1. **Check Application Status**:
   - Navigate to: **Apps** → **All apps**
   - Click: `Netwrix Directory Manager Credential Provider`
   - Click: **Device install status**
   - View installation progress per device:
     - Installed
     - In Progress
     - Failed
     - Not Applicable

2. **View Device Details**:
   - Click: **Devices** → **All devices**
   - Select a device
   - Click: **Managed Apps**
   - Verify credential provider is listed as "Installed"

3. **Check for Errors**:
   - Navigate to: **Tenant administration** → **Intune operational** (Insider preview)
   - Or check: **Devices** → **Monitor** → **App install status**
   - Filter by application name
   - Review error messages for failed installations

#### 6. Sync Devices to Apply Policy

**Force Immediate Sync from Intune**:
1. Navigate to: **Devices** → **All devices**
2. Select target devices
3. Click: **Sync** (top toolbar)
4. Device checks in with Intune and applies policies

**Force Sync from Device**:
```cmd
# Run on target Windows device
psexec -s cmd
```
Then:
```cmd
# Force Intune sync
C:\Program Files (x86)\Microsoft Intune Management Extension\Microsoft.Management.Services.IntuneWindowsAgent.exe /sync
```

Or use Settings app:
1. Settings → Accounts → Access work or school
2. Click your work account
3. Click: **Info**
4. Scroll down and click: **Sync**

#### 7. Verify Installation on Client Device

1. **Check Installed Applications**:
   ```powershell
   Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" | Where-Object { $_.DisplayName -like "*Credential Provider*" } | Select-Object DisplayName, DisplayVersion
   ```

2. **Verify Registry Configuration**:
   ```powershell
   Get-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings"
   ```

3. **Check Credential Provider Registration**:
   ```cmd
   reg query "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}"
   ```

4. **Test on Login Screen**:
   - Lock the device (Win + L)
   - Verify Netwrix credential provider tile appears
   - Test password reset URL opens correctly

#### 8. Troubleshooting Intune Deployment

**Issue: Application Not Deploying**

1. **Check Device Enrollment**:
   - **Devices** → **All devices** → Select device
   - Verify: **Managed by** shows "Intune"
   - Check last check-in time (should be recent)

2. **Verify Group Membership**:
   - Check if device is member of assigned group
   - **Groups** → Search for deployment group → Members
   - Verify target devices are listed

3. **Check Application Assignment**:
   - **Apps** → **All apps** → Select credential provider app
   - **Properties** → **Assignments**
   - Verify **Required** assignment to correct groups

4. **Review Intune Logs on Device**:
   - Location: `C:\ProgramData\Microsoft\IntuneManagementExtension\Logs\`
   - Key files:
     - `IntuneManagementExtension.log`
     - `AgentExecutor.log`
   - Search for the credential provider or the bundle filename

**Issue: Installation Fails**

1. **Check Detection Rule**:
   - Verify detection rule is correct
   - Test registry key existence manually on device
   - Modify detection rule if needed

2. **Review Return Codes**:
   - Check Intune app installation status
   - Common return codes:
     - `0` = Success
     - `1603` = Fatal error during installation
     - `1618` = Another installation is in progress
     - `3010` = Success, reboot required

3. **Test Manual Installation**:
   - Copy the bundle to the test device
   - Run manually:
     ```cmd
     PasswordCenterClientBundle.exe /quiet /norestart /log install.log
     ```
   - Review `install.log` for errors

4. **Check Prerequisites**:
   - Verify Windows 10/11 version meets requirements
   - Check available disk space (>500 MB)
   - Ensure device has internet connectivity

**Issue: Configuration Not Applied**

1. **Verify Configuration Profile Assignment**:
   - **Devices** → **Configuration profiles**
   - Select credential provider configuration
   - Check assignments match app assignments

2. **Check Profile Status on Device**:
   - **Devices** → **All devices** → Select device
   - Click: **Device configuration**
   - Verify profile shows as "Succeeded"

3. **Force Profile Sync**:
   - From device: Settings → Accounts → Access work or school → Sync
   - Or use Intune portal: **Devices** → Select device → **Sync**

4. **Verify Registry Values on Device**:
   ```powershell
   Get-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings" | Format-List
   ```

#### 9. Best Practices for Intune Deployment

1. **Test with Pilot Group**:
   - Create "Pilot Devices" group in Entra ID
   - Assign application to pilot group first
   - Test thoroughly before full rollout

2. **Staggered Deployment**:
   - Phase 1: Pilot group (10-20 devices)
   - Phase 2: Department group (50-100 devices)
   - Phase 3: Full organization
   - Monitor each phase before proceeding

3. **Use Dynamic Groups**:
   - Create dynamic device groups based on attributes
   - Example: All Windows 10/11 devices
   ```
   (device.deviceOSType -eq "Windows") and (device.deviceOSVersion -ge "10.0")
   ```

4. **Monitor Compliance**:
   - Create compliance policy to check credential provider installation
   - Flag non-compliant devices for review

5. **Document Configuration**:
   - Document portal URLs and settings
   - Keep configuration profile settings in version control
   - Maintain runbook for troubleshooting

---

### Step 2: Locate and Configure CPSettings.xml

The `CPSettings.xml` file is the primary configuration file for the credential provider.

**File Location**:
```
C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml
```

**Important Notes**:
- This file is created during installation if it exists within the same directory as the installer.
- You need administrator privileges to edit this file
- Changes take effect after the next login screen refresh or machine restart
- The file is in XML format - maintain proper XML syntax when editing

**How to Edit**:
1. Open Notepad as Administrator (right-click → Run as administrator)
2. Open the CPSettings.xml file from the installation directory
3. Make your changes (see configuration below)
4. Save the file
5. Lock the computer (Win + L) or restart to see changes

---

### Step 3: Configure Required Settings

**Minimum Required Configuration**:

At minimum, you must configure these two URLs:

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- REQUIRED: URL for password reset portal -->
    <ResetMyPasswordUrl value="https://your-password-portal.com/reset" />

    <!-- REQUIRED: URL for account unlock portal -->
    <UnlockMyAccountUrl value="https://your-password-portal.com/unlock" />

    <!-- All other settings below are optional and have defaults -->
    <WindowTitle value="Netwrix Directory Manager" />
    <CPTitle value="Netwrix Directory Manager" />
    <ForgetPasswordText value="Forgot my password?" />
    <UnlockAccountText value="Unlock my account" />
    <Log value="false" />
</CPSettings>
```

**Replace the URLs**:
- Replace `https://your-password-portal.com/reset` with your actual password reset portal URL
- Replace `https://your-password-portal.com/unlock` with your actual account unlock portal URL
- Both URLs should use HTTPS for security (HTTP is supported but not recommended)

**⚠️ Common Mistake**: Using placeholder URLs like `https://google.com` or `https://localhost`. Use your actual portal URLs instead.

---

### Step 4: Verify Installation

After saving the configuration and restarting (or locking the screen):

1. **Lock your computer** (press Win + L)

2. **Expected Behavior**:
   - You should see the standard Windows login screen
   - Below or alongside your user account, you should see the Netwrix credential provider tile
   - The tile should display:
     - The custom title you configured (`CPTitle`)
     - Two options:
       - "Forgot my password?" (or your custom text)
       - "Unlock my account" (or your custom text)
     - Your custom logo if configured

3. **Visual Confirmation**:
   ```
   [Your User Account Tile]

   [Netwrix Directory Manager Tile]
   → Forgot my password?
   → Unlock my account
   ```

4. **Test the Functionality**:
   - Click "Forgot my password?"
   - A browser window should open displaying your password reset portal
   - The URL should match your `ResetMyPasswordUrl` setting

---

### Step 5: Test Password Reset (Optional but Recommended)

1. Click "Forgot my password?" from the login screen
2. Verify that:
   - A browser window opens
   - Your password reset portal loads correctly
   - You can navigate through the reset process
   - SSL certificate is valid (if using HTTPS)

3. If the portal doesn't load:
   - Check the URLs in CPSettings.xml
   - Verify network connectivity
   - Check firewall settings
   - See [Troubleshooting](#troubleshooting--faq) section

---

### Next Steps

**Basic setup is complete.** You now have a working credential provider.

**Optional Next Steps**:
- [Configure filtering](#credential-provider-filtering) to control which other login options appear
- [Customize the appearance](#ui-customization) with logos and custom text
- [Configure proxy settings](#network--proxy-settings) if behind a corporate proxy
- [Deploy via GPO](#step-1a-enterprise-deployment-via-group-policy) for enterprise environments
- [Enable logging](#logging-and-debugging) for troubleshooting

---

## Configuration Methods

You can configure the Netwrix Directory Manager Credential Provider with three methods, listed in order of precedence:

### 1. Group Policy (Highest Priority)

**Registry Path**:
```
HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings
```

**Use When**:
- Managing multiple computers in an Active Directory environment
- Enforcing configuration across an organization
- Preventing local administrators from changing settings

**Precedence**: Settings configured via Group Policy override all other configuration methods.

**Example GPO Configuration**:
1. Open Group Policy Management Console (GPMC)
2. Create or edit a GPO
3. Navigate to: Computer Configuration → Preferences → Windows Settings → Registry
4. Add registry values under the policy path above

---

### 2. CPSettings.xml (Medium Priority)

**File Location**:
```
C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml
```

**Use When**:
- Initial setup and testing
- Standalone deployments
- Providing default values during installation

**Precedence**: The Credential Provider uses a setting from CPSettings.xml only when Group Policy doesn't define it. A setting in CPSettings.xml overrides the same setting in the local registry.

:::note
This file is installed with the Credential Provider and contains default values. It's the easiest method for first-time configuration.
:::

:::warning
If a setting is in `CPSettings.xml`, a local registry value for it has no effect. Remove the setting from `CPSettings.xml` to use the registry value.
:::

---

### 3. Local Registry (Lowest Priority)

**Registry Path**:
```
HKEY_LOCAL_MACHINE\SOFTWARE\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings
```

**Use When**:
- Configuring a single computer
- Providing fallback values for settings that CPSettings.xml doesn't define
- Managing standalone computers

**Precedence**: The Credential Provider uses a setting from this key only when neither Group Policy nor CPSettings.xml defines it.

**How to Configure**:
1. Open Registry Editor (regedit.exe) as Administrator
2. Navigate to the registry path above
3. Create or modify String (REG_SZ) values
4. Restart or lock the computer to apply changes

**Example Registry Values**:
```
ResetMyPasswordUrl (REG_SZ) = "https://portal.company.com/reset"
UnlockMyAccountUrl (REG_SZ) = "https://portal.company.com/unlock"
WindowTitle (REG_SZ) = "Company Password Reset"
Log (REG_SZ) = "true"
```

---

### Configuration Priority Summary

When the credential provider starts, it reads settings in this order:

```
1. Group Policy Registry (Policies key)
   ↓ (if not found)
2. CPSettings.xml file
   ↓ (if not found)
3. Local Registry (Software key)
   ↓ (if not found)
4. Hard-coded defaults in the DLL
```

**💡 Best Practice**:
- Use **CPSettings.xml** for initial setup, testing, and single-computer deployments
- Use **Local Registry** only for settings that CPSettings.xml doesn't define
- Use **Group Policy** for enterprise-wide deployments

---

## Configuration Reference

This section provides detailed information about all available configuration settings.

### Defaults & Required Settings

| Setting | Required | Default Value | Description |
|---------|----------|---------------|-------------|
| `ResetMyPasswordUrl` | ✅ Yes | (none) | URL for password reset portal |
| `UnlockMyAccountUrl` | ✅ Yes | (none) | URL for account unlock portal |
| `CPTitle` | ❌ No | "Netwrix Directory Manager" | Tile title on login screen |
| `ForgetPasswordText` | ❌ No | "Forgot my password?" | Text for reset button |
| `UnlockAccountText` | ❌ No | "Unlock my account" | Text for unlock button |
| `Log` | ❌ No | "false" | Enable/disable logging |
| `DisableAutoFilter` | ❌ No | "false" | Disable automatic filtering |
| `OtherUserText` | ❌ No | "Other user" | Label for the "Other user" option |
| `FilterPLAP`, `FilterChangePassword`, `FilterCredUI` | ❌ No | (none) | Providers to hide on the PLAP, change-password, and CredUI screens |
| `CEFLanguage` | ❌ No | "en" | Embedded browser language (two-letter ISO 639-1 code) |

**⚠️ Important**: You MUST configure both `ResetMyPasswordUrl` and `UnlockMyAccountUrl` for the credential provider to function properly.

---

### Basic Settings

#### ResetMyPasswordUrl
- **Type**: String (URL)
- **Required**: Yes
- **Default**: None (must be configured)
- **Description**: The URL of your password reset web portal
- **Example**: `https://passwordreset.company.com/reset`
- **Notes**:
  - Must be a valid HTTP or HTTPS URL
  - HTTPS strongly recommended for security
  - This URL opens when user clicks "Forgot my password?"

```xml
<ResetMyPasswordUrl value="https://passwordreset.company.com/reset" />
```

---

#### UnlockMyAccountUrl
- **Type**: String (URL)
- **Required**: Yes
- **Default**: None (must be configured)
- **Description**: The URL of your account unlock web portal
- **Example**: `https://passwordreset.company.com/unlock`
- **Notes**:
  - Must be a valid HTTP or HTTPS URL
  - HTTPS strongly recommended for security
  - This URL opens when user clicks "Unlock my account"
  - Can be the same as ResetMyPasswordUrl if your portal handles both functions

```xml
<UnlockMyAccountUrl value="https://passwordreset.company.com/unlock" />
```

---

### UI Customization


#### CPTitle
- **Type**: String
- **Required**: No
- **Default**: "Netwrix Directory Manager"
- **Description**: Title displayed on the credential provider tile at the login screen
- **Example**: `Company Self-Service`
- **Notes**: Keep this short (20-30 characters max) for best display

```xml
<CPTitle value="Acme Corp Self-Service" />
```

---

#### ForgetPasswordText
- **Type**: String
- **Required**: No
- **Default**: "Forgot my password?"
- **Description**: Text displayed for the password reset option
- **Example**: `Reset Password`

```xml
<ForgetPasswordText value="Reset My Password" />
```

---

#### UnlockAccountText
- **Type**: String
- **Required**: No
- **Default**: "Unlock my account"
- **Description**: Text displayed for the account unlock option
- **Example**: `Unlock Account`

```xml
<UnlockAccountText value="Unlock My Account" />
```

---

#### OtherUserText
- **Type**: String
- **Required**: No
- **Default**: "Other user"
- **Description**: Label for the option that lets a different user sign in. It appears on the logon screen after the Credential Provider name

```xml
<OtherUserText value="Other user" />
```

---

#### ImageFile
- **Type**: String (filename)
- **Required**: No
- **Default**: "logo.bmp"
- **Description**: Logo image displayed on the credential provider tile
- **Supported Formats**: BMP, PNG, JPG
- **Recommended Size**: 128x128 pixels
- **Location**: Must be in the installation directory
- **Example**: `company-logo.bmp`

```xml
<ImageFile value="company-logo.bmp" />
```

**How to Use Custom Logo**:
1. Create a 128x128 pixel BMP, PNG, or JPG image
2. Copy the image file to: `C:\Program Files\Imanami\Password Center Client (x64)\`
3. Update the `ImageFile` setting with your filename
4. Lock/unlock the computer to see changes

---


### Credential Provider Filtering

Filtering controls which other Windows credential providers (login methods) are visible when the Netwrix credential provider is active.

#### Understanding Filtering

**What is Filtering?**
By default, Windows displays all registered credential providers on the login screen (password, PIN, Windows Hello, etc.). Use filtering to:
- Hide specific credential providers in certain scenarios
- Simplify the login screen by showing only relevant options
- Create a cleaner user experience

**When is Filtering Applied?**
- **Logon Scenario**: When the computer starts or after logout
- **Unlock Scenario**: When the workstation is locked (Win + L)

---

#### DisableAutoFilter
- **Type**: Boolean (true/false)
- **Required**: No
- **Default**: "false"
- **Description**: Controls whether automatic filtering is enabled

**Values**:
- `false` (default): Filtering is enabled. Other credential providers are filtered based on FilterLogon and FilterUnlock settings
- `true`: Filtering is disabled. All Windows credential providers appear on the login screen

```xml
<DisableAutoFilter value="false" />
```

**When to Use**:
- Set to `false` for production (recommended): Provides a controlled, simplified login experience
- Set to `true` for troubleshooting: See all credential providers for debugging purposes

**Visual Example**:

```
DisableAutoFilter = false (Filtering Enabled):
┌─────────────────────────────┐
│  Windows Login Screen       │
├─────────────────────────────┤
│  [User Account]             │
│  [Netwrix Self-Service]     │
│    → Reset Password         │
│    → Unlock Account         │
└─────────────────────────────┘

DisableAutoFilter = true (Filtering Disabled):
┌─────────────────────────────┐
│  Windows Login Screen       │
├─────────────────────────────┤
│  [User Account]             │
│  [Netwrix Self-Service]     │
│  [Windows Hello Face]       │
│  [PIN]                      │
│  [Fingerprint]              │
└─────────────────────────────┘
```

---


#### FilterLogon
- **Type**: String (semicolon-separated CLSIDs)
- **Required**: No
- **Default**: (list of common credential provider CLSIDs)
- **Description**: Specifies which credential providers to filter (hide) during logon scenario

**Format**:
```xml
<FilterLogon value="CLSID1;CLSID2;CLSID3" />
```

**Common CLSIDs to Filter**:
```xml
<FilterLogon value="{2135F72A-90B5-4ED3-A7F1-8BB705AC276A};{25CBB996-92ED-457E-B28C-4774084BD562};{3DD6BEC0-8193-4FFE-AE25-E08E39EA4063};{4DA7114C-DE47-43BF-A644-62876DCC2A72};{8AF662BF-65A0-4D0A-A540-A338A999D36F};{8FD7E19C-3BF7-489B-A72C-846AB3678C96};{BEC09223-B018-416D-A0AC-523971B639F5};{C5D7540A-CD51-453B-B22B-05305BA03F07};{C885AA15-1764-4293-B82A-0586ADD46B35};{D6886603-9D2F-4EB2-B667-1971041FA96B};{F64945DF-4FA9-4068-A2FB-61AF319EDD33};{F8A0B131-5F68-486C-8040-7E8FC3C85BB6}" />
```

**What These CLSIDs Represent**:
- `{2135F72A-90B5-4ED3-A7F1-8BB705AC276A}` - Picture Password
- `{8AF662BF-65A0-4D0A-A540-A338A999D36F}` - Fingerprint
- `{BEC09223-B018-416D-A0AC-523971B639F5}` - Windows Hello Face
- `{D6886603-9D2F-4EB2-B667-1971041FA96B}` - PIN
- (Additional CLSIDs for other credential providers)

**💡 Tip**: The default value filters most alternative credential providers, leaving only standard password login and the Netwrix provider visible.

---

#### FilterUnlock
- **Type**: String (semicolon-separated CLSIDs)
- **Required**: No
- **Default**: (same as FilterLogon)
- **Description**: Specifies which credential providers to filter during workstation unlock scenario

**Usage**: Typically set to the same value as FilterLogon unless you want different filtering behavior when unlocking vs. logging on.

```xml
<FilterUnlock value="{2135F72A-90B5-4ED3-A7F1-8BB705AC276A};{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```

**Example Scenario**:
You might want to allow Windows Hello Face during logon but not during unlock:
- `FilterLogon`: Don't include Windows Hello CLSID → Hello appears during logon
- `FilterUnlock`: Include Windows Hello CLSID → Hello hidden during unlock

---

#### FilterPLAP
- **Type**: String (semicolon-separated CLSIDs)
- **Required**: No
- **Default**: (empty)
- **Description**: Specifies which credential providers to hide on the Pre-Logon Access Provider (PLAP) screen

```xml
<FilterPLAP value="{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```

---

#### FilterChangePassword
- **Type**: String (semicolon-separated CLSIDs)
- **Required**: No
- **Default**: (empty)
- **Description**: Specifies which credential providers to hide on the change-password screen

```xml
<FilterChangePassword value="{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```

---

#### FilterCredUI
- **Type**: String (semicolon-separated CLSIDs)
- **Required**: No
- **Default**: (empty)
- **Description**: Specifies which credential providers to hide on the CredUI screen (credential prompts inside applications)

```xml
<FilterCredUI value="{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```

---

### Network & Proxy Settings

If your organization uses a proxy server for internet access, configure these settings:

#### ProxyServer
- **Type**: String (hostname or IP)
- **Required**: No (only if using proxy)
- **Default**: Empty (no proxy)
- **Description**: Hostname or IP address of the proxy server
- **Example**: `proxy.company.com` or `10.0.0.1`

```xml
<ProxyServer value="proxy.company.com" />
```

---

#### ProxyPort
- **Type**: String (port number)
- **Required**: No (only if using proxy)
- **Default**: Empty
- **Description**: Port number of the proxy server
- **Example**: `8080`, `3128`

```xml
<ProxyPort value="8080" />
```

---

#### ProxyType
- **Type**: String
- **Required**: No
- **Default**: Empty (direct connection)
- **Description**: Type of proxy configuration

**Supported Values**:
- `http` - HTTP proxy
- `https` - HTTPS proxy
- `socks` - SOCKS proxy
- `pac` - Proxy Auto-Configuration file

```xml
<ProxyType value="http" />
```

---

#### ProxyPacUrl
- **Type**: String (URL)
- **Required**: No (only if using PAC file)
- **Default**: Empty
- **Description**: URL to a Proxy Auto-Configuration (PAC) file
- **Example**: `http://proxy.company.com/proxy.pac`

```xml
<ProxyPacUrl value="http://proxy.company.com/proxy.pac" />
```

**When to Use**: If your organization uses a PAC file for proxy configuration, specify the PAC file URL here.

---

#### ProxyUserName
- **Type**: String
- **Required**: No (only if proxy requires authentication)
- **Default**: Empty
- **Description**: Username for proxy authentication

```xml
<ProxyUserName value="proxyuser" />
```

---

#### ProxyPassword
- **Type**: String
- **Required**: No (only if proxy requires authentication)
- **Default**: Empty
- **Description**: Password for proxy authentication

```xml
<ProxyPassword value="password123" />
```


---

#### Complete Proxy Configuration Example

```xml
<!-- HTTP Proxy with Authentication -->
<ProxyServer value="proxy.company.com" />
<ProxyPort value="8080" />
<ProxyType value="http" />
<ProxyUserName value="proxyuser" />
<ProxyPassword value="ProxyPass123" />

<!-- OR: PAC File Configuration -->
<ProxyType value="pac" />
<ProxyPacUrl value="http://proxy.company.com/proxy.pac" />
```

---

### Logging and Debugging

#### Log
- **Type**: Boolean (true/false)
- **Required**: No
- **Default**: "false"
- **Description**: Enable or disable detailed logging

**Values**:
- `false` (default): Logging disabled (recommended for production)
- `true`: Logging enabled (use for troubleshooting)

```xml
<Log value="true" />
```

**Log File Location**:
```
C:\Program Files\Imanami\Password Center Client (x64)\log.txt
```

**What is Logged**:
- Configuration loading and parsing
- Credential provider initialization
- URL loading attempts
- Browser launching events
- Filtering decisions
- Errors and exceptions



**How to Use Logs for Troubleshooting**:
1. Enable logging: `<Log value="true" />`
2. Save CPSettings.xml
3. Restart or lock the computer
4. Reproduce the issue
5. Open `log.txt` in the installation directory
6. Look for ERROR or WARNING entries
7. Share relevant log excerpts with support (redact sensitive information)

---

#### CEFLogMode
- **Type**: String
- **Required**: No
- **Default**: "Error"
- **Description**: Controls Chromium Embedded Framework logging level

**Supported Values**:
- `Error` (default): Logs errors only
- `Info`: Logs informational messages and errors
- `Debug`: Logs debugging detail
- `Verbose`: Logs everything (very verbose)

```xml
<CEFLogMode value="Verbose" />
```

**CEF Log Location**:
```
C:\Program Files\Imanami\Password Center Client (x64)\debug.log
```

**When to Use**:
- Enable when troubleshooting browser rendering issues
- Enable when web pages fail to load
- Use `Verbose` mode only when specifically requested by support
- Set the value back to `Error` after troubleshooting

---

### SSL/Certificate Settings

#### IgnoreCertificateErrors
- **Type**: Boolean (true/false)
- **Required**: No
- **Default**: "false"
- **Description**: Whether to ignore SSL certificate errors

**Values**:
- `false` (default): Enforce SSL certificate validation (recommended)
- `true`: Ignore SSL certificate errors (not recommended)

```xml
<IgnoreCertificateErrors value="false" />
```

**⚠️ SECURITY WARNING**:

Setting this to `true` is a **significant security risk**:
- Disables SSL/TLS certificate validation
- Makes the connection vulnerable to man-in-the-middle attacks
- Allows connections to servers with expired, self-signed, or invalid certificates
- Should **NEVER** be used in production environments

**When You Might See Certificate Errors**:
1. **Self-signed certificates**: Your password reset portal uses a self-signed SSL certificate
2. **Expired certificates**: The portal's SSL certificate has expired
3. **Hostname mismatch**: Accessing the portal via IP instead of hostname
4. **Untrusted CA**: The certificate is issued by a CA not in the Windows trust store

**Recommended Solutions Instead of Ignoring Errors**:

1. **Get a valid SSL certificate** from a trusted Certificate Authority:
   - Let's Encrypt (free)
   - DigiCert, Sectigo, GlobalSign (commercial)

2. **Add self-signed certificate to Windows trust store**:
   - Export the certificate from your portal
   - Import it into: Certificates (Local Computer) → Trusted Root Certification Authorities

3. **Use proper hostname**:
   - Access the portal via its proper FQDN, not IP address
   - Ensure the certificate matches the hostname

4. **For testing only** (temporary workaround):
   ```xml
   <IgnoreCertificateErrors value="true" />
   ```
   **Set this back to `false` before production deployment.**

---

### Advanced Settings

#### WebView
- **Type**: String
- **Required**: No
- **Default**: "cef"
- **Description**: Selects which web rendering engine to use

**Supported Values**:
- `cef` (default): Use Chromium Embedded Framework (recommended)
- `2`: Use Microsoft IE (legacy option)

```xml
<WebView value="cef" />
```

**Recommendation**: Keep the default value (`cef`) unless specifically instructed by support.

---

#### CEFLanguage
- **Type**: String (language code)
- **Required**: No
- **Default**: "en"
- **Description**: Language of the embedded browser. Use a two-letter ISO 639-1 language code

**Supported Values**: Two-letter ISO 639-1 codes, for example `en` (English), `fr` (French), `de` (German), and `es` (Spanish)

```xml
<CEFLanguage value="fr" />
```


---

## Common Deployment Scenarios

This section provides ready-to-use configuration examples for typical deployment scenarios.

---

### Scenario 1: Small Business (Basic Setup)

**Environment**:
- Single location
- 10-50 computers
- Direct internet connection (no proxy)
- Password reset portal: `https://reset.company.com`

**Configuration** (CPSettings.xml):

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- Basic Configuration -->
    <ResetMyPasswordUrl value="https://reset.company.com" />
    <UnlockMyAccountUrl value="https://reset.company.com" />

    <!-- Company Branding -->
    <WindowTitle value="Company Password Reset" />
    <CPTitle value="Company Self-Service" />
    <ImageFile value="logo.bmp" />

    <!-- Keep it simple - default filtering -->
    <DisableAutoFilter value="false" />

    <!-- No proxy needed -->
    <!-- Logging disabled for production -->
    <Log value="false" />
</CPSettings>
```

**Deployment Steps**:
1. Run `PasswordCenterClientBundle.exe` on each computer
2. Copy company logo as `logo.bmp` to installation directory
3. Edit CPSettings.xml with settings above
4. Restart computers
5. Test on one computer before rolling out to all

---

### Scenario 2: Enterprise with Group Policy

**Environment**:
- Multiple locations
- 500+ computers
- Active Directory domain
- Password reset portal: `https://selfservice.enterprise.com`
- Corporate proxy server

**Deployment Method**: Group Policy

**GPO Configuration Steps**:

1. **Create GPO**:
   - Open Group Policy Management Console
   - Create new GPO: "Netwrix Credential Provider Configuration"

2. **Configure Registry Settings**:
   - Edit GPO → Computer Configuration → Preferences → Windows Settings → Registry
   - Target Path: `HKLM\SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings`

3. **Add Registry Values**:

| Name | Type | Value |
|------|------|-------|
| ResetMyPasswordUrl | REG_SZ | https://selfservice.enterprise.com/reset |
| UnlockMyAccountUrl | REG_SZ | https://selfservice.enterprise.com/unlock |
| WindowTitle | REG_SZ | Enterprise Self-Service |
| CPTitle | REG_SZ | IT Self-Service |
| DisableAutoFilter | REG_SZ | false |
| ProxyServer | REG_SZ | proxy.enterprise.com |
| ProxyPort | REG_SZ | 8080 |
| ProxyType | REG_SZ | http |
| Log | REG_SZ | false |

4. **Deploy the bundle**:
   - Use the [PowerShell startup script](#1-deploy-with-the-powershell-startup-script) or Intune
   - Link GPO to appropriate OUs
   - Force group policy update: `gpupdate /force`

**Benefits of GPO Deployment**:
- Centralized configuration management
- Consistent settings across all computers
- Easy to update settings organization-wide
- Prevents local administrators from changing settings
- Automatic application to new computers

---

### Scenario 3: Enterprise with Proxy + Authentication

**Environment**:
- Corporate proxy with authentication required
- Password reset portal: `https://passwordreset.company.com`

**Configuration** (CPSettings.xml or GPO):

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- Portal URLs -->
    <ResetMyPasswordUrl value="https://passwordreset.company.com/reset" />
    <UnlockMyAccountUrl value="https://passwordreset.company.com/unlock" />

    <!-- Proxy Configuration -->
    <ProxyServer value="proxy.company.com" />
    <ProxyPort value="8080" />
    <ProxyType value="http" />
    <ProxyUserName value="serviceaccount" />
    <ProxyPassword value="ServicePassword123" />

    <!-- UI Customization -->
    <WindowTitle value="Company IT Services" />
    <CPTitle value="Self-Service" />

    <!-- Standard Configuration -->
    <DisableAutoFilter value="false" />
    <Log value="false" />
</CPSettings>
```

**⚠️ Security Recommendations**:
1. Use a dedicated service account for proxy authentication
2. Grant only proxy access permissions to this account
3. Rotate password regularly
4. Use Group Policy to deploy (more secure than local file)
5. Consider using proxy servers that support Windows integrated authentication

---

### Scenario 4: Testing/Development Environment

**Environment**:
- Test environment
- Need detailed logging
- Testing with self-signed certificates
- Single test machine

**Configuration** (CPSettings.xml):

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- Test Portal URLs -->
    <ResetMyPasswordUrl value="https://test-portal.company.local/reset" />
    <UnlockMyAccountUrl value="https://test-portal.company.local/unlock" />

    <!-- Development Settings -->
    <WindowTitle value="TEST - Password Reset" />
    <CPTitle value="TEST - Self-Service" />

    <!-- Enable All Logging -->
    <Log value="true" />
    <CEFLogMode value="Verbose" />

    <!-- Disable Filtering (show all credential providers) -->
    <DisableAutoFilter value="true" />

    <!-- Allow Self-Signed Certificates (TEST ONLY!) -->
    <IgnoreCertificateErrors value="true" />
</CPSettings>
```

**⚠️ WARNING**: This configuration is for testing only. Never use it in production.

**Testing Checklist**:
- [ ] Credential provider tile appears on login screen
- [ ] "Forgot my password?" opens correct URL
- [ ] "Unlock my account" opens correct URL
- [ ] Browser window displays portal correctly
- [ ] Can complete password reset process
- [ ] Check log.txt for any errors
- [ ] Test with and without filtering enabled
- [ ] Verify behavior matches production expectations

**Before Moving to Production**:
```xml
<!-- Change these back to secure values -->
<Log value="false" />
<CEFLogMode value="Error" />
<IgnoreCertificateErrors value="false" />
<DisableAutoFilter value="false" />
```

---

### Scenario 5: High Security Environment

**Environment**:
- Financial or healthcare organization
- Strict security requirements
- All connections must use HTTPS
- Audit logging required
- Minimal credential provider exposure

**Configuration**:

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- HTTPS Only URLs -->
    <ResetMyPasswordUrl value="https://secure-reset.company.com/reset" />
    <UnlockMyAccountUrl value="https://secure-reset.company.com/unlock" />

    <!-- UI Configuration -->
    <WindowTitle value="Secure Password Reset" />
    <CPTitle value="Authorized Access" />
    <ForgetPasswordText value="Reset Password" />
    <UnlockAccountText value="Unlock Account" />

    <!-- Security Settings -->
    <IgnoreCertificateErrors value="false" />

    <!-- Filter Everything Except Password and Netwrix -->
    <AllowedCP value="{60b78e88-ead8-445c-9cfd-0b87f74ea6cd};{c8765b62-7058-4d7f-9421-11a75d623206}" />

    <!-- Enable Audit Logging -->
    <Log value="true" />
    <CEFLogMode value="Verbose" />
</CPSettings>
```

**Additional Security Measures**:
1. Deploy via Group Policy (prevents local tampering)
2. Use valid SSL certificates from trusted CA
3. Enable Windows Event Log monitoring
4. Restrict physical access to log files
5. Regular security audits of configuration
6. Monitor log files for suspicious activity
7. Use multi-factor authentication on password reset portal

---

### Scenario 6: Kiosk or Shared Computer

**Environment**:
- Shared computer in lobby or common area
- Multiple users throughout the day
- Limited credential provider options needed

**Configuration**:

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- Portal URLs -->
    <ResetMyPasswordUrl value="https://reset.company.com" />
    <UnlockMyAccountUrl value="https://reset.company.com" />

    <!-- Simple UI -->
    <WindowTitle value="Password Help" />
    <CPTitle value="Need Help?" />
    <ForgetPasswordText value="I forgot my password" />

    <!-- Only show standard password and self-service -->
    <AllowedCP value="{60b78e88-ead8-445c-9cfd-0b87f74ea6cd};{c8765b62-7058-4d7f-9421-11a75d623206}" />

    <!-- No logging (privacy) -->
    <Log value="false" />
</CPSettings>
```

**Additional Kiosk Configuration**:
- Enable automatic logoff after inactivity
- Disable or hide unlock option (show only reset)
- Lock down browser navigation (if supported by portal)
- Clear browser cache periodically

---

## Troubleshooting & FAQ

This section addresses common issues and frequently asked questions.

---

### Frequently Asked Questions (FAQ)

#### Q1: Location of the CPSettings.xml file

**Answer**:
```
C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml
```

This file is created during installation if it exists within the same directory as the installer. You need administrator privileges to edit it.

**How to Find It**:
1. Open File Explorer
2. Navigate to: `C:\Program Files\Imanami\`
3. Open the `Password Center Client (x64)` folder
4. Look for `CPSettings.xml`

**If File is Missing**:
- Reinstall the credential provider
- Check if installation completed successfully
- Verify you're looking in the correct directory

---

#### Q2: Changes to CPSettings.xml not taking effect

**Answer**: Changes to configuration require refreshing the login screen.

**To Apply Changes**:

**Option 1: Lock and Unlock**:
1. Save CPSettings.xml
2. Press `Win + L` to lock
3. Press `Ctrl + Alt + Del`, then press Escape
4. Lock again (`Win + L`)
5. Changes should now be visible

**Option 2: Restart Computer** (most reliable):
1. Save CPSettings.xml
2. Restart the computer
3. Changes will be applied on next login screen

**Option 3: Restart Windows Logon Process** (advanced):
1. Open Task Manager as Administrator
2. Go to Details tab
3. Find `winlogon.exe`
4. End process (will restart automatically)
5. ⚠️ Use with caution - may log you out

**Note**: Group Policy settings override CPSettings.xml, and CPSettings.xml overrides the local registry.

---

#### Q3: The credential provider tile doesn't appear on the login screen

**Troubleshooting Steps**:

1. **Verify Installation**:
   - Check if files exist in: `C:\Program Files\Imanami\Password Center Client (x64)\`
   - Verify `Imanami.PasswordCenter.Credential64.dll` is present

2. **Check Registry Registration**:
   - Open Registry Editor (regedit.exe)
   - Navigate to: `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}`
   - Verify the key exists
   - Check if default value is: "Imanami.PasswordCenter.Credential64"

3. **Verify DLL Registration**:
   - Open Command Prompt as Administrator
   - Run: `reg query "HKLM\SOFTWARE\Classes\CLSID\{c8765b62-7058-4d7f-9421-11a75d623206}"`
   - Should show InprocServer32 pointing to the DLL

4. **Check Event Logs**:
   - Open Event Viewer
   - Navigate to: Windows Logs → System
   - Look for errors related to credential providers or winlogon

5. **Try Reinstalling**:
   - Uninstall the credential provider
   - Restart the computer
   - Reinstall with `PasswordCenterClientBundle.exe`
   - Restart again

6. **Check Group Policy**:
   - Run: `gpresult /h gpreport.html`
   - Open gpreport.html
   - Check for any policies that might disable custom credential providers

---

#### Q4: Browser window opens but portal doesn't load

**Common Causes and Solutions**:

**Cause 1: Incorrect URL**
- Check `ResetMyPasswordUrl` and `UnlockMyAccountUrl` in CPSettings.xml
- Verify URLs are correct (copy-paste from working browser)
- Ensure URLs include `https://` or `http://`
- Test URLs in a regular browser first

**Cause 2: Network Connectivity**
- Ping the portal server from command prompt
- Check firewall settings
- Verify internet connection is working
- Test from the login screen user context (not your user context)

**Cause 3: Proxy Issues**
- If behind a proxy, configure proxy settings in CPSettings.xml
- Verify proxy server address and port are correct
- Check if proxy requires authentication
- Test proxy settings in regular browser first

**Cause 4: SSL Certificate Errors**
- Enable logging: `<Log value="true" />`
- Check log.txt for certificate errors
- Verify portal has valid SSL certificate
- See [IgnoreCertificateErrors](#ignorecertificateerrors) section for handling certificate issues

**Debugging Steps**:
1. Enable logging in CPSettings.xml
2. Reproduce the issue
3. Check `log.txt` in installation directory
4. Look for errors related to URL loading
5. Test the URL in a regular browser from the same computer

---

#### Q5: Hiding Windows Hello or PIN options

**Answer**: Use the `FilterLogon` and `FilterUnlock` settings to hide specific credential providers.

**Example - Hide Windows Hello Face and PIN**:

```xml
<FilterLogon value="{BEC09223-B018-416D-A0AC-523971B639F5};{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
<FilterUnlock value="{BEC09223-B018-416D-A0AC-523971B639F5};{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```

Where:
- `{BEC09223-B018-416D-A0AC-523971B639F5}` = Windows Hello Face
- `{D6886603-9D2F-4EB2-B667-1971041FA96B}` = PIN

**Alternative - Show Only Specific Providers**:

```xml
<AllowedCP value="{60b78e88-ead8-445c-9cfd-0b87f74ea6cd};{c8765b62-7058-4d7f-9421-11a75d623206}" />
```

This shows only:
- Standard password login (`{60b78e88-ead8-445c-9cfd-0b87f74ea6cd}`)
- Netwrix credential provider (`{c8765b62-7058-4d7f-9421-11a75d623206}`)

See [Credential Provider Filtering](#credential-provider-filtering) section for complete list of CLSIDs.

---

#### Q6: Using the same portal URL for reset and unlock

**Answer**: Yes. If your password reset portal handles both functions, you can use the same URL:

```xml
<ResetMyPasswordUrl value="https://portal.company.com" />
<UnlockMyAccountUrl value="https://portal.company.com" />
```

Many self-service portals automatically detect whether the user needs password reset or account unlock based on their account status.

**Alternative**: Use different paths on the same server:

```xml
<ResetMyPasswordUrl value="https://portal.company.com/reset" />
<UnlockMyAccountUrl value="https://portal.company.com/unlock" />
```

---

#### Q7: Deploying to multiple computers

**Answer**: There are several deployment methods:

**Method 1: Group Policy PowerShell startup script** (Recommended for AD environments)
1. Copy the bundle, `CPSettings.xml`, `logo.bmp`, and [Deploy-CredentialProvider.ps1](/files/directorymanager/Deploy-CredentialProvider.ps1) to a network share
2. Give Domain Computers Read access to the share
3. Add the script as a computer startup script in a GPO linked to the target OU
4. Configure settings via Group Policy (see [Scenario 2](#scenario-2-enterprise-with-group-policy))

For the full procedure, see [Deploy with the PowerShell startup script](#1-deploy-with-the-powershell-startup-script).

**Method 2: Intune**
1. Package `PasswordCenterClientBundle.exe` as an `.intunewin` file
2. Create a Win32 app with the install, uninstall, and detection rules
3. Assign it to device groups

For the full procedure, see [Step 1B](#step-1b-enterprise-deployment-via-microsoft-intune-entra-id).


**Method 3: Manual Installation** (Small deployments)
1. Copy the bundle to each computer
2. Run `PasswordCenterClientBundle.exe` as administrator on each computer
3. Configure CPSettings.xml on each computer
4. Restart computers

---

#### Q8: Enabling logging for troubleshooting

**Answer**:

**Step 1: Enable Logging in Configuration**

Edit CPSettings.xml:
```xml
<Log value="true" />
<CEFLogMode value="Verbose" />
```

**Step 2: Apply Changes**
- Save the file
- Restart the computer or lock/unlock twice

**Step 3: Reproduce the Issue**
- Trigger the problem you're troubleshooting
- Interact with the credential provider

**Step 4: Collect Log Files**

Log files are located in the installation directory:
```
C:\Program Files\Imanami\Password Center Client (x64)\log.txt
C:\Program Files\Imanami\Password Center Client (x64)\debug.log (CEF log)
```

**Step 5: Review Logs**
- Open log.txt in Notepad
- Look for ERROR or WARNING entries
- Check timestamps to find relevant entries
- Note any error codes or messages

**Step 6: Disable Logging After Troubleshooting**
```xml
<Log value="false" />
<CEFLogMode value="Error" />
```

**⚠️ Important**:
- Delete log files after troubleshooting (may contain sensitive info)
- Don't leave logging enabled in production (performance impact)

---

#### Q9: SSL certificate errors appear when accessing the portal

**Answer**: This usually means your password reset portal uses:
- Self-signed SSL certificate
- Expired certificate
- Certificate from untrusted CA
- Certificate hostname doesn't match

**✅ Recommended Solutions** (in order of preference):

**Solution 1: Get Valid SSL Certificate**
- Obtain certificate from trusted CA (Let's Encrypt, DigiCert, etc.)
- Install on your password reset portal
- Problem solved permanently

**Solution 2: Add Certificate to Windows Trust Store**
1. Export the certificate from your portal
2. Copy certificate to the computer
3. Open Certificate Manager: Run → `certlm.msc`
4. Navigate to: Trusted Root Certification Authorities → Certificates
5. Right-click → All Tasks → Import
6. Import the certificate
7. Restart computer

**Solution 3: Use Proper Hostname**
- Access portal via its proper domain name, not IP address
- Ensure certificate matches the hostname exactly

**❌ NOT Recommended: Ignore Certificate Errors**

Only as a temporary workaround for testing:
```xml
<IgnoreCertificateErrors value="true" />
```

**⚠️ WARNING**: This setting is insecure. See [IgnoreCertificateErrors](#ignorecertificateerrors) for security implications.

---

#### Q10: Upgrading to a newer version

**Answer**: Back up your configuration, place `CPSettings.xml` in the same folder as the new bundle, and run the new bundle.

**Upgrade Procedure**:

1. **Back Up Current Configuration**:
   - Copy `CPSettings.xml` from `C:\Program Files\Imanami\Password Center Client (x64)\` to a safe location
   - Export registry settings (if using GPO)

2. **Copy CPSettings.xml Next to the New Bundle**:
   - Copy the backed-up `CPSettings.xml` into the same folder as the new `PasswordCenterClientBundle.exe`

3. **Install the New Version**:
   - Run the new `PasswordCenterClientBundle.exe`. The 3.1.1 bundle removes version 3.1.0 automatically
   - Restart the computer

**For Enterprise Deployments**:
- GPO: replace the bundle on the share and set `TargetVersion` in the script's `param` block to the new version. At the next startup, the script uninstalls the old version and installs the new one
- Intune: add the old app on the **Supersedence** page of the new app, with **Uninstall previous version** set to **Yes**
- Test with a pilot group before rolling out organization-wide

See [Upgrade Policy](#upgrade-policy) for details.

---

#### Q11: Restarting after changing configuration

**Answer**: It depends on what you changed and how:

**Requires Restart**:
- ✅ Installing/uninstalling the credential provider
- ✅ First-time configuration
- ✅ Changing filtering settings (FilterLogon, FilterUnlock, AllowedCP)
- ✅ When in doubt, restart to be safe

**May Not Require Restart** (lock/unlock may be sufficient):
- URL changes (ResetMyPasswordUrl, UnlockMyAccountUrl)
- UI customization (titles, text)
- Logging settings
- Proxy settings

**Recommended**:
- For critical changes: **Restart the computer**
- For testing: **Lock/Unlock** and test
- For production: **Always restart** to ensure changes are fully applied

---

### Common Error Messages

#### Error: "The page can't be displayed"

**Cause**: Network connectivity or proxy issues

**Solutions**:
1. Verify internet connection is working
2. Check firewall settings - allow outbound HTTPS (port 443)
3. Configure proxy settings if behind corporate proxy
4. Test URL in regular browser
5. Check Windows Event Log for network-related errors

---

#### Error: "This site isn't secure" or Certificate Error

**Cause**: SSL certificate validation failed

**Solutions**:
1. Install valid SSL certificate on portal (best solution)
2. Add self-signed certificate to Windows trust store
3. Verify accessing portal via correct hostname (not IP)
4. For testing only: temporarily set `<IgnoreCertificateErrors value="true" />`

---

#### Error: Login screen appears blank or freezes

**Cause**: Credential provider DLL failed to load or crashed

**Solutions**:
1. Check Windows Event Log:
   - Windows Logs → System
   - Look for winlogon or credential provider errors
2. Verify DLL exists: `C:\Program Files\Imanami\Password Center Client (x64)\Imanami.PasswordCenter.Credential64.dll`
3. Check Visual C++ 2026 Redistributable is installed
4. Reinstall credential provider
5. Boot in Safe Mode to access system if locked out

**⚠️ Important**: If locked out of system, see [Emergency Removal](#rollback-scenario-3-emergency-removal-system-locked-out) below.

---

#### Error: "Access Denied" when editing CPSettings.xml

**Cause**: Insufficient permissions

**Solutions**:
1. Open Notepad as Administrator:
   - Right-click Notepad
   - Select "Run as administrator"
2. Then open CPSettings.xml from within Notepad
3. Or use elevated Command Prompt:
   ```cmd
   notepad "C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml"
   ```

---

### Advanced Troubleshooting

#### Collecting Diagnostic Information

When contacting support, collect this information:

**1. Configuration Files**:
```
C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml
```

**2. Log Files** (if logging enabled):
```
C:\Program Files\Imanami\Password Center Client (x64)\log.txt
C:\Program Files\Imanami\Password Center Client (x64)\debug.log
```

**3. Registry Export**:
Open Command Prompt as Administrator:
```cmd
reg export "HKLM\SOFTWARE\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings" CPRegistry.reg
reg export "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}" CPProviderReg.reg
```

**4. Event Logs**:
```cmd
wevtutil epl System SystemLog.evtx
wevtutil epl Application ApplicationLog.evtx
```

**5. Group Policy Report**:
```cmd
gpresult /h GPReport.html
```

**6. Installation Information**:
```powershell
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" | Where-Object { $_.DisplayName -like "*Credential Provider*" } | Select-Object DisplayName, DisplayVersion
```

**⚠️ Redact Sensitive Information**: Before sharing with support, remove:
- Passwords
- Internal URLs/server names
- Usernames
- Internal IP addresses

---

#### Recovery Mode (Locked Out)

If the credential provider causes issues and you're locked out:

**Option 1: Safe Mode**
1. Restart computer
2. Press F8 during boot (or Shift + F8)
3. Select "Safe Mode"
4. Login with administrator account
5. Uninstall credential provider or fix configuration
6. Restart normally

**Option 2: Boot from Recovery Media**
1. Boot from Windows installation media
2. Select "Repair your computer"
3. Choose "Command Prompt"
4. Navigate to credential provider installation folder
5. Rename or delete the DLL:
   ```cmd
   cd "C:\Program Files\Imanami\Password Center Client (x64)"
   ren Imanami.PasswordCenter.Credential64.dll Imanami.PasswordCenter.Credential64.dll.bak
   ```
6. Restart computer

**Option 3: Remote Registry Edit**
1. From another computer on the network
2. Open Registry Editor (regedit.exe)
3. Connect to remote registry:
   - File → Connect Network Registry
   - Enter computer name
4. Navigate to credential provider registration key
5. Delete or rename the key
6. Restart remote computer

---

#### Testing Filtering Behavior

To verify filtering is working correctly:

**Step 1: Disable Filtering**
```xml
<DisableAutoFilter value="true" />
```
- Lock computer
- Note which credential providers appear (should see all)

**Step 2: Enable Filtering with Specific Filter**
```xml
<DisableAutoFilter value="false" />
<FilterLogon value="{D6886603-9D2F-4EB2-B667-1971041FA96B}" />
```
- Lock computer
- PIN provider should be hidden
- Other providers should appear


---

## Security Best Practices

Follow these best practices to ensure secure deployment of the credential provider:

### 1. Use HTTPS for Portal URLs

**✅ DO:**
```xml
<ResetMyPasswordUrl value="https://portal.company.com/reset" />
<UnlockMyAccountUrl value="https://portal.company.com/unlock" />
```

**❌ DON'T:**
```xml
<ResetMyPasswordUrl value="http://portal.company.com/reset" />
```

**Why**: HTTPS encrypts communication between the client and portal, protecting user credentials in transit.

---

### 2. Use Valid SSL Certificates

**✅ DO:**
- Obtain SSL certificates from trusted Certificate Authorities
- Keep certificates up-to-date (monitor expiration)
- Use proper hostname matching
- Implement certificate pinning if available

**❌ DON'T:**
- Use self-signed certificates in production
- Ignore certificate errors with `IgnoreCertificateErrors = true`
- Use expired certificates
- Access portal via IP address instead of hostname

---

### 3. Secure Proxy Credentials

**✅ DO:**
- Use proxy servers with Windows integrated authentication
- If credentials required, deploy via Group Policy (more secure than local file)
- Use dedicated service account with minimal privileges
- Rotate proxy passwords regularly
- Monitor service account for suspicious activity

**❌ DON'T:**
- Store proxy credentials in CPSettings.xml if avoidable
- Use personal accounts for proxy authentication
- Use passwords that don't expire
- Share proxy credentials across multiple services

---

### 4. Restrict File Permissions

**Recommended File Permissions** for CPSettings.xml:

```
C:\Program Files\Imanami\Password Center Client (x64)\CPSettings.xml
- SYSTEM: Full Control
- Administrators: Full Control
- Users: Read only
```

**How to Set**:
1. Right-click CPSettings.xml
2. Properties → Security tab
3. Click "Advanced"
4. Remove all permissions
5. Add:
   - SYSTEM: Full Control
   - Administrators: Full Control
   - Users: Read
6. Disable inheritance
7. Apply changes

**Why**: Prevents non-administrators from modifying configuration or reading proxy credentials.

---

### 5. Control Credential Provider Filtering

**✅ DO:**
- Use filtering to limit credential provider options
- Simplify user experience by showing only necessary options
- Use `AllowedCP` for whitelist approach (more secure)
- Test filtering thoroughly before deployment

**❌ DON'T:**
- Leave `DisableAutoFilter = true` in production
- Expose unnecessary credential providers
- Filter out standard password login (users need a fallback method)

**Recommended Filtering** (show only password and Netwrix):
```xml
<AllowedCP value="{60b78e88-ead8-445c-9cfd-0b87f74ea6cd};{c8765b62-7058-4d7f-9421-11a75d623206}" />
```

---

### 6. Disable Logging in Production

**✅ DO:**
```xml
<Log value="false" />
<CEFLogMode value="Error" />
```

**❌ DON'T:**
- Leave logging enabled in production
- Store logs indefinitely
- Share logs without redacting sensitive information

**Why**:
- Log files may contain sensitive information (URLs, usernames)
- Logging impacts performance
- Logs consume disk space

**When Troubleshooting**:
1. Enable logging temporarily
2. Reproduce issue
3. Collect logs
4. Disable logging immediately
5. Delete logs after analysis

---

### 7. Use Group Policy for Enterprise Deployment

**✅ DO:**
- Deploy configuration via Group Policy
- Use the Group Policy PowerShell startup script to deploy the bundle
- Centralize configuration management
- Prevent local administrators from changing settings

**❌ DON'T:**
- Rely solely on local CPSettings.xml file in enterprise
- Users can modify credential provider settings
- Deploy without testing in pilot group first

**Benefits**:
- Configuration stored in registry (more secure than XML file)
- Centralized management
- Audit trail of changes
- Automatic deployment to new computers

---

### 8. Regular Security Audits

**Audit Checklist**:

- [ ] Review CPSettings.xml or GPO configuration quarterly
- [ ] Verify SSL certificates are valid and up-to-date
- [ ] Check for unauthorized changes to configuration
- [ ] Review Windows Event Logs for credential provider errors
- [ ] Test password reset functionality periodically
- [ ] Verify filtering is working as expected
- [ ] Check file permissions on installation directory
- [ ] Review proxy credentials and rotate if needed
- [ ] Confirm logging is disabled in production
- [ ] Test rollback procedures

---

### 9. Protect Against Brute Force Attacks

**Portal-Side Protections** (implement on your password reset portal):
- Rate limiting on reset attempts
- Account lockout after failed attempts
- CAPTCHA for reset requests
- Multi-factor authentication
- Email/SMS verification
- Audit logging of all reset attempts
- Anomaly detection

**Credential Provider Protections**:
- Enable Windows audit policies to log logon attempts
- Monitor failed login attempts via Event Log
- Deploy alongside Windows account lockout policies

---

### 10. Data Protection Considerations

**Compliance Requirements**:

**GDPR/Privacy**:
- Disable logging in production (logs may contain PII)
- If logging required, implement log retention policy
- Document what data is processed
- Ensure password reset portal complies with data protection regulations

**PCI DSS** (if applicable):
- Use strong SSL/TLS (TLS 1.2 or higher)
- Don't store cardholder data in logs
- Regular security testing
- Strong access controls

**HIPAA** (healthcare):
- Use encrypted connections (HTTPS)
- Implement audit logging on portal side
- Regular security risk assessments
- Business Associate Agreement with portal provider

---

## Rollback Instructions

If the credential provider causes issues or you need to revert changes, follow these procedures:

### Rollback Scenario 1: Undo Configuration Changes

**Situation**: Configuration changes caused unexpected behavior but credential provider works

**Steps**:

1. **Revert to Previous Configuration**:
   - Edit CPSettings.xml
   - Restore previous settings
   - Or delete customizations to use defaults

2. **Or Revert Registry Changes**:
   - Open Registry Editor (regedit.exe)
   - Navigate to: `HKLM\SOFTWARE\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings`
   - Delete modified values
   - Or restore from previous registry export

3. **Or Revert Group Policy**:
   - Open Group Policy Management
   - Edit the GPO
   - Delete or modify credential provider settings
   - Run `gpupdate /force` on client computers

4. **Apply Changes**:
   - Restart computer
   - Verify expected behavior

---

### Rollback Scenario 2: Uninstall Credential Provider

**Situation**: Need to completely remove the credential provider

**Method 1: Uninstall via Control Panel**

1. Open Control Panel
2. Programs and Features (or Apps & Features)
3. Find "Netwrix Directory Manager Credential Provider"
4. Click "Uninstall"
5. Follow uninstall wizard
6. Restart computer

**Method 2: Uninstall via Command Line**

Run the bundle with the `/uninstall` option from the folder that contains `PasswordCenterClientBundle.exe` (the same version that's installed):

```cmd
PasswordCenterClientBundle.exe /uninstall /quiet /norestart
```

Or remove the MSI product directly. The following product code is for version 3.1.1.0. Other versions have a different code.

```cmd
msiexec /x {835DB25B-61E4-484E-BD85-083F05712C14} /quiet /norestart
```

**Method 3: Uninstall via Group Policy**

For enterprise environments where you deployed the credential provider with the [PowerShell startup script](#1-deploy-with-the-powershell-startup-script):

:::warning
The script installs version 3.1.1 on every startup when it doesn't find it. Remove the script from the GPO before you uninstall, or the script installs the Credential Provider again at the next restart.
:::

1. **Open Group Policy Management**:
   - Run: `gpmc.msc`
   - Or: Start → Administrative Tools → Group Policy Management

2. **Remove the startup script**:
   - Right-click the GPO that contains the deployment (for example, "Deploy Netwrix Credential Provider"), and select **Edit**
   - Go to **Computer Configuration** → **Policies** → **Windows Settings** → **Scripts (Startup/Shutdown)** → **Startup**
   - On the **PowerShell Scripts** tab, select `Deploy-CredentialProvider.ps1` and click **Remove**
   - Alternatively, unlink the GPO from the OU

3. **Uninstall the Credential Provider**:
   - Run the Method 2 command on each computer, for example through a one-time startup script or remote management tool
   - Restart each computer after you uninstall the software to remove the links from the Windows logon screen

**Force Immediate Removal on Specific Computers**:

On client computers, administrators can force policy update:
```cmd
gpupdate /force /boot
```

**Verify Removal on Client Machines**:

Check if credential provider has been uninstalled:
```powershell
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" | Where-Object { $_.DisplayName -like "*Credential Provider*" }
```

Or check registry:
```cmd
reg query "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}"
```

If registry key doesn't exist, uninstallation was successful.

**Monitoring Uninstallation Status**:

Check GPO application results:
```cmd
gpresult /h gpreport.html
```
Review the HTML report to verify the startup script is no longer applied.


---

### Rollback Scenario 3: Emergency Removal (System Locked Out)

**Situation**: Credential provider prevents login and need immediate access

**Option 1: Safe Mode**

1. Reboot computer
2. Press F8 during boot (or Shift + Restart → Troubleshoot → Advanced Options → Startup Settings → Restart → F4)
3. Select "Safe Mode"
4. Login with administrator account
5. Uninstall credential provider via Control Panel
6. Restart normally

**Option 2: Manual Removal via Recovery Mode**

1. Boot from Windows installation media
2. Select "Repair your computer"
3. Troubleshoot → Command Prompt
4. Identify Windows drive (usually C:):
   ```cmd
   dir C:\
   ```
5. Navigate to installation folder:
   ```cmd
   cd "C:\Program Files\Imanami\Password Center Client (x64)"
   ```
6. Rename the DLL to disable it:
   ```cmd
   ren Imanami.PasswordCenter.Credential64.dll Imanami.PasswordCenter.Credential64.dll.disabled
   ```
7. Remove registry entries:
   ```cmd
   reg delete "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers\{c8765b62-7058-4d7f-9421-11a75d623206}" /f
   ```
8. Restart:
   ```cmd
   wpeutil reboot
   ```

**Option 3: Remote Registry Edit**

1. From another computer on the network
2. Ensure Remote Registry service is running on target computer
3. Open Registry Editor (regedit.exe)
4. File → Connect Network Registry
5. Enter computer name
6. Navigate to: `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Authentication\Credential Providers`
7. Delete the key: `{c8765b62-7058-4d7f-9421-11a75d623206}`
8. Restart remote computer

---

### Rollback Scenario 4: Restore from Backup

**Situation**: Need to restore entire system configuration

**If you have Registry Backup**:

1. Open Registry Editor (regedit.exe) as Administrator
2. File → Import
3. Select previously exported .reg file
4. Restart computer

**If you have System Restore Point**:

1. Boot to Safe Mode or Recovery Mode
2. System Restore → Choose restore point
3. Select point before credential provider installation
4. Complete restore process
5. Restart computer

---

### Rollback Checklist

Use this checklist when rolling back:

- [ ] Document current configuration before rollback
- [ ] Export registry keys before making changes
- [ ] Test rollback procedure on non-production computer first
- [ ] Notify users if credential provider will be unavailable
- [ ] Have administrator access credentials ready
- [ ] Backup current configuration files
- [ ] Create system restore point
- [ ] Verify other credential providers work after removal
- [ ] Document reason for rollback (for future reference)
- [ ] Update change management documentation

---

### Post-Rollback Verification

After rolling back, verify:

1. **Login Still Works**:
   - Test standard password login
   - Verify other credential providers (PIN, Windows Hello) work
   - Test with multiple user accounts

2. **No Remnants**:
   - Check installation folder is removed (or DLL disabled)
   - Verify registry keys removed
   - Check no orphaned files remain

3. **Clean Event Log**:
   - Check Windows Event Log for credential provider errors
   - Should see no new credential provider-related errors

4. **Document**:
   - Record what was rolled back
   - Note any issues encountered
   - Document lessons learned

---

### Preventing Rollback Needs

**Best Practices to Avoid Rollback**:

1. **Test Thoroughly Before Production**:
   - Deploy to pilot group first
   - Test all scenarios
   - Verify compatibility with existing credential providers

2. **Use Staging Environment**:
   - Test configuration changes in lab environment
   - Validate before deploying to production

3. **Incremental Deployment**:
   - Deploy to small group first
   - Monitor for issues
   - Gradually expand deployment

4. **Maintain Backups**:
   - Regular system backups
   - Export registry before changes
   - Keep previous versions of configuration files

5. **Document Configuration**:
   - Maintain configuration documentation
   - Record all changes
   - Keep history of previous working configurations

---

## Support

### Getting Help

If you need assistance with the Netwrix Directory Manager Credential Provider:

**Before Contacting Support**:

1. **Check This Documentation**:
   - Review [Troubleshooting & FAQ](#troubleshooting--faq)
   - Check [Common Deployment Scenarios](#common-deployment-scenarios)
   - Verify your configuration against examples

2. **Enable Logging and Collect Information**:
   - Enable logging in CPSettings.xml
   - Reproduce the issue
   - Collect diagnostic information (see [Collecting Diagnostic Information](#collecting-diagnostic-information))

3. **Check Netwrix Knowledge Base**:
   - Visit: https://www.netwrix.com/support.html
   - Search for known issues and solutions

---

### Contact Information

**Netwrix Support**:
- Website: https://www.netwrix.com/support.html
- Email: support@netwrix.com
- Phone: Check website for regional support numbers

**When Contacting Support, Provide**:

1. **Product Information**:
   - Product name: Netwrix Directory Manager Credential Provider
   - Version: 3.1.1.0
   - Installation date

2. **Environment Details**:
   - Windows version (Windows 10/11)
   - Domain or workgroup
   - Number of affected computers
   - Deployment method (standalone, GPO, SCCM)

3. **Issue Description**:
   - Detailed description of the problem
   - Steps to reproduce
   - When did issue start
   - What changed recently
   - Error messages (exact text)

4. **Diagnostic Files** (if applicable):
   - CPSettings.xml (redact sensitive info)
   - log.txt (redact sensitive info)
   - Registry export
   - Event log export
   - Screenshots of error messages

---

### Community Resources

**Netwrix Community Forum**:
- Share experiences with other users
- Ask questions
- Learn best practices
- https://community.netwrix.com/

---

## Appendix

### Appendix A: Complete Configuration Example

Complete CPSettings.xml with all available settings:

```xml
<?xml version="1.0" standalone="yes" ?>
<CPSettings>
    <!-- Required URLs -->
    <ResetMyPasswordUrl value="https://portal.company.com/reset" />
    <UnlockMyAccountUrl value="https://portal.company.com/unlock" />

    <!-- UI Customization -->
    <WindowTitle value="Company Password Reset" />
    <CPTitle value="Company Self-Service" />
    <ForgetPasswordText value="Forgot my password?" />
    <UnlockAccountText value="Unlock my account" />
    <ImageFile value="logo.bmp" />
    <IconImage value="favicon.ico" />

    <!-- Filtering Configuration -->
    <DisableAutoFilter value="false" />
    <FilterLogon value="{2135F72A-90B5-4ED3-A7F1-8BB705AC276A};{25CBB996-92ED-457E-B28C-4774084BD562};{3DD6BEC0-8193-4FFE-AE25-E08E39EA4063};{4DA7114C-DE47-43BF-A644-62876DCC2A72};{8AF662BF-65A0-4D0A-A540-A338A999D36F};{8FD7E19C-3BF7-489B-A72C-846AB3678C96};{BEC09223-B018-416D-A0AC-523971B639F5};{C5D7540A-CD51-453B-B22B-05305BA03F07};{C885AA15-1764-4293-B82A-0586ADD46B35};{D6886603-9D2F-4EB2-B667-1971041FA96B};{F64945DF-4FA9-4068-A2FB-61AF319EDD33};{F8A0B131-5F68-486C-8040-7E8FC3C85BB6}" />
    <FilterUnlock value="{2135F72A-90B5-4ED3-A7F1-8BB705AC276A};{25CBB996-92ED-457E-B28C-4774084BD562};{3DD6BEC0-8193-4FFE-AE25-E08E39EA4063};{4DA7114C-DE47-43BF-A644-62876DCC2A72};{8AF662BF-65A0-4D0A-A540-A338A999D36F};{8FD7E19C-3BF7-489B-A72C-846AB3678C96};{BEC09223-B018-416D-A0AC-523971B639F5};{C5D7540A-CD51-453B-B22B-05305BA03F07};{C885AA15-1764-4293-B82A-0586ADD46B35};{D6886603-9D2F-4EB2-B667-1971041FA96B};{F64945DF-4FA9-4068-A2FB-61AF319EDD33};{F8A0B131-5F68-486C-8040-7E8FC3C85BB6}" />
    <AllowedCP value="" />

    <!-- Proxy Configuration -->
    <ProxyServer value="" />
    <ProxyPort value="" />
    <ProxyType value="" />
    <ProxyPacUrl value="" />
    <ProxyUserName value="" />
    <ProxyPassword value="" />

    <!-- Logging -->
    <Log value="false" />
    <CEFLogMode value="Error" />

    <!-- Advanced Settings -->
    <WebView value="cef" />
    <IgnoreCertificateErrors value="false" />
</CPSettings>
```

---

### Appendix B: Registry Configuration Reference

Complete registry configuration for Group Policy deployment:

**Registry Path**:
```
HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Imanami\GroupID\Version 10.0\PasswordCenterClient\Settings
```

**Registry Values** (all REG_SZ type):

| Name | Value Example | Description |
|------|---------------|-------------|
| ResetMyPasswordUrl | https://portal.company.com/reset | Password reset URL |
| UnlockMyAccountUrl | https://portal.company.com/unlock | Account unlock URL |
| WindowTitle | Company Password Reset | Browser window title |
| CPTitle | Company Self-Service | Tile title |
| ForgetPasswordText | Forgot my password? | Reset button text |
| UnlockAccountText | Unlock my account | Unlock button text |
| ImageFile | logo.bmp | Logo filename |
| DisableAutoFilter | false | Enable/disable filtering |
| FilterLogon | CLSID;CLSID | Logon filter list |
| FilterUnlock | CLSID;CLSID | Unlock filter list |
| ProxyServer | proxy.company.com | Proxy server |
| ProxyPort | 8080 | Proxy port |
| ProxyType | http | Proxy type |
| ProxyPacUrl | http://proxy.company.com/proxy.pac | PAC file URL |
| ProxyUserName | username | Proxy username |
| ProxyPassword | password | Proxy password |
| Log | false | Enable logging |
| CEFLogMode | Error | CEF logging level (`Error`, `Info`, `Debug`, or `Verbose`) |
| WebView | cef | Web engine |
| IgnoreCertificateErrors | false | Certificate validation |

---

### Appendix C: Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | October 15, 2025 | Initial technical documentation release |
| 1.1 | December 14, 2026 | Updated for Credential Provider 3.1.1.0. See [Document Changelog](#document-changelog). |

---

### Appendix D: Credential Provider CLSIDs Reference

Complete list of common Windows credential provider CLSIDs for filtering:

| CLSID | Description |
|-------|-------------|
| `{60b78e88-ead8-445c-9cfd-0b87f74ea6cd}` | Password Credential Provider |
| `{2135F72A-90B5-4ED3-A7F1-8BB705AC276A}` | Picture Password Provider |
| `{25CBB996-92ED-457E-B28C-4774084BD562}` | Windows Biometric Provider |
| `{3DD6BEC0-8193-4FFE-AE25-E08E39EA4063}` | Generic Provider |
| `{4DA7114C-DE47-43BF-A644-62876DCC2A72}` | FIDO Provider |
| `{8AF662BF-65A0-4D0A-A540-A338A999D36F}` | Fingerprint Provider |
| `{8FD7E19C-3BF7-489B-A72C-846AB3678C96}` | Smart Card Provider |
| `{BEC09223-B018-416D-A0AC-523971B639F5}` | Windows Hello Face Provider |
| `{C5D7540A-CD51-453B-B22B-05305BA03F07}` | NGC (Next Generation Credentials) Provider |
| `{C885AA15-1764-4293-B82A-0586ADD46B35}` | Cloud Experience Provider |
| `{D6886603-9D2F-4EB2-B667-1971041FA96B}` | PIN Provider |
| `{F64945DF-4FA9-4068-A2FB-61AF319EDD33}` | IrisRecognition Provider |
| `{F8A0B131-5F68-486C-8040-7E8FC3C85BB6}` | Generic Tile Provider |
| `{c8765b62-7058-4d7f-9421-11a75d623206}` | **Netwrix Directory Manager Credential Provider** |

The Netwrix CLSID is listed so you can recognize it in logs and under the `Credential Providers` registry key. Don't add it to your own filter lists, or the Credential Provider is hidden from the logon screen.

---

## Document Changelog

### Version 1.1 - December 14, 2026
- Updated for Credential Provider 3.1.1.0 and the `PasswordCenterClientBundle.exe` installer
- Added deployment with the `Deploy-CredentialProvider.ps1` Group Policy startup script, and removed the Orca transform and Group Policy Software Installation steps
- Updated the Intune install, uninstall, and detection settings for 3.1.1.0
- Corrected the configuration priority order
- Added `OtherUserText`, `FilterPLAP`, `FilterChangePassword`, `FilterCredUI` and `CEFLanguage` to the configuration reference
- Simplified the upgrade procedure and updated the uninstall and rollback procedures

### Version 1.0 - October 15, 2025
- Initial release
- Complete technical documentation
- Step-by-step first-time setup guide
- Glossary of terms and acronyms
- Configuration reference with defaults table
- Common deployment scenarios with examples
- Comprehensive troubleshooting and FAQ section
- Security best practices
- Rollback instructions for safe undoing
- Appendices with complete configuration examples

---

**Document End**


