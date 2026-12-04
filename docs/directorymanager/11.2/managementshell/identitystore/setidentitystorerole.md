---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setidentitystorerole
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-IdentityStoreRole
description: "Changes the name, priority, state, criteria, filters, or permissions of a Directory Manager security role."
keywords:
  - Set-IdentityStoreRole
  - security role
  - role permissions
  - role criteria filters
  - PowerShell cmdlet
sidebar_position: 170
---

# Set-IdentityStoreRole

## SYNOPSIS

Changes a security role in an identity store.

## SYNTAX

### __AllParameterSets

```
Set-IdentityStoreRole -RoleName <string> [-IdentityStoreName <string>] [-NewName <string>]
 [-Description <string>] [-Priority <int>] [-Enabled <bool>] [-CriteriaScope <CriteriaScope>]
 [-DistinguishedName <string>] [-Operator <JoiningOperator>] [-CriteriaFilters <string[][]>]
 [-FilterOperation <string>] [-Permissions <string[]>] [-PermissionOperation <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-IdentityStoreRole overwrites the settings of a security role that you specify with parameters. You can change the name, description, priority, enabled state, criteria, criteria filters, and permissions of the role. If you omit IdentityStoreName, the command uses the connected identity store.

A new name or priority must not be in use by another role in the identity store.

The role criteria consist of a scope (a group or a container) and the distinguished name of that group or container:

- To set the group or container, specify DistinguishedName. An empty string clears it.
- If you change CriteriaScope and omit DistinguishedName, the command clears the group or container of the role. If the current group or container doesn't match the new scope, the command fails instead.

FilterOperation controls the criteria filters. Add adds the filters in CriteriaFilters, Remove removes the filters that you specify in CriteriaFilters, and RemoveAll removes every filter from the role. The command ignores CriteriaFilters if you omit FilterOperation.

PermissionOperation controls the permissions:

- Grant and Deny grant or deny the permissions in Permissions.
- GrantExcept grants all permissions except those in Permissions, which it denies.
- DenyExcept denies all permissions except those in Permissions, which it grants.
- GrantAll and DenyAll grant or deny all permissions.

## EXAMPLES

### Example 1: Rename a role and change its priority

This example renames the DemoRole1 role in the AdStore9 identity store, sets its priority to 45, and enables it. The last line shows the role under its new name.

```powershell
Set-IdentityStoreRole -IdentityStoreName "AdStore9" -RoleName "DemoRole1" -NewName "DemoRole1_Renamed" -Priority 45 -Enabled $true
Get-IdentityStoreRoles -IdentityStoreName "AdStore9" -RoleName "DemoRole1_Renamed"
```

### Example 2: Change the criteria and remove a filter

This example sets the scope of the DemoRole2 role in the AdStore9 identity store to a container, sets the container by its distinguished name, and removes the filter that you specify as a type, an operator, and a value.

```powershell
Set-IdentityStoreRole -IdentityStoreName "AdStore9" -RoleName "DemoRole2" -CriteriaScope Container -DistinguishedName "ou=workingou,dc=example,dc=com" -FilterOperation Remove -CriteriaFilters @('type', 'is not', 'managementshell')
Get-IdentityStoreRoles -IdentityStoreName "AdStore9" -RoleName "DemoRole2" | Select-Object CriteriaScope, DistinguishedName, CriteriaFilters
```

### Example 3: Grant permissions

This example grants two permissions to the DemoRole2 role in the AdStore9 identity store, and then shows the permissions of the role.

```powershell
Set-IdentityStoreRole -IdentityStoreName "AdStore9" -RoleName "DemoRole2" -PermissionOperation Grant -Permissions "Manage any group", "Create Smart Group"
Get-IdentityStoreRoles -IdentityStoreName "AdStore9" -RoleName "DemoRole2" | Select-Object -ExpandProperty Permissions
```

## PARAMETERS

### -CriteriaFilters

Specifies criteria filters. Each filter has three parts, in this order:

- The filter type: Name or Type.
- The operator: "is exactly" or "is not".
- The value: for Name, the name of an available client, as shown in the Name property of Get-Client. For Type, an available client type name written without spaces, such as ManagementShell. Get-Client shows the Type with spaces between words, which you remove.

Specify one filter as an array of the three parts. Specify several filters as an array of such arrays, for example `@(@('Type','is exactly','ManagementShell'), @('Name','is not','Admin Center'))`. Required when FilterOperation is Add or Remove.

```yaml
Type: System.String[][]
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

### -CriteriaScope

Specifies the type of object that the role criteria apply to: Group or Container. See DESCRIPTION for what happens if you change it without DistinguishedName.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.CriteriaScope]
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
AcceptedValues:
- Group
- Container
HelpMessage: ''
```

### -Description

Specifies the new description of the role.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DistinguishedName

Specifies the distinguished name of the group or container for the role criteria. The object must exist in the identity store and match the scope. An empty string clears the value.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Enabled

Specifies whether the role is enabled. Specify $true or $false.

```yaml
Type: System.Nullable`1[System.Boolean]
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

### -FilterOperation

Specifies how to change the criteria filters: Add, Remove, or RemoveAll.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- Add
- Remove
- RemoveAll
HelpMessage: ''
```

### -IdentityStoreName

Specifies the name of the identity store that has the role. If you omit it, the command uses the connected identity store.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NewName

Specifies the new name of the role. The name must be unique in the identity store.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Operator

Specifies how Directory Manager joins the criteria filters: And or Or.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.JoiningOperator]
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
AcceptedValues:
- Or
- And
HelpMessage: ''
```

### -PermissionOperation

Specifies how to change the permissions: GrantAll, GrantExcept, Grant, Deny, DenyExcept, or DenyAll.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- GrantAll
- GrantExcept
- Grant
- Deny
- DenyExcept
- DenyAll
HelpMessage: ''
```

### -Permissions

Specifies permission names. To list them, use Get-RolePermissionNames. The names aren't case-sensitive. Required when PermissionOperation is Grant, GrantExcept, Deny, or DenyExcept.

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

### -Priority

Specifies the priority of the role, from 1 through 99. The value must not be in use by another role in the identity store.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -RoleName

Specifies the current name of the role to change.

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

The message "Security role updated." when the command saves a change. If nothing changes, the command returns nothing. If an error occurs while the command applies the changes, for example a duplicate name or priority, the command returns the error message as a string. If the identity store or role isn't found, or CriteriaFilters or Permissions is missing when required, the command stops with a terminating error.

## NOTES

If you omit IdentityStoreName, you must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
- [Get-RolePermissionNames](/docs/directorymanager/11.2/managementshell/identitystore/getrolepermissionnames.md)
- [Get-UserRole](/docs/directorymanager/11.2/managementshell/identitystore/getuserrole.md)
