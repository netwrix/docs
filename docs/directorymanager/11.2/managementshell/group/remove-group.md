---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/remove-group
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-Group
description: "Deletes one or more groups from the directory without asking for confirmation."
keywords:
  - Remove-Group
  - delete group
  - delete Dynasty
  - Directory Manager PowerShell
sidebar_position: 60
---

# Remove-Group

## SYNOPSIS

Deletes one or more groups.

## SYNTAX

### __AllParameterSets

```
Remove-Group -Identity <string[]> [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-Group deletes groups from the directory, and it doesn't ask for confirmation. You can delete unmanaged groups, groups that Directory Manager manages, and Dynasties. When you delete a parent Dynasty, all its children are also removed.

You can specify several groups in one command. The command processes each one and returns a message for it. If a workflow applies to the deletion, the message says that the workflow is triggered.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Delete one group

This example deletes the Event Management group and then searches for it to confirm that it no longer exists. For a deleted group, Get-Group returns the text NO Object Found.

```powershell
Remove-Group -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Delete two groups under another account

This example deletes two groups under another account in the identity store with ID 2 and then searches for them. For a deleted group, Get-Group returns the text NO Object Found.

```powershell
$credential = Get-Credential
Remove-Group -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com","CN=Enrollment,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "CN=Enrollment,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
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

Specifies the groups to delete. Identify each one by distinguished name, GUID, SID, SAM account name, or name. Use a distinguished name or GUID to identify exactly the group that you mean.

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

A status message for each group. The message reports that the group was removed, that a workflow is triggered, that the removal succeeded partially (with details when available), that the removal was unsuccessful, or that the group does not exist in the identity store. If an error occurs, the command returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md)
- [Move-Group](/docs/directorymanager/11.2/managementshell/group/movegroup.md)
- [Restore-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/restoretombstoneobject.md)
