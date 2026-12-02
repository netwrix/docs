---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/setschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Schedule
description: "Changes a schedule's name, targets, credentials, notifications, status, triggers, or Group Usage Service settings."
keywords:
  - Set-Schedule
  - modify schedule
  - schedule triggers
  - notification settings
  - Directory Manager PowerShell
sidebar_position: 60
---

# Set-Schedule

## SYNOPSIS

Changes the settings of a schedule.

## SYNTAX

### __AllParameterSets

```
Set-Schedule -ScheduleName <string> [-NewName <string>] [-TargetOperation <string>]
 [-Targets <string[]>] [-UserName <string>] [-Password <string>] [-SetNotifications <bool>]
 [-Recepients <string[]>] [-SendToOwners <bool>]
 [-NotificationSendingCriteria <NotificationSendingCriteria>] [-Enabled <bool>]
 [-TriggerOperation <string>] [-TriggerId <int>] [-TriggerType <TaskTriggerType>]
 [-StartTime <datetime>] [-MonthDate <int>] [-YearMonths <MonthsOfTheYear>]
 [-MonthWeek <WhichWeekV2>] [-WeekDays <DaysOfTheWeek>] [-DaysInterval <int>] [-WeeksInterval <int>]
 [-Repeat] [-RepeatInterval <int>] [-RepeatDuration <int>] [-EndDate <datetime>] [-TriggerDisabled]
 [-KillAtDurationEnd] [-IncludeAllContainers] [-IncludeSpecifiedContainers]
 [-MessagingSystems <string[]>] [-IncludeAllMessagingServers] [-IncludeSpecifiedMessagingServers]
 [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Set-Schedule overwrites settings of a schedule in the connected identity store, and some options delete targets, triggers, or notification settings. Identify the schedule with ScheduleName.

The following options remove or replace stored values:

- SetNotifications $false turns off notifications and clears the sending criteria, the owner option, and the recipients.
- SetNotifications $true replaces the sending criteria and recipients. SendToOwners keeps its value if you omit it.
- TargetOperation Remove removes the targets that you list.
- TriggerOperation can remove one trigger, all triggers of one type, or all triggers.
- IncludeAllContainers removes the stored targets of a GUS (Group Usage Service) job and includes all containers.
- MessagingSystems replaces the messaging system list of a GUS job and turns off the all-messaging-systems option.
- IncludeAllMessagingServers clears the messaging system list of a GUS job and includes all of them.

Targets apply only with TargetOperation. Adding targets turns off the include-all-containers option. UserLifeCycle jobs don't use targets. Glm (Group Life Cycle), ManagedByLifeCycle, MembershipLifeCycle, and OrphanGroupUpdater jobs accept only containers.

Notification settings apply only to SmartGroup schedules. Recepients, SendToOwners, and NotificationSendingCriteria take effect only with SetNotifications $true. The container and messaging system options apply only to GUS jobs. For GUS and OrphanGroupUpdater schedules, the identity store must have a messaging system.

To add a trigger, set TriggerOperation to add and specify TriggerType. Daily, Weekly, Monthly, MonthlyDOW, and Time (one-time) triggers require StartTime. Daily triggers also require DaysInterval. Weekly triggers require WeekDays and WeeksInterval. Monthly triggers require YearMonths and MonthDate. MonthlyDOW triggers require YearMonths, MonthWeek, and one day in WeekDays. To repeat a trigger, specify Repeat with RepeatInterval and RepeatDuration.

If nothing needs to change, the command returns the text "Schedule needs no updation".

## EXAMPLES

### Example 1: Add a daily trigger

This example adds a trigger that runs the schedule every day, starting at 03:00, and then reads the triggers.

```powershell
Set-Schedule -ScheduleName "GUS1" -TriggerOperation "add" -TriggerType Daily -StartTime "03:00" -DaysInterval 1
(Get-Schedule -ScheduleName "GUS1").Triggers
```

### Example 2: Change notification settings

This example configures a SmartGroup schedule to notify a recipient and the target owners every time the job runs, and then reads the settings.

```powershell
Set-Schedule -ScheduleName "SmartGroupDaily" -SetNotifications $true -Recepients "recipient1@example.com" -SendToOwners $true -NotificationSendingCriteria Always
Get-Schedule -ScheduleName "SmartGroupDaily" | Select-Object -Property Name,SendReport,SendOnSuccess,SendOnFailure,SendOnMembershipUpdate,SendToOwner,SendToSpecified
```

### Example 3: Rename and disable a schedule

This example renames a schedule, disables it, and then reads it by its new name.

```powershell
Set-Schedule -ScheduleName "GUS1" -NewName "GUS1_Disabled" -Enabled $false
Get-Schedule -ScheduleName "GUS1_Disabled" | Select-Object -Property Name,IsEnabled
```

## PARAMETERS

### -Credentials

Specifies a new account for the schedule, as a PSCredential object. To create the value, use Get-Credential.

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

### -DaysInterval

Specifies the interval, in days, for a daily trigger. It's required when you add a daily trigger.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -Enabled

Specify $true to enable the schedule or $false to disable it.

```yaml
Type: System.Nullable`1[System.Boolean]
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
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -EndDate

Specifies when a new trigger ends. If you omit it, the trigger has no end date. Pass a DateTime value or a string that PowerShell converts to one, such as "2026-12-01 16:56".

```yaml
Type: System.Nullable`1[System.DateTime]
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

### -IncludeAllContainers

For a GUS job, includes all containers and removes the stored targets. Don't use it with IncludeSpecifiedContainers.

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

### -IncludeAllMessagingServers

For a GUS job, includes all messaging systems and clears the stored list. Don't use it with IncludeSpecifiedMessagingServers.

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

### -IncludeSpecifiedContainers

For a GUS job, turns off the include-all-containers option so the job uses its targets. The schedule must have targets. You can add them with TargetOperation in the same command. Don't use it with IncludeAllContainers.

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

### -IncludeSpecifiedMessagingServers

For a GUS job, turns off the include-all-messaging-systems option so the job uses its stored list. The schedule must have a list. You can set it with MessagingSystems in the same command. Don't use it with IncludeAllMessagingServers.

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

### -KillAtDurationEnd

With Repeat, stops a running job when the repetition duration ends.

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

### -MessagingSystems

For a GUS job, specifies the messaging servers by server name. The list replaces the stored list.

```yaml
Type: System.String[]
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

### -MonthDate

Specifies the day of the month for a monthly trigger.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -MonthWeek

Specifies the week of the month for a MonthlyDOW trigger: FirstWeek, SecondWeek, ThirdWeek, FourthWeek, LastWeek, or AllWeeks.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.WhichWeekV2]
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
AcceptedValues:
- 'FirstWeek'
- 'SecondWeek'
- 'ThirdWeek'
- 'FourthWeek'
- 'LastWeek'
- 'AllWeeks'
HelpMessage: ''
```

### -NewName

Specifies a new name for the schedule. No other schedule can have the name.

```yaml
Type: System.String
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

### -NotificationSendingCriteria

Specifies when to send notifications: Always, OnSuccess, OnFailure, or OnMembershipChanged. It's required when SetNotifications is $true.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.NotificationSendingCriteria]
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
AcceptedValues:
- 'Always'
- 'OnSuccess'
- 'OnFailure'
- 'OnMembershipChanged'
HelpMessage: ''
```

### -Password

Specifies the password of the account in UserName, as plain text. Use Credentials instead where possible.

```yaml
Type: System.String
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

### -Recepients

Specifies the email addresses of the notification recipients. They replace the stored list. The parameter name is spelled Recepients. It's required when SetNotifications is $true.

```yaml
Type: System.String[]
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

### -Repeat

Repeats a new trigger. Specify RepeatInterval and RepeatDuration with it.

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

### -RepeatDuration

Specifies how long a new trigger repeats, in minutes.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -RepeatInterval

Specifies the time between repetitions, in minutes.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -ScheduleName

Specifies the name of the schedule to change. The match uses the exact name and ignores case.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SendToOwners

Specifies whether notifications also go to the owners of the targets. It takes effect only with SetNotifications $true.

```yaml
Type: System.Nullable`1[System.Boolean]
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
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -SetNotifications

Specifies whether a SmartGroup schedule sends notifications. The value $true requires Recepients and NotificationSendingCriteria. The value $false clears the notification settings.

```yaml
Type: System.Nullable`1[System.Boolean]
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
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -StartTime

Specifies the date and time when a new trigger starts. Pass a DateTime value or a string that PowerShell converts to one, such as "2026-12-01 16:56".

```yaml
Type: System.DateTime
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

### -TargetOperation

Specifies whether to add or remove the targets in Targets. Targets is required.

```yaml
Type: System.String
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
AcceptedValues:
- 'Add'
- 'Remove'
HelpMessage: ''
```

### -Targets

Specifies the targets for TargetOperation. To add targets, use distinguished names, common names, SAM account names, GUIDs, or SIDs of groups or containers. To remove targets, use their distinguished names.

```yaml
Type: System.String[]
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

### -TriggerDisabled

Adds the new trigger in a disabled state.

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

### -TriggerId

Specifies the ID of the trigger to remove with the remove single by id operation. Use Get-Schedule to see the TriggerId values in the Triggers property.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -TriggerOperation

Specifies the trigger change. Valid values are "add", "remove single by id", "remove by type", and "remove all". Enclose values that contain spaces in quotation marks. The value "add" adds a trigger. The value "remove single by id" removes the trigger in TriggerId. The value "remove by type" removes all triggers of the type in TriggerType. The value "remove all" removes all triggers.

```yaml
Type: System.String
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
AcceptedValues:
- 'add'
- 'remove single by id'
- 'remove by type'
- 'remove all'
HelpMessage: ''
```

### -TriggerType

Specifies the type of trigger to add, or the type of triggers to remove with "remove by type". To add a trigger, use Time (one-time), Daily, Weekly, Monthly, or MonthlyDOW with the settings that DESCRIPTION lists. Specify this parameter when you use "remove by type".

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.TaskTriggerType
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
AcceptedValues:
- 'Event'
- 'Time'
- 'Daily'
- 'Weekly'
- 'Monthly'
- 'MonthlyDOW'
- 'Idle'
- 'Registration'
- 'Boot'
- 'Logon'
- 'SessionStateChange'
- 'Custom'
HelpMessage: ''
```

### -UserName

Specifies the user name of a new account for the schedule. Specify Password with it.

```yaml
Type: System.String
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

### -WeekDays

Specifies the days of the week for a Weekly or MonthlyDOW trigger: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, or AllDays. A MonthlyDOW trigger takes a single weekday. For a Weekly trigger, pass several days as comma-separated quoted values, such as -WeekDays "Monday","Friday".

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.DaysOfTheWeek]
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
AcceptedValues:
- 'Sunday'
- 'Monday'
- 'Tuesday'
- 'Wednesday'
- 'Thursday'
- 'Friday'
- 'Saturday'
- 'AllDays'
HelpMessage: ''
```

### -WeeksInterval

Specifies the interval, in weeks, for a weekly trigger. It's required when you add a weekly trigger.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -YearMonths

Specifies the months for a Monthly or MonthlyDOW trigger: January, February, March, April, May, June, July, August, September, October, November, December, or AllMonths. To pass several months, use comma-separated quoted values, such as -YearMonths "March","August".

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.MonthsOfTheYear]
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
AcceptedValues:
- 'January'
- 'February'
- 'March'
- 'April'
- 'May'
- 'June'
- 'July'
- 'August'
- 'September'
- 'October'
- 'November'
- 'December'
- 'AllMonths'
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

### System.String

The command returns the text "Schedule has been updated." or "Schedule needs no updation". For other failures, it can return error messages as text. If the schedule name isn't found or a required related parameter is missing, the command stops with an error.

## NOTES

You must connect to an identity store before you run this cmdlet.

The connected user must have the permission to manage scheduling.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [New-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/newschedule.md)
- [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md)
- [Stop-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/stopschedule.md)
- [Remove-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/removeschedule.md)
