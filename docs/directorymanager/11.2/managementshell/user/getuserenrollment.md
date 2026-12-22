---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/user/getuserenrollment
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-UserEnrollment
description: "Gets the authentication types that a user is enrolled with in the connected identity store."
keywords:
  - Get-UserEnrollment
  - user enrollment status
  - authentication types
  - Directory Manager PowerShell
sidebar_position: 20
---

# Get-UserEnrollment

## SYNOPSIS

Gets the enrollment information of a user.

## SYNTAX

### __AllParameterSets

```
Get-UserEnrollment -Identity <string> [-EnrollmentTypes <EnrollmentType[]>]
```

## ALIASES

None.

## DESCRIPTION

Get-UserEnrollment finds one user in the connected identity store and returns the authentication types that the user is enrolled with. The command doesn't change anything.

Use EnrollmentTypes to limit the result to the types that you list. If you specify only Any and the user is enrolled with at least one type, the command returns the types that the user is enrolled with. If you specify only All and the user is enrolled with every type, the command returns All. Only the value All in the result means that the user is enrolled with every type.

If the command finds no user or more than one user, or finds no matching enrollment, it returns a text message instead.

## EXAMPLES

### Example 1: Get the enrollment types of a user

This example returns the authentication types that the user is enrolled with.

```powershell
Get-UserEnrollment -Identity "euser1"
```

### Example 2: Check for specific enrollment types

This example returns only the security questions and email types, if the user is enrolled with them.

```powershell
Get-UserEnrollment -Identity "euser1" -EnrollmentTypes SecurityQuestions,Email
```

### Example 3: Check several users through the pipeline

This example pipes two user identities to the command.

```powershell
"euser1","euser2" | Get-UserEnrollment
```

## PARAMETERS

### -EnrollmentTypes

Specifies the enrollment types to check. Accepted values are Any, Nothing, None, Mobile, SecurityQuestions, Email, Authenticator, LinkAccount, PhoneID, Yubikey, WindowsHello, RSASecureID, and All. If you omit this parameter, the command returns all types that the user is enrolled with.

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.EnrollmentType[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- Any
- Nothing
- None
- Mobile
- SecurityQuestions
- Email
- Authenticator
- LinkAccount
- PhoneID
- Yubikey
- WindowsHello
- RSASecureID
- All
HelpMessage: ''
```

### -Identity

Specifies the user. Enter the sAMAccountName, common name, user principal name, distinguished name, GUID, or SID. The value must match exactly one user.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe user identity strings to Identity, or pipe objects that have an Identity property.

### Imanami.GroupID.DataTransferObjects.Enums.EnrollmentType[]

You can pipe enrollment type values to EnrollmentTypes, or objects that have an EnrollmentTypes property.

## OUTPUTS

### Imanami.GroupID.DataTransferObjects.Enums.EnrollmentType

One value for each enrollment type in the result. The values don't identify the user, so when you pipe several identities, you can't tell from the output which values belong to which user.

### System.String

A message that no user or more than one user was found, that the user has no enrollment or none of the selected types, or that an error occurred.

## NOTES

You must connect to an identity store before you run this cmdlet.

This cmdlet doesn't have the IdentityStoreId, Credential, or SecurityToken parameters. It uses the connected identity store.

## RELATED LINKS

- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
- [Connect-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystoreconnection/connectidentitystore.md)
