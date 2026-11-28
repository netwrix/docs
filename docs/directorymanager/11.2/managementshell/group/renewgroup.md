---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/renewgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Renew-Group
description: "Renews expired groups in the identity store."
keywords:
  - Renew-Group
  - renew expired group
  - group expiration
  - Directory Manager PowerShell
sidebar_position: 70
---

# Renew-Group

## SYNOPSIS

Renews one or more expired groups.

## SYNTAX

### __AllParameterSets

```
Renew-Group -Identity <string[]> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Renew-Group reactivates expired groups and changes their expiration information. The command skips groups that are marked as not expired and groups that it can't find, and returns a message for each.

You can specify several groups in one command. The command processes each one and returns messages for it.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Renew an expired group

This example renews the expired Training group and then reads back its expiration state and date.

```powershell
Renew-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" | Select-Object -Property IsExpired,ExpirationDate
```

### Example 2: Renew two groups under another account

This example renews two expired groups under another account in the identity store with ID 2 and then reads back the values of each group.

```powershell
$credential = Get-Credential
Renew-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com","CN=Enrollment,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential | Select-Object -Property IsExpired,ExpirationDate
Get-Group -Identity "CN=Enrollment,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential | Select-Object -Property IsExpired,ExpirationDate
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

Specifies the expired groups to renew. Identify each one by distinguished name, GUID, SID, SAM account name, or name.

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

You can pipe group identity strings to Identity. By property name, Identity binds from an Identity or DistinguishedName property.

## OUTPUTS

### System.String

Status messages for each group. The messages report that the group was renewed; that the renewal was unsuccessful, followed by the reason; or that the group does not exist in the identity store or is not expired. If an error occurs, the command returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Expire-Group](/docs/directorymanager/11.2/managementshell/group/expiregroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Get-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/getgrouplifecycleoptions.md)
- [Set-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/setgrouplifecycleoptions.md)
