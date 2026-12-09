---
title: "PPE cmdlets"
description: "Learn how to install the prerequisites, import the module, and connect to your domain to manage Password Policy Enforcer from Windows PowerShell."
sidebar_position: 60
---

# PPE cmdlets

Use cmdlets to manage Password Policy Enforcer from Windows PowerShell. The
cmdlets aren't case-sensitive.

Install the [.NET Desktop Runtime 10.0 or later](https://aka.ms/dotnet/10.0/windowsdesktop-runtime-win-x64.exe) and [PowerShell 7.4 or later](https://github.com/powershell/powershell/releases) to use the PowerShell cmdlets.

To establish the connection:

**Step 1 –** Open a Windows PowerShell. Some cmdlets require administrative permissions. You can use
the **Run as Administrator** option.

**Step 2 –** Import the PPE cmdlets module:
**Import-Module "$env:ProgramFiles\Netwrix\Password Policy Enforcer\PS\PPEConf.PowerShell.dll"**

**Step 3 –** Connect to your domain:
**Connect-PPE -d "_domain_"** where _domain_ is the full name of your domain controller.
**NT-DC03.NWXTECH.COM** in this example.

**Get-PPEHelp** with no parameters, displays a list of available cmdlets. Use the PowerShell
**get-help** _Cmdlet_ for information about the cmdlet.

Click a PPE cmdlet name for details.

- [Connect-PPE](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdconnectppe.md)
- [Copy-PPEPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdcopyppepolicy.md)
- [Export-PPEConfig](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdexportppeconfig.md)
- [Export-PPEPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdexportppepolicy.md)
- [Get-PPEBulkPasswordTest](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppebulkpasswordtest.md)
- [Get-PPEConfigReport](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppeconfigreport.md)
- [Get-PPEDefaultPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppedefaultpolicy.md)
- [Get-PPEEnabled](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppeenabled.md)
- [Get-PPEHelp](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppehelp.md)
- [Get-PPELicenseInfo](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppelicenseinfo.md)
- [Get-PPEPasswordTest](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppepasswordtest.md)
- [Get-PPEPolicies](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppepolicies.md)
- [Get-PPEPolicyEnabled](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppepolicyenabled.md)
- [Get-PPEServerVersion](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppeserverversion.md)
- [Get-PPESsprMail](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppessprmail.md)
- [Get-PPESsprMailText](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppessprmailtext.md)
- [Get-PPEVersion](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdgetppeversion.md)
- [Import-PPEConfig](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdimportppeconfig.md)
- [Import-PPEPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdimportppepolicy.md)
- [Remove-PPEPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdremoveppepolicy.md)
- [Set-PPEDefaultPolicy](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdsetppedefaultpolicy.md)
- [Set-PPEEnabled](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdsetppeenabled.md)
- [Set-PPEPolicyEnabled](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdsetppepolicyenabled.md)
- [Set-PPESsprMail](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdsetppessprmail.md)
- [Set-PPESsprMailText](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdsetppessprmailtext.md)
- [Start-PPECompromisedPasswordChecker](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdstartppecompromisedpasswordchecker.md)
- [Start-PPEHibpUpdater](/docs/passwordpolicyenforcer/12.2/integrations/cmdlets/cmdstartppehibpupdater.md)
