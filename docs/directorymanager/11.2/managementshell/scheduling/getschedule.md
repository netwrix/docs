---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/getschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Schedule
description: "Lists the schedules in the connected identity store, or filters them by name, job type, trigger type, or notifications."
keywords:
  - Get-Schedule
  - scheduled jobs
  - job type
  - trigger type
  - Directory Manager PowerShell
sidebar_position: 10
---

# Get-Schedule

## SYNOPSIS

Retrieves schedules from the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-Schedule [-ScheduleName <string>] [-JobType <JobType>] [-TriggerType <TriggerType>]
 [-HavingNotifications <bool>] [-MatchingCriteria <JoiningOperator>] [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Schedule returns schedules that belong to the connected identity store. The command doesn't change any data. Without filters, it returns all of them, including disabled ones.

Use ScheduleName to get one schedule. When you specify ScheduleName, the other filters don't apply. Otherwise, use JobType, TriggerType, and HavingNotifications to filter the list. By default, a schedule is returned if it matches any filter. Set MatchingCriteria to And to return only schedules that match all of them.

## EXAMPLES

### Example 1: Get one schedule by name

This example returns the schedule named GUS1.

```powershell
Get-Schedule -ScheduleName "GUS1"
```

### Example 2: Combine filters

This example returns the Smart Group schedules that also send notifications.

```powershell
Get-Schedule -JobType SmartGroup -HavingNotifications $true -MatchingCriteria And
```

### Example 3: Get all schedules

This example returns every schedule in the connected identity store and shows selected properties.

```powershell
Get-Schedule | Select-Object -Property Name,JobType,IsEnabled,NextRunTime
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

### -HavingNotifications

Specify $true to select schedules that send notifications. To skip this filter, omit the parameter.

```yaml
Type: System.Nullable`1[System.Boolean]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- NotificationsEnabled
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -JobType

Specifies the job type to filter on: None, SmartGroup, SynchronizeJob, Reporting, Glm, MembershipLifeCycle, SchemaReplication, GUS, HistoryRetention, UserLifeCycle, OrphanGroupUpdater, ManagedByLifeCycle, WorkflowApproverAcceleration, Entitlement, ReportPortal, EntitlementScope, SynchronizeJobPortal, EntitlementTemporaryPermission, or HealthMeter.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.JobType]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ScheduleTypes
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'None'
- 'SmartGroup'
- 'SynchronizeJob'
- 'Reporting'
- 'Glm'
- 'MembershipLifeCycle'
- 'SchemaReplication'
- 'GUS'
- 'HistoryRetention'
- 'UserLifeCycle'
- 'OrphanGroupUpdater'
- 'ManagedByLifeCycle'
- 'WorkflowApproverAcceleration'
- 'Entitlement'
- 'ReportPortal'
- 'EntitlementScope'
- 'SynchronizeJobPortal'
- 'EntitlementTemporaryPermission'
- 'HealthMeter'
HelpMessage: ''
```

### -MatchingCriteria

Specifies how to combine the filters. Or returns schedules that match any filter. And returns schedules that match all filters. The default is Or.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.JoiningOperator
DefaultValue: 'Or'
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
AcceptedValues:
- 'Or'
- 'And'
HelpMessage: ''
```

### -ScheduleName

Specifies the name of one schedule. The match uses the exact name and ignores case.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- JobNames
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -TriggerType

Specifies the trigger type to filter on: RunOnce, RunDaily, RunWeekly, RunMonthly, RunMonthlyDOW, OnIdle, OnSystemStart, or OnLogon. These names differ from the TriggerType values of New-Schedule and Set-Schedule.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.TriggerType]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'RunOnce'
- 'RunDaily'
- 'RunWeekly'
- 'RunMonthly'
- 'RunMonthlyDOW'
- 'OnIdle'
- 'OnSystemStart'
- 'OnLogon'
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

### Imanami.GroupID.DataTransferObjects.Enums.JobType

You can pipe a job type to JobType.

### Imanami.GroupID.DataTransferObjects.Enums.TriggerType

You can pipe a trigger type to TriggerType.

### System.Boolean

You can pipe a Boolean value to HavingNotifications.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Schedule

One object for each schedule. Properties include Name, JobType, IsEnabled, Triggers, Targets, IncludeAllContainers, MessagingSystems, IncludeAllMessageSystems, NextRunTime, MostRecentRunTime, LastProcessedTime, IdentityStoreName, SendReport, SendOnSuccess, SendOnFailure, SendOnMembershipUpdate, SendToOwner, and SendToSpecified. For job types other than Smart Group, the notification flags are False and SendToSpecified is N/A.

### System.String

The command returns error messages as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

The connected user must have the permission to manage scheduling.

A valid user management or group management license is required.

## RELATED LINKS

- [Get-TargetSchedules](/docs/directorymanager/11.2/managementshell/scheduling/gettargetschedule.md)
- [New-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/newschedule.md)
- [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md)
- [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md)
- [Remove-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/removeschedule.md)
- [Stop-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/stopschedule.md)
