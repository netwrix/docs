---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/updategroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Update-Group
description: "Starts a membership update for a Smart Group, Dynasty, or Password Expiry group in Directory Manager."
keywords:
  - Update-Group
  - update Smart Group membership
  - refresh Dynasty
  - Password Expiry group
  - Management Shell
sidebar_position: 50
---

# Update-Group

## SYNOPSIS

Starts a membership update for a Smart Group, Dynasty, or Password Expiry group.

## SYNTAX

### __AllParameterSets

```
Update-Group -Identity <string> [-SearchContainer <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Update-Group changes group membership. It starts an update of a Smart Group, Dynasty, or Password Expiry group, so that the membership reflects the query of the group.

The command starts the update and returns without waiting for it to finish. Membership changes appear later. If updates are disabled for the group, the command reports that the update isn't enabled. If it finds no matching group of these types, it reports that it found no objects to update.

The SearchContainer parameter only limits where the command looks for the group that you specify in Identity. It doesn't search subcontainers, and it doesn't update the other groups in the container.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Update a Smart Group

This example starts an update of the Smart_Training group and then lists the members that Directory Manager returns for the group. Because the update runs after the command returns, the list can show the earlier membership, and it doesn't confirm that the update is complete.

```powershell
Update-Group -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com"
Get-GroupMember -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Update a group in another identity store

This example looks for the group in the Recruiting container and updates it. It signs in to identity store 2 with the account that you enter, and then lists the members in that identity store. As in Example 1, the list doesn't confirm that the update is complete.

```powershell
$credential = Get-Credential
Update-Group -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -SearchContainer "OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-GroupMember -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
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

Specifies the Smart Group, Dynasty, or Password Expiry group to update. Use a distinguished name, GUID, SID, SAM account name, or name. You can pipe the value, or pipe an object that has a matching property name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ObjectGuid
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

### -SearchContainer

Specifies the distinguished name of the container in which to look for the group. The command doesn't search its subcontainers.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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

You can pipe a group identity to Identity. Identity and SearchContainer also accept input by property name.

## OUTPUTS

### System.String

Returns status text. For each matching group, it says that the update event was triggered, or that the update isn't enabled, or shows the message and status that the service returned. If no group matches, it returns No Objects Found To Be Updated. If the search fails, the command writes an error and then returns No Objects Found To Be Updated.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
- [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md)
- [Get-GroupMember](/docs/directorymanager/11.2/managementshell/membership/getgroupmember.md)
