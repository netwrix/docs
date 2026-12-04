---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/userlifecycle/extenduser
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Extend-User
description: "Extends the user lifecycle of a user whose profile validation expired and enables the disabled account."
keywords:
  - Extend-User
  - extend user lifecycle
  - expired user
  - profile validation
  - Directory Manager PowerShell
sidebar_position: 10
---

# Extend-User

## SYNOPSIS

Extends the user lifecycle of an expired user.

## SYNTAX

### __AllParameterSets

```
Extend-User -Identity <string> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Extend-User re-enables a user whose profile validation expired and grants an extension of the validation period. The period is extended by the number of days that is set for the identity store.

The user must be disabled and have the Expired lifecycle status. Otherwise, the command doesn't change the user and returns a Failed status.

## EXAMPLES

### Example 1: Extend an expired user

This example extends the lifecycle of the user, and then reads the account state. In Active Directory, the account is disabled when the userAccountControl value includes the flag 2 (ACCOUNTDISABLE).

```powershell
Extend-User -Identity "CN=John Smith,OU=Sales,DC=example,DC=com"
Get-User -Identity "CN=John Smith,OU=Sales,DC=example,DC=com" -AttributesToLoad userAccountControl
```

### Example 2: Extend a user with another account

This example runs the command as another account in identity store 2, and then reads the account state.

```powershell
$credential = Get-Credential
Extend-User -Identity "jsmith" -IdentityStoreId 2 -Credential $credential
Get-User -Identity "jsmith" -AttributesToLoad userAccountControl -IdentityStoreId 2 -Credential $credential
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

Specifies the expired user. Enter the distinguished name, GUID, SID, sAMAccountName, or name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- useridentity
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

You can pipe a user identity string to Identity. By property name, Identity binds from an Identity or useridentity property.

## OUTPUTS

### Imanami.Groups.Management.Common.AttributeList+Status

Status objects with the status, message, and identity properties. For an expired user, the command returns two objects. The first object reports the update. Its status is a MessageType name, such as Successed or Failed, and it has no identity value. The message of the second object is Extension is Granted or Extension is failed, so test the message to find out whether the extension is granted. Otherwise, it returns one object with the Failed status and the reason, such as missing permission, identity not found, user not disabled, or user not expired. When the identity resolves, the identity property of an object that has an identity value contains the object GUID of the user.

## NOTES

You must connect to an identity store before you run this cmdlet.

Your Directory Manager role must have the permission to manage any profile.

## RELATED LINKS

- [Get-Status](/docs/directorymanager/11.2/managementshell/userlifecycle/getstatus.md)
- [Reinstate-User](/docs/directorymanager/11.2/managementshell/userlifecycle/reinstateuser.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
