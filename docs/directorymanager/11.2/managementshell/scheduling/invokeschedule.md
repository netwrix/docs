---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/invokeschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Invoke-Schedule
description: "Runs a schedule in the connected identity store now, identified by its name, without waiting for a trigger."
keywords:
  - Invoke-Schedule
  - run schedule
  - scheduled job
  - Directory Manager PowerShell
sidebar_position: 30
---

# Invoke-Schedule

## SYNOPSIS

Runs a schedule now.

## SYNTAX

### __AllParameterSets

```
Invoke-Schedule -ScheduleName <string> [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Invoke-Schedule asks the scheduling service to run a schedule in the connected identity store. The job that runs can change data, depending on its type and configuration.

Specify the schedule by its exact name. The match ignores case. You can pipe schedule names, or objects with a Name property, to the command to run several schedules.

## EXAMPLES

### Example 1: Run a schedule by name

This example runs the schedule named GUS1.

```powershell
Invoke-Schedule -ScheduleName "GUS1"
```

### Example 2: Run schedules through the pipeline

This example runs every Group Usage Service (GUS) schedule in the connected identity store.

```powershell
Get-Schedule -JobType GUS | Select-Object -Property Name | Invoke-Schedule
```

## PARAMETERS

### -Credentials

Accepts a PSCredential object.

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

### -ScheduleName

Specifies the name of the schedule to run.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- TaskName
- Job
- Name
- Schedule
- Task
ParameterSets:
- Name: (All)
  Position: Named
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

You can pipe schedule names to ScheduleName, including by property name.

## OUTPUTS

### System.String

The command returns the text "Schedule job has started." when the service accepts the request. It also returns error messages as text, such as when it finds no schedule, or more than one, with the name.

### System.Management.Automation.WarningRecord

The command writes a warning if the service reports that it could not start the job.

## NOTES

You must connect to an identity store before you run this cmdlet.

The connected user must have the permission to manage scheduling.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [Stop-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/stopschedule.md)
- [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md)
- [New-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/newschedule.md)
