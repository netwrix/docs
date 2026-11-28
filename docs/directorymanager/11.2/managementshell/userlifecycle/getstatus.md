---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/userlifecycle/getstatus
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Status
description: "Gets a user's profile validation status and the days left to validate the profile."
keywords:
  - Get-Status
  - user status
  - profile validation
  - user lifecycle
  - Directory Manager PowerShell
sidebar_position: 20
---

# Get-Status

## SYNOPSIS

Gets a user's profile validation status.

## SYNTAX

### __AllParameterSets

```
Get-Status -Identity <string> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Status checks the profile validation status of a user, according to the user lifecycle criteria of the identity store. The command doesn't change anything.

The result shows the status and a message. If the profile is waiting for validation (status Welcome, Reminder, FinalReminder, or Extended), the result also shows the number of days left to validate it. The Verified status means that the profile is validated, and Expired means that the validation period ended. A user who doesn't meet the lifecycle criteria has the Excluded status.

## EXAMPLES

### Example 1: Get the status of a user

This example returns the profile validation status of the user.

```powershell
Get-Status -Identity "jsmith"
```

### Example 2: Get the status with another account

This example gets the status of a user in identity store 2 with another account.

```powershell
$credential = Get-Credential
Get-Status -Identity "CN=John Smith,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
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

Specifies the user. Enter the distinguished name, GUID, SID, sAMAccountName, or name.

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

### Imanami.Groups.Management.Commands.UserLifeCycle.DaysRemainingDTO

One object with these properties: identity, status, message, and daysRemaining. The daysRemaining value is calculated only for the Welcome, Reminder, FinalReminder, and Extended statuses. It is 0 for other statuses. When the identity resolves, the identity property contains the object GUID of the user.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Extend-User](/docs/directorymanager/11.2/managementshell/userlifecycle/extenduser.md)
- [Reinstate-User](/docs/directorymanager/11.2/managementshell/userlifecycle/reinstateuser.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
