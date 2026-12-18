---
title: "Before you script with the Management Shell"
description: "Load the module, connect to an identity store, handle credentials, check results, and get help before you write Management Shell scripts."
keywords:
  - Management Shell scripting
  - Imanami.GroupID.Management
  - Connect-IdentityStore
  - IdentityStoreId
  - PowerShell 7
sidebar_position: 5
---

# Before you script with the Management Shell

Review how the Directory Manager Management Shell loads, signs you in, and reports results before you write a script that uses its cmdlets.

## Use PowerShell 7

The Management Shell module is named Imanami.GroupID.Management. Run your scripts in PowerShell 7.6.3 or a later 7.6 release. The module targets .NET 10, so Windows PowerShell 5.1 can't load it. To run cmdlets from another computer, see the [remote access steps](/docs/directorymanager/11.2/managementshell/overview.md#connect-directory-manager-management-shell-remotely).

## Load the module

The Management Shell shortcut starts PowerShell and runs the `PowerShellCore.ps1` script. The script is in the `GroupIDManagementShell\bin` folder under the Directory Manager installation folder. It does the following:

1. Imports the module from the folder that contains the script.
2. Runs `Set-ModulePath` with that folder, which reads the service URLs from the `appsettings.json` file.
3. Displays a welcome message.
4. Runs `Connect-IdentityStore`, which opens the sign-in window.

To load the module in your own PowerShell 7 session, import it and set the module path before you connect. In this example, replace `<installation-folder>` with the Directory Manager installation folder:

```powershell
$modulePath = "<installation-folder>\GroupIDManagementShell\bin"
Import-Module -Name "$modulePath\Imanami.GroupID.Management.dll"
Set-ModulePath -ModulePath $modulePath
```

## Connect to an identity store

Use [Connect-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystoreconnection/connectidentitystore.md) to sign in. By default, it opens an interactive sign-in window. To sign in with a user name and password instead, set AuthenticationMode to `Credential` and specify both IdentityStoreId and Credential.

`Get-Credential` prompts you for the user name and password. Don't store a plaintext password in a script.

```powershell
$credential = Get-Credential
Connect-IdentityStore -AuthenticationMode "Credential" -IdentityStoreId 2 -Credential $credential
Get-ConnectedStoreInformation | Format-List -Property *
```

### Get the identity store ID

`Connect-IdentityStore` returns the ID of the connected store on the line labeled ID. In a connected session, you can also list the ID and name of each identity store:

```powershell
Get-IdentityStore -All | Select-Object -Property Id, Name
```

You can't run `Get-IdentityStore` while you're connected to an identity store of the Directory Manager (GroupID) provider type.

### Run one command as another account

Many cmdlets have IdentityStoreId and Credential parameters. With a cmdlet such as `New-Container`, specify both to run one command against that identity store as another account. After the command completes, the session returns to the earlier sign-in. If you also specify SecurityToken, it takes precedence over the credential. These parameters work differently on some cmdlets, so check the cmdlet's page.

```powershell
$credential = Get-Credential
New-Container -ContainerName "Local Recruiting" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## Test changes before you run them

No cmdlet in the module supports the `-WhatIf` or `-Confirm` parameter. You can't use `-WhatIf` to preview a change, or `-Confirm` to require a prompt. Try your script on test objects first.

## Check which cmdlets your identity store allows

Only these cmdlets can run against an identity store of the Directory Manager (GroupID) provider type:

- `Connect-IdentityStore`
- `Get-ConnectedIdentityStore`
- `Get-ConnectedUser`
- `Get-ConnectedUserRole`
- `Get-DatabaseName`
- `Get-DatabaseServer`
- `Get-GroupIdInformation`
- `Get-GroupIdVersion`
- `Get-LastReplicationRunTime`

To run other cmdlets, connect to an identity store of another provider type. The limit applies to the identity store that a cmdlet runs against. With a cmdlet such as `New-Container`, if you specify IdentityStoreId and Credential, the limit applies to the store that you specify instead of the store that you're connected to. For more information, see [Run one command as another account](#run-one-command-as-another-account).

## Check results

PowerShell cmdlets don't use return codes. A script usually learns that a cmdlet failed from a PowerShell error, which `try` and `catch` blocks and the `$?` variable can detect.

Many Management Shell commands report a failure as text in their output instead. For these failures:

- `try` and `catch` blocks don't run, even with `-ErrorAction Stop`.
- `$?` stays `True`, and nothing is added to `$Error`.
- A script that you run with `pwsh -File`, for example from a scheduled task, can finish with exit code 0.

Some problems are PowerShell errors, such as a parameter value of the wrong type, or a command that isn't allowed for the connected identity store. The OUTPUTS section of each cmdlet page describes what the command returns.

### Confirm each change

A success message doesn't confirm a change. After a change, read the object back with a Get command, compare the values with the ones you expect, and stop the script if they don't match. When `Get-Group` can't return a group, it can return a message as text, so check for text before you read properties.

This script changes the display name of a group and confirms the change. If the confirmation fails, `throw` stops the script, and `pwsh -File` returns exit code 1. The first line makes sure that your session settings can't suppress that error.

```powershell
$ErrorActionPreference = "Stop"
$groupDn = "CN=Training,OU=Recruiting,DC=example,DC=com"
$displayName = "Training Team"

$result = Set-Group -Identity $groupDn -DisplayName $displayName
$group = @(Get-Group -Identity $groupDn)

if ($group.Count -ne 1 -or $group[0] -is [string] -or $group[0].DisplayName -cne $displayName) {
    throw "Couldn't confirm the change to $groupDn. Set-Group returned: $result. Get-Group returned: $group"
}
```

If you use the Management Shell through PowerShell remoting, run the whole check on the server with `Invoke-Command`. For the reason, see [Access Directory Manager Management Shell remotely](/docs/directorymanager/11.2/managementshell/overview.md#access-directory-manager-management-shell-remotely).

A text result from a Get command doesn't prove that an object doesn't exist, because a command can also return text for other failures, such as a missing sign-in. When your script must confirm a deletion, also check the directory with a tool that reports errors.

## Get help with a cmdlet

For full help for a cmdlet, including its parameters and examples, open the cmdlet's page from the [cmdlet list](/docs/directorymanager/11.2/managementshell/commands.md).

To see a cmdlet's parameter names and types in the shell, load the module, and then run `Get-Command` with the `-Syntax` switch:

```powershell
Get-Command -Name Get-Group -Syntax
```

To list the commands in the module, run [Get-ImanamiCommand](/docs/directorymanager/11.2/managementshell/general/getimanamicommand.md).
