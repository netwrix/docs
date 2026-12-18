---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/userlifecycle/reinstateuser
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Reinstate-User
description: "Re-enables a disabled user, including a user who was terminated or whose profile validation expired."
keywords:
  - Reinstate-User
  - reinstate disabled user
  - enable user
  - user lifecycle
  - Directory Manager PowerShell
sidebar_position: 30
---

# Reinstate-User

## SYNOPSIS

Re-enables a disabled user.

## SYNTAX

### __AllParameterSets

```
Reinstate-User -Identity <string> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Reinstate-User re-enables a disabled user. A user can be disabled for these reasons:

- The user didn't validate their profile within the required period.
- A manager terminated or disabled the user.
- The user is disabled in the directory.

If the user was terminated, the command also removes the record of who terminated the user. If the profile validation of the user expired, the command also grants a lifecycle extension. The command doesn't disable users. If the user isn't disabled, it returns a Failed status.

## EXAMPLES

### Example 1: Reinstate a disabled user

This example re-enables the user, and then reads the account state. In Active Directory, the account is disabled when the userAccountControl value includes the flag 2 (ACCOUNTDISABLE).

```powershell
Reinstate-User -Identity "jsmith"
Get-User -Identity "jsmith" -AttributesToLoad userAccountControl
```

### Example 2: Reinstate a user with another account

This example runs the command as another account in identity store 2, and then reads the account state.

```powershell
$credential = Get-Credential
Reinstate-User -Identity "CN=John Smith,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-User -Identity "CN=John Smith,OU=Sales,DC=example,DC=com" -AttributesToLoad userAccountControl -IdentityStoreId 2 -Credential $credential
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

Specifies the disabled user. Enter the distinguished name, GUID, SID, sAMAccountName, or name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ManagerId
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

### System.String

You can pipe a user identity string to Identity. By property name, Identity binds from an Identity or ManagerId property.

## OUTPUTS

### Imanami.Groups.Management.Common.AttributeList+Status

Status objects with the status, message, and identity properties. The first object reports the update. Its status is a MessageType name, such as Successed or Failed, and it has no identity value. A second object, returned only if the profile validation of the user had expired, has the status True or False and the message Extension is Granted or Extension is failed. If a check fails, the command returns one object with the Failed status and the reason, such as missing permission, identity not found, or user not disabled. When the identity resolves, the identity property of an object that has an identity value contains the object GUID of the user.

## NOTES

You must connect to an identity store before you run this cmdlet.

Your Directory Manager role must have the permission to manage any profile.

## RELATED LINKS

- [Extend-User](/docs/directorymanager/11.2/managementshell/userlifecycle/extenduser.md)
- [Get-Status](/docs/directorymanager/11.2/managementshell/userlifecycle/getstatus.md)
- [Terminate-DirectReports](/docs/directorymanager/11.2/managementshell/userlifecycle/terminatedirectreports.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
