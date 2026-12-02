---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/converttostaticgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: ConvertTo-StaticGroup
description: "Converts Smart Groups, Dynasties, and Password Expiry groups to static groups by removing their dynamic settings."
keywords:
  - ConvertTo-StaticGroup
  - convert Smart Group to static group
  - convert Dynasty
  - Password Expiry group
  - Management Shell
sidebar_position: 10
---

# ConvertTo-StaticGroup

## SYNOPSIS

Converts managed groups to static groups.

## SYNTAX

### __AllParameterSets

```
ConvertTo-StaticGroup [-GroupName <string[]>] [-SearchContainers <string[]>]
```

## ALIASES

None.

## DESCRIPTION

ConvertTo-StaticGroup removes the Smart Group, Dynasty, and Password Expiry settings from groups and changes them to static groups. The removed settings include the query, search containers, include list, exclude list, data source settings, script settings, Dynasty settings, password expiry settings, and the last membership update information. The command doesn't edit the member list.

Specify GroupName, SearchContainers, or both. The command works on the connected identity store. It converts every matching Smart Group, Dynasty, and Password Expiry group, and it skips unmanaged groups. If you specify only SearchContainers, it converts all such groups in those containers. It searches only the containers that you name, not their subcontainers.

The command reports each group that it converts and the total number.

## EXAMPLES

### Example 1: Convert a group by name

This example converts the Smart_Training group and then shows its managed group type. A value of 1 indicates a static group.

```powershell
ConvertTo-StaticGroup -GroupName "Smart_Training"
Get-Group -Identity "Smart_Training" | Select-Object -Property Name,ManagedGroupType
```

### Example 2: Convert all managed groups in containers

This example converts every Smart Group, Dynasty, and Password Expiry group in two containers, and then lists the groups in the first container, without its subcontainers, with their managed group types. A value of 1 indicates a static group.

```powershell
ConvertTo-StaticGroup -SearchContainers "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com"
Get-Group -SearchContainer "OU=Recruiting,DC=example,DC=com" -SearchContainersScopeList "1" | Select-Object -Property Name,ManagedGroupType
```

## PARAMETERS

### -GroupName

Specifies the common names (cn) of the groups to convert. Each name must match exactly. You can pipe the values, or pipe objects that have a matching property name. Required if you omit SearchContainers.

```yaml
Type: System.String[]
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
AcceptedValues: []
HelpMessage: ''
```

### -SearchContainers

Specifies the distinguished names of the containers in which to find groups. The command doesn't search subcontainers. With GroupName, it limits the search for the named groups. Required if you omit GroupName.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

You can pipe group names to GroupName, by value or by property name.

## OUTPUTS

### System.String

Returns one message for each group that it converts or can't convert (with the reason), followed by a message with the number of groups.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md)
