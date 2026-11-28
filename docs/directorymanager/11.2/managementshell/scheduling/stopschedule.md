---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/stopschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Stop-Schedule
description: "Stops a running Directory Manager schedule, specified by name, in the connected identity store."
keywords:
  - Stop-Schedule
  - stop running schedule
  - scheduled job
  - Management Shell
sidebar_position: 70
---

# Stop-Schedule

## SYNOPSIS

Stops a running schedule.

## SYNTAX

### __AllParameterSets

```
Stop-Schedule -ScheduleName <string> [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Stop-Schedule terminates the run of a schedule if it is in progress. You specify the schedule by name. The command looks for the schedule in the connected identity store, and the name match is not case-sensitive.

The command sends the terminate request for the schedule and reports the result as text.

## EXAMPLES

### Example 1: Stop a schedule by name

This example stops the schedule named Nightly Group Update.

```powershell
Stop-Schedule -ScheduleName "Nightly Group Update"
```

### Example 2: Stop schedules from the pipeline

This example gets the schedules of the Group Usage Service (GUS) job type and pipes their names to Stop-Schedule.

```powershell
Get-Schedule -JobType GUS | Select-Object -Property Name | Stop-Schedule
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

### -ScheduleName

Specifies the name of the schedule to stop. The schedule must belong to the connected identity store. You can pipe the value, or pipe an object that has a matching property name.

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

You can pipe a schedule name to ScheduleName, by value or by property name.

## OUTPUTS

### System.String

Returns a message that says the job was terminated if it was running. If the command can't find the schedule, or another error occurs while it stops the schedule, it returns the error message as text. If the service reports that it couldn't stop the job, the command writes a warning.

## NOTES

You must connect to an identity store before you run this cmdlet, and the connected user needs the permission to manage scheduling.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md)
- [Get-TargetSchedules](/docs/directorymanager/11.2/managementshell/scheduling/gettargetschedule.md)
- [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md)
