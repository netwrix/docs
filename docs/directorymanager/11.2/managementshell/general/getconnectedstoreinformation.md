---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getconnectedstoreinformation
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ConnectedStoreInformation
description: "Shows details, replication time, and messaging servers of the connected identity store."
keywords:
  - Get-ConnectedStoreInformation
  - identity store
  - replication time
  - messaging servers
  - Directory Manager PowerShell
sidebar_position: 20
---

# Get-ConnectedStoreInformation

## SYNOPSIS

Gets information about the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-ConnectedStoreInformation
```

## ALIASES

None.

## DESCRIPTION

Get-ConnectedStoreInformation retrieves information about the identity store that the current Management Shell session is connected to. It returns the identity store, its creation date, the last replication time to Elasticsearch, and the available messaging servers, sorted by priority. The command doesn't change anything.

## EXAMPLES

### Example 1: Show information about the connected store

This example returns the information about the connected identity store and lists every property.

```powershell
Get-ConnectedStoreInformation | Format-List -Property *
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.ConnectedStoreInfo

One object with the properties IdentityStore (details of the store, such as Id and Name), CreationDate, LastReplicationTime, and MessagingServers. If no replication time is available, LastReplicationTime holds the minimum date value.

### System.String

Error messages are returned as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md)
- [Get-Computer](/docs/directorymanager/11.2/managementshell/general/getcomputer.md)
