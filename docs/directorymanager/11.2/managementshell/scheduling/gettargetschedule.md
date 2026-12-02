---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/gettargetschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-TargetSchedules
description: "Lists the schedules that run on a specified group or organizational unit in the connected identity store."
keywords:
  - Get-TargetSchedules
  - target schedules
  - group schedules
  - OU schedules
  - Management Shell
sidebar_position: 20
---

# Get-TargetSchedules

## SYNOPSIS

Gets the schedules that run on a group or organizational unit.

## SYNTAX

### __AllParameterSets

```
Get-TargetSchedules [-Identity] <string> [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-TargetSchedules returns the schedules of the connected identity store that have the specified group or organizational unit (OU) as a target. The result also includes every schedule of the identity store that is set to include all containers.

The command doesn't change anything.

## EXAMPLES

### Example 1: Get the schedules on an OU

This example gets the schedules for an OU, specified by its distinguished name.

```powershell
Get-TargetSchedules -Identity "OU=WorkingOU,DC=example,DC=com"
```

### Example 2: Get names and job types for several targets

This example pipes an OU and a group to the command and shows only the name and job type of each schedule.

```powershell
"OU=WorkingOU,DC=example,DC=com", "CN=SGroup1,OU=SampleOU,DC=example,DC=com" | Get-TargetSchedules | Select-Object -Property Name,JobType
```

## PARAMETERS

### -Credentials

Specifies a user credential for the command. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PsCreds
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

### -Identity

Specifies the group or OU. The command matches the value exactly against the SAM account name, common name, user principal name, GUID, SID, or distinguished name (of a group or an OU). The value must match one object.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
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

You can pipe a group or OU identity to Identity, by value or by property name.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Schedule

Returns zero or more schedules, with properties such as Name, JobType, Targets, Triggers, IncludeAllContainers, IsEnabled, MostRecentRunTime, NextRunTime, and IdentityStoreName.

### System.String

If the command finds no schedules, it returns the text No schedules found. If it doesn't recognize the target as a group or OU, or another error occurs while it processes the target, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet, and the connected user needs the permission to manage scheduling.

A valid Directory Manager license is required.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [Stop-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/stopschedule.md)
- [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md)
