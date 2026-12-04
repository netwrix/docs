---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getreplicationstatus
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ReplicationStatus
description: "Gets the last replication time and the elapsed time for one identity store or all identity stores."
keywords:
  - Get-ReplicationStatus
  - replication status
  - last replication time
  - identity store
  - Directory Manager PowerShell
sidebar_position: 50
---

# Get-ReplicationStatus

## SYNOPSIS

Gets the replication status of one identity store or all identity stores.

## SYNTAX

### __AllParameterSets

```
Get-ReplicationStatus [[-IdentityStoreName] <string>]
```

## ALIASES

None.

## DESCRIPTION

Get-ReplicationStatus returns replication information for identity stores. For each store, you get its name, the time of its last replication in local time, the time elapsed since then, and a set of named time stamps. The command doesn't change any data.

If you omit IdentityStoreName, the command returns the status of all identity stores as one list. If you specify a name, it returns the status of that store.

## EXAMPLES

### Example 1: Get the status of all identity stores

This example returns the replication status of all identity stores.

```powershell
Get-ReplicationStatus
```

### Example 2: Get the status of one identity store

This example returns the replication status of the identity store named AdStore9.

```powershell
Get-ReplicationStatus -IdentityStoreName "AdStore9"
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive. If no identity store has that name, the command reports an error. If you omit this parameter, the command returns the status of all identity stores.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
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

You can pipe an identity store name to IdentityStoreName, by value or by property name.

## OUTPUTS

### System.Object

With IdentityStoreName, one object with the properties Name, ReplicationTime (local time, empty if there is no replication time), ElapsedTime (the time since ReplicationTime, empty if there is no replication time), and TimeStamps (named date and time values).

### List[System.Object]

Without IdentityStoreName, a single list that contains one such object for each identity store. The command sends the list to the pipeline as one object.

## NOTES

The command reads replication information from the Directory Manager services.

## RELATED LINKS

- [Invoke-Replication](/docs/directorymanager/11.2/managementshell/general/invokereplication.md)
- [Get-LastReplicationRunTime](/docs/directorymanager/11.2/managementshell/general/getlastreplicationruntime.md)
