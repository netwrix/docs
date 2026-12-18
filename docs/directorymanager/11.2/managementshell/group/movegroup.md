---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/movegroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Move-Group
description: "Moves a group to another container in the directory."
keywords:
  - Move-Group
  - move group
  - destination container
  - Directory Manager PowerShell
sidebar_position: 40
---

# Move-Group

## SYNOPSIS

Moves a group to another container.

## SYNTAX

### __AllParameterSets

```
Move-Group -Identity <string> -DestinationContainer <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Move-Group changes the location of a group in the directory by moving it to the container that you specify. You can move a group to a different container in the same domain or in a different domain within the same forest. You can't move groups across forests.

The command moves one group each time. If the move succeeds, it returns a success message. If the move fails, it returns a message and the reason.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Move a group by distinguished name

This example moves the Training group to the Local Recruiting organizational unit and then reads back its distinguished name from the new location.

```powershell
Move-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -DestinationContainer "OU=Local Recruiting,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DistinguishedName
```

### Example 2: Move a group under another account

This example identifies the Training group by SAM account name, moves it to the OffShore Recruiting organizational unit under another account in the identity store with ID 2, and then reads back its distinguished name.

```powershell
$credential = Get-Credential
Move-Group -Identity "Training" -DestinationContainer "OU=OffShore Recruiting,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "Training" -IdentityStoreId 2 -Credential $credential | Select-Object -Property DistinguishedName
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

### -DestinationContainer

Specifies the distinguished name of the container to move the group to.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Identity

Specifies the group to move. Identify it by distinguished name, GUID, SID, SAM account name, or name. The value must match one group.

```yaml
Type: System.String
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

### System.String

You can pipe a group identity string to Identity. By property name, Identity binds from an Identity or DistinguishedName property, and DestinationContainer binds from a DestinationContainer property.

## OUTPUTS

### System.String

Status messages. After a successful move, the command returns a message that ends with Moved Successfully. If the move fails, it returns a "Cannot Move" message and a second message with the reason. If it can't resolve Identity to a single group, it returns a "Does Not Exist In Identity Store" message.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Remove-Group](/docs/directorymanager/11.2/managementshell/group/remove-group.md)
