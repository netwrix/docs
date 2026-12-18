---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getconnecteduserrole
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ConnectedUserRole
description: "Get the highest-priority security role, or all security roles, of the connected Directory Manager user."
keywords:
  - Get-ConnectedUserRole
  - security roles
  - connected user
  - Management Shell
---

# Get-ConnectedUserRole

## SYNOPSIS

Gets the security roles of the connected user.

## SYNTAX

### __AllParameterSets

```
Get-ConnectedUserRole [-All]
```

## ALIASES

None.

## DESCRIPTION

Gets the security roles of the user who is connected to the identity store. This command doesn't change anything.

By default, the command returns one role: the highest-priority role, which is the one with the lowest Priority value. Use All to return every role of the connected user.

The command stops with an error if it can't determine the connected user, or if no role is associated with that user.

## EXAMPLES

### Example 1: Get the highest-priority role

This command returns the role with the lowest Priority value among the roles of the connected user.

```powershell
Get-ConnectedUserRole
```

### Example 2: Get all roles

This command returns every role of the connected user.

```powershell
Get-ConnectedUserRole -All
```

## PARAMETERS

### -All

Returns every role of the connected user. If you omit it, the command returns only the role with the lowest Priority value.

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

You can't pipe objects to this command.

## OUTPUTS

### Imanami.GroupID.DataTransferObjects.DataContracts.Services.User.UserRole

Without All, one role object. With All, each role of the connected user as a separate object. Role properties include Id, Name, Priority, IsHelpdeskRole, and Permissions.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md)
- [Get-UserRole](/docs/directorymanager/11.2/managementshell/identitystore/getuserrole.md)
