---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/user/removeuser
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-User
description: "Deletes one or more users from the directory by identity."
keywords:
  - Remove-User
  - delete user
  - remove directory user
  - Directory Manager PowerShell
sidebar_position: 40
---

# Remove-User

## SYNOPSIS

Deletes users from the directory.

## SYNTAX

### __AllParameterSets

```
Remove-User -Identity <string[]> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-User deletes the users that you specify from the directory.

You can specify more than one user in Identity, or pipe identities to the command. The command returns a text message for each result, for example that the user was removed or doesn't exist in the identity store. If a workflow applies to the deletion, the message says that the workflow is triggered, and the user isn't necessarily removed yet.

## EXAMPLES

### Example 1: Delete a user by logon name

This example deletes one user, and then checks that the user can no longer be found.

```powershell
Remove-User -Identity "jsmith"
Get-User -Identity "jsmith"
```

### Example 2: Delete several users through the pipeline

This example pipes the identities of two users to the command, and then checks one of them. After a deletion, Get-User returns No User Found.

```powershell
"CN=Maria Lee,OU=Sales,DC=example,DC=com","CN=Tom Brown,OU=Sales,DC=example,DC=com" | Remove-User
Get-User -Identity "CN=Maria Lee,OU=Sales,DC=example,DC=com"
```

## PARAMETERS

### -Credential

Specifies the user account to run the command as. Use it together with IdentityStoreId. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PSCredential
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Identity

Specifies the users to delete. Enter the distinguished name, GUID, SID, sAMAccountName, or name of each user.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DistinguishedName
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IdentityStoreId

Specifies the ID of the identity store to sign in to with the account in Credential. Use it together with Credential.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- storeid
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SecurityToken

Specifies a security token, as a CustomClaimsPrincipal object, under which the command runs.

```yaml
Type: Imanami.STS.Core.Models.CustomClaimsPrincipal
DefaultValue: ''
SupportsWildcards: false
Aliases:
- token
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String[]

You can pipe user identity strings to Identity. By property name, Identity binds from an Identity or DistinguishedName property.

## OUTPUTS

### System.String

Text messages that report the results. The forms are the identity followed by Removed Successfully, WorkFlow Is Triggered, Removal Unsuccessful, or "Does Not Exist In Identity Store". A partial success message says Removal of, then the identity, then Succeeded Partially, followed by the service message. Error messages are also returned as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management license is required.

## RELATED LINKS

- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
- [New-User](/docs/directorymanager/11.2/managementshell/user/newuser.md)
- [Restore-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/restoretombstoneobject.md)
