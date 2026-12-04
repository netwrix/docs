---
title: "Directory Manager Management Shell Parameters"
description: "Learn the conventions for common parameters, alternate accounts, searches, multivalued attributes, and passwords in Management Shell cmdlets."
keywords:
  - Directory Manager Management Shell
  - cmdlet parameters
  - PowerShell common parameters
  - IdentityStoreId
  - SearchContainer
sidebar_position: 20
---

# Directory Manager Management Shell Parameters

This page describes conventions that apply to many Directory Manager Management Shell cmdlets. For the parameters of one cmdlet and what they accept, open the cmdlet's page from the [cmdlet list](/docs/directorymanager/11.2/managementshell/commands.md). To see parameter names and types in the shell, run `Get-Command` with the `-Syntax` switch:

```powershell
Get-Command -Name Get-Group -Syntax
```

Don't assume that parameters with similar names accept the same values on every cmdlet.

## Common parameters

Every cmdlet accepts the PowerShell common parameters, such as `-Verbose`, `-ErrorAction`, and `-ErrorVariable`. For what they do, see [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters) in the Microsoft documentation.

`-ErrorAction` and `-ErrorVariable` apply only to PowerShell errors. Many cmdlets report a failure as text instead. For how to handle that in a script, see [Check results](/docs/directorymanager/11.2/managementshell/beforeyouscript.md#check-results).

No cmdlet supports the `-WhatIf` or `-Confirm` parameter. Try changes on test objects first.

## Run a command as another account

Many cmdlets have IdentityStoreId and Credential parameters. To run one command as another account, specify both. The cmdlets that have both also have a SecurityToken parameter, which takes precedence over Credential. Some cmdlets use these parameters differently, so check the cmdlet's page. For an example, see [Run one command as another account](/docs/directorymanager/11.2/managementshell/beforeyouscript.md#run-one-command-as-another-account).

## Search parameters

Several cmdlets have parameters that control a search:

- Get cmdlets, such as `Get-Group` and `Get-User`, use SearchContainer to specify the containers to search. Cmdlets that create or change Smart Groups and Dynasties, and `Convert-Group`, name this parameter SearchContainers.
- SearchContainersScopeList sets the scope for each container. The value `1` searches only the container, and `2` also searches its subcontainers. When you specify SearchContainer on `Get-Group` or `Get-User` without a scope, the scope is `2`.
- MaxItemsToDisplay limits the number of results on some Get cmdlets.
- LdapFilter filters results with an LDAP filter. SmartFilter filters the results of `Get-Group` and `Get-SmartGroup`.

Parameter names, defaults, and effects differ between cmdlets, so check the cmdlet's page.

This example gets up to 100 groups from one container, without its subcontainers:

```powershell
Get-Group -SearchContainer "OU=Recruiting,DC=example,DC=com" -SearchContainersScopeList "1" -MaxItemsToDisplay 100
```

## Multivalued attributes

Some Set cmdlets, and `Convert-Group`, have the Add, Remove, Replace, and Clear parameters. Add, Remove, and Replace accept hashtables in which each key is a parameter or attribute name. Clear accepts names. The keys and values that each cmdlet accepts are on its page.

This example removes one additional owner, adds two others, and then reads the list back:

```powershell
$groupDn = "CN=Training,OU=Recruiting,DC=example,DC=com"
Set-Group -Identity $groupDn -Remove @{AdditionalOwners = "KillenEdward"} -Add @{AdditionalOwners = "RobinSoto","MeganFox"}
Get-Group -Identity $groupDn -Resolved | Select-Object -Property AdditionalOwner
```

## Passwords

### Use a PSCredential object for a sign-in

Some cmdlets accept the user name and password of an account either as text or as one PSCredential object. Use the PSCredential object. `Get-Credential` prompts for the user name and password and returns this object, so the password isn't part of your command or script.

| Cmdlet | Parameter | Account that the parameter specifies |
|---|---|---|
| `Get-AvailableMessagingServers` | Credential | The provider account |
| `New-IdentityStore` | Credential | The service account of the identity store |
| `Set-IdentityStore` | Credential | The service account of the identity store, which the command saves |
| `Set-MessagingServer` | Credential | The messaging system account |
| `New-Schedule` | Credentials | The account for the schedule |
| `Set-Schedule` | Credentials | A new account for the schedule |

In this table, the parameter doesn't run the command as another account. This example changes the account of a schedule:

```powershell
$scheduleCredential = Get-Credential -Message "Account for the schedule"
Set-Schedule -ScheduleName "Weekly group update" -Credentials $scheduleCredential
```

For how to check the result, see [Check results](/docs/directorymanager/11.2/managementshell/beforeyouscript.md#check-results).

### Provide a password as text

Some parameters, such as the Password parameter of `New-User`, take a password as a text string. Don't put a password in a script or save it in a script file. Prompt for it when the script runs, or read it from a secure store that your organization approves. This example prompts for a password and keeps it in a variable for the current session:

```powershell
$accountPassword = (Get-Credential -UserName "NewAccount" -Message "Enter the password for the new account").GetNetworkCredential().Password
```
