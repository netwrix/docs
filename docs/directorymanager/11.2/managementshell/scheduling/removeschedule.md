---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/removeschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-Schedule
description: "Deletes a schedule from the connected identity store, identified by its name."
keywords:
  - Remove-Schedule
  - delete schedule
  - scheduled job
  - Directory Manager PowerShell
sidebar_position: 50
---

# Remove-Schedule

## SYNOPSIS

Deletes a schedule.

## SYNTAX

### Schedule Name

```
Remove-Schedule -ScheduleName <string> [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-Schedule deletes a schedule from the connected identity store. After it deletes the schedule, it also deletes the token file for the schedule from the Schedules folder of the local Directory Manager installation, if the file exists.

Specify the schedule by its exact name. The match ignores case. If no schedule, or more than one, has the name, the command reports an error and deletes nothing. You can pipe schedule names, or objects with a Name property, to the command.

## EXAMPLES

### Example 1: Delete one schedule

This example deletes the schedule named GUS811_1 and then lists the remaining schedule names.

```powershell
Remove-Schedule -ScheduleName "GUS811_1"
Get-Schedule | Select-Object -Property Name
```

### Example 2: Delete several schedules through the pipeline

This example deletes two schedules and then lists the remaining schedule names.

```powershell
"GUS_1","GUS_2" | Remove-Schedule
Get-Schedule | Select-Object -Property Name
```

### Example 3: Delete all schedules of one job type

This example deletes every Glm (Group Life Cycle) schedule and then lists the remaining schedules of that type.

```powershell
Get-Schedule -JobType Glm | Select-Object -Property Name | Remove-Schedule
Get-Schedule -JobType Glm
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

Specifies the name of the schedule to delete.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- JobName
- TaskName
- Job
- Task
- Name
ParameterSets:
- Name: Schedule Name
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

The command returns the text "The job has been deleted successfully." after it deletes the schedule. It can return other error messages as text. A name that matches no schedule, or more than one, causes an error.

### System.Management.Automation.WarningRecord

The command writes a warning if the service reports that it did not delete the job.

## NOTES

You must connect to an identity store before you run this cmdlet.

The connected user must have the permission to manage scheduling.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [New-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/newschedule.md)
- [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md)
