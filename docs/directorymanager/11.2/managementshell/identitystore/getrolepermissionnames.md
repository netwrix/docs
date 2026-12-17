---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getrolepermissionnames
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-RolePermissionNames
description: "Lists the names of the permissions that you can use for security roles in Directory Manager."
keywords:
  - Get-RolePermissionNames
  - role permissions
  - security role
  - identity store
  - Management Shell
sidebar_position: 90
---

# Get-RolePermissionNames

## SYNOPSIS

Lists the names of the security role permissions.

## SYNTAX

### __AllParameterSets

```
Get-RolePermissionNames [-IncludeEntityTypes]
```

## ALIASES

None.

## DESCRIPTION

Get-RolePermissionNames returns the names of the permissions that security roles in an identity store can use, sorted by the entity each permission belongs to. With IncludeEntityTypes, it returns each name together with its entity. The cmdlet doesn't change anything.

## EXAMPLES

### Example 1: List the permission names

This example lists the permission names.

```powershell
Get-RolePermissionNames
```

### Example 2: List the permission names with their entities

This example lists each permission name together with the entity it belongs to.

```powershell
Get-RolePermissionNames -IncludeEntityTypes
```

## PARAMETERS

### -IncludeEntityTypes

Returns the entity of each permission along with its name.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

Without IncludeEntityTypes, a collection of permission names.

With or without IncludeEntityTypes, if an error occurs while the cmdlet reads the permissions, it returns the error message as text.

### System.ValueTuple[System.String,System.String]

With IncludeEntityTypes, a collection of pairs. Item1 is the permission name and Item2 is the entity, such as Group, User, or Container.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
- [Set-IdentityStoreRole](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystorerole.md)
