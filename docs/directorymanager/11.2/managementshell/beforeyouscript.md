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

The Management Shell module is named Imanami.GroupID.Management. Run your scripts in PowerShell 7.6.3, the version that the module is built with and that the [remote access steps](/docs/directorymanager/11.2/managementshell/overview.md#connect-directory-manager-management-shell-remotely) use. The module targets .NET 10, so Windows PowerShell 5.1 can't load it.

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

Some cmdlets have IdentityStoreId and Credential parameters. With a cmdlet such as `New-Container`, specify both to run one command against that identity store as another account. After the command finishes, the session returns to the earlier sign-in. If you also specify SecurityToken, it takes precedence over the credential. These parameters work differently on some cmdlets, so check the cmdlet's page.

```powershell
$credential = Get-Credential
New-Container -ContainerName "Local Recruiting" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## Test changes before you run them

No cmdlet in the module supports the `-WhatIf` or `-Confirm` parameter. You can't use `-WhatIf` to preview a change, or `-Confirm` to require a prompt. Try your script on test objects first.

## Check results

Many cmdlets report results or failures as text in their output. A failure that a cmdlet returns as text isn't a PowerShell error, so `try` and `catch` blocks don't detect it. The OUTPUTS section of each cmdlet page describes what the cmdlet returns.

Don't rely on a message to confirm a change. Read the object back with a Get command, and compare the values with the ones you expect. For example, set the expiration policy and manager of a group, and then read back the values:

```powershell
Set-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -ExpirationPolicy 60 -ManagedBy "CN=John Smith,CN=Users,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property ManagedBy,ExpirationPolicy,ExpirationDate
```

## Get help in the shell

After you load the module, use `Get-Help` to read about a cmdlet:

```powershell
Get-Help Get-Group -Full
Get-Help Get-Group -Examples
Get-Help Get-Group -Parameter Identity
Get-Help Get-Group -Online
```

The `-Online` parameter opens the cmdlet's page on the documentation site in your browser. To list the commands in the module, run [Get-ImanamiCommand](/docs/directorymanager/11.2/managementshell/general/getimanamicommand.md).
