---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/expiregroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Expire-Group
description: "Expires one or more groups in the connected identity store."
keywords:
  - Expire-Group
  - expire group
  - group expiry
  - group lifecycle
  - Directory Manager PowerShell
sidebar_position: 20
---

# Expire-Group

## SYNOPSIS

Expires one or more groups.

## SYNTAX

### __AllParameterSets

```
Expire-Group -Identity <string[]> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Expire-Group overwrites the expiration date and display name of each group that you specify, and puts the group in an expired state. It marks the group as expired, sets the expiration date to today, and adds the Expired_ prefix to the display name. Directory Manager stops sending notifications to an expired group. The expiry is temporary: you can renew the group with Renew-Group.

The command returns a text message for each group. If a group doesn't exist or is already expired, the message says so.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Expire one group

This example expires the Training group and then reads back its expiry state.

```powershell
Expire-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DisplayName,IsExpired,ExpirationDate
```

### Example 2: Expire two groups

This example expires two groups in one command and then reads back the expiry state of each group.

```powershell
Expire-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com","CN=Outsourcing,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DisplayName,IsExpired,ExpirationDate
Get-Group -Identity "CN=Outsourcing,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DisplayName,IsExpired,ExpirationDate
```

### Example 3: Expire a group as another account

This example expires a group under another account in the identity store with ID 2 and then reads back its expiry state.

```powershell
$credential = Get-Credential
Expire-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential | Select-Object -Property DisplayName,IsExpired,ExpirationDate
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

Specifies one or more groups to expire. Use a distinguished name, GUID, SID, SAM account name, or name.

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

You can pipe group identities to Identity. Identity also accepts pipeline input by property name.

## OUTPUTS

### System.String

One or more text messages for each group. Each message starts with the identity that you passed:

- The identity, then "Expired Successfully".
- The identity, then "Expiration Unsuccessful", followed by a separate string that contains "Reason : :" and the message.
- The identity, then "Does Not Exist In Identity Store or It is already expired".

The command returns error messages as text.

## NOTES

You must connect to an identity store before you run this cmdlet. The command requires a valid Group Management license.

The group must have an expiration policy other than Never Expire. It must also be in a container that group lifecycle covers.

## RELATED LINKS

- [Renew-Group](/docs/directorymanager/11.2/managementshell/group/renewgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
