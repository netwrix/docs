---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getidentitystoreroles
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-IdentityStoreRoles
description: "Gets the security roles of a Directory Manager identity store, including priority, criteria, and permissions."
keywords:
  - Get-IdentityStoreRoles
  - security roles
  - role permissions
  - identity store
  - PowerShell cmdlet
sidebar_position: 70
---

# Get-IdentityStoreRoles

## SYNOPSIS

Gets the security roles of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-IdentityStoreRoles [[-IdentityStoreName] <string>] [[-RoleName] <string>]
```

## ALIASES

None.

## DESCRIPTION

Get-IdentityStoreRoles returns the security roles of an identity store. For each role, the result includes its general properties, criteria, and granted permissions. The command doesn't change any settings.

If you omit IdentityStoreName, the command uses the connected identity store. If you omit RoleName, the command returns all roles.

## EXAMPLES

### Example 1: Get all roles of the connected identity store

This example gets all security roles of the connected identity store.

```powershell
Get-IdentityStoreRoles
```

### Example 2: Get one role in a specific store

This example gets the customrole1 role in the AdStore9 identity store.

```powershell
Get-IdentityStoreRoles -IdentityStoreName "AdStore9" -RoleName "customrole1"
```

### Example 3: Get several roles through the pipeline

This example pipes two role names to the command, which gets each role from the AdStore9 identity store.

```powershell
'customrole1', 'customrole2' | Get-IdentityStoreRoles -IdentityStoreName "AdStore9"
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. If you omit it, the command uses the connected identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -RoleName

Specifies the name of one role. If you omit it, the command returns all roles.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 1
  IsRequired: false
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

You can pipe a role name to RoleName, by value or by property name.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Role

One object when you specify RoleName, or one object for each role when you omit it. The properties are Name, Description, Priority, IsEnabled, IsReadonly, IsSystemOnly, CriteriaScope, DistinguishedName, Operator, CriteriaFilters, and Permissions. CriteriaScope is Group or Container, Operator is And or Or, Priority is an integer, and IsEnabled is Boolean. Each item in CriteriaFilters includes Name, Operator, and Value properties. Permissions is a collection of the names of the permissions that the role grants.

### System.String

If an error occurs while the command gets the roles, for example when it can't find the store or role, the command returns the error message as a string.

## NOTES

If you omit IdentityStoreName, you must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-IdentityStoreRole](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystorerole.md)
- [Get-RolePermissionNames](/docs/directorymanager/11.2/managementshell/identitystore/getrolepermissionnames.md)
- [Get-UserRole](/docs/directorymanager/11.2/managementshell/identitystore/getuserrole.md)
- [Get-ConnectedUserRole](/docs/directorymanager/11.2/managementshell/general/getconnecteduserrole.md)
