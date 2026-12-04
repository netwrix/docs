---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getconnecteduser
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ConnectedUser
description: "Shows the display name, lock status, identity store, roles, and object GUID of the connected user."
keywords:
  - Get-ConnectedUser
  - connected user
  - user roles
  - Management Shell
  - Directory Manager PowerShell
sidebar_position: 30
---

# Get-ConnectedUser

## SYNOPSIS

Gets information about the user connected to the Management Shell session.

## SYNTAX

### __AllParameterSets

```
Get-ConnectedUser
```

## ALIASES

None.

## DESCRIPTION

Get-ConnectedUser retrieves general information about the user who is connected in the current Management Shell session: the display name, whether the account is locked, the identity store name, the role names, and the object GUID. The command doesn't change anything.

## EXAMPLES

### Example 1: Show the connected user

This example shows information about the connected user.

```powershell
Get-ConnectedUser
```

## PARAMETERS

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.UserCompact

One object with the properties DisplayName, AccountLocked, IdentityStoreName, RoleNames (ordered by role priority), and ObjectGuid.

### System.String

Error messages are returned as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-ConnectedStoreInformation](/docs/directorymanager/11.2/managementshell/general/getconnectedstoreinformation.md)
- [Get-Computer](/docs/directorymanager/11.2/managementshell/general/getcomputer.md)
