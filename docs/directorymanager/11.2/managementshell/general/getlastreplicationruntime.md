---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getlastreplicationruntime
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-LastReplicationRunTime
description: "Gets the date and time of the last replication of the connected identity store."
keywords:
  - Get-LastReplicationRunTime
  - last replication time
  - replication
  - identity store
  - Directory Manager PowerShell
---

# Get-LastReplicationRunTime

## SYNOPSIS

Gets the date and time of the last replication of the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-LastReplicationRunTime [-PassThru]
```

## ALIASES

None.

## DESCRIPTION

Get-LastReplicationRunTime returns the date and time of the last replication of the identity store that you're connected to. The command doesn't change any data.

If the identity store has no recorded replication, the command returns nothing and writes the verbose message "Not replicated yet." With PassThru, it returns the minimum DateTime value in that case, so that your script always receives a date.

## EXAMPLES

### Example 1: Get the last replication time

This example returns the date and time of the last replication of the connected identity store.

```powershell
Get-LastReplicationRunTime
```

### Example 2: Always return a date

This example stores the last replication time and checks it. True means that no replication is recorded, because PassThru returns the minimum DateTime value in that case.

```powershell
$lastRun = Get-LastReplicationRunTime -PassThru
$lastRun -eq [DateTime]::MinValue
```

## PARAMETERS

### -PassThru

Returns the minimum DateTime value ([DateTime]::MinValue) when the identity store has no recorded replication. Without this switch, the command returns nothing in that case.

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

### System.DateTime

The date and time of the last replication. If no replication is recorded, the command returns nothing, or the minimum DateTime value when you use PassThru.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-ReplicationStatus](/docs/directorymanager/11.2/managementshell/general/getreplicationstatus.md)
- [Invoke-Replication](/docs/directorymanager/11.2/managementshell/general/invokereplication.md)
