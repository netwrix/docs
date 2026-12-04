---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/scheduling/newschedule
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-Schedule
description: "Creates a schedule in the connected identity store with a job type, targets, a daily, weekly, or monthly trigger, and credentials."
keywords:
  - New-Schedule
  - create schedule
  - Smart Group job
  - GUS job
  - Directory Manager PowerShell
sidebar_position: 40
---

# New-Schedule

## SYNOPSIS

Creates a schedule.

## SYNTAX

### Plain Text Creds

```
New-Schedule -ScheduleName <string> -JobType <JobType> -TriggerType <TaskTriggerType>
 -StartTime <datetime> [-Targets <string[]>] [-IncludeAllContainers <string>] [-UserName <string>]
 [-Password <string>] [-WeekDays <DaysOfTheWeek>] [-YearMonths <MonthsOfTheYear>] [-MonthDate <int>]
 [-EnableNotifications <bool>] [-Recepients <string[]>] [-SendToOwners <bool>]
 [-NotificationSendingCriteria <NotificationSendingCriteria>] [-MessagingSystems <string[]>]
 [-IncludeAllMessagingSystems <bool>] [-Credentials <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

New-Schedule creates an enabled schedule in the connected identity store. It also registers a client for the schedule in Directory Manager. The schedule name must be unique across identity stores, ignoring case.

Specify the account for the schedule with Credentials, or with UserName and Password. Credentials is the recommended choice because you don't enter the password in the command. If you specify Credentials, the command doesn't use UserName and Password.

The command creates one trigger:

- Daily runs every day.
- Weekly runs every week on the days in WeekDays, which is required.
- Monthly runs on the day in MonthDate in the months in YearMonths. Both are required.

To add another trigger type, use Set-Schedule.

Targets are required for all job types except UserLifeCycle and GUS (Group Usage Service). Glm (Group Life Cycle), ManagedByLifeCycle, MembershipLifeCycle, and OrphanGroupUpdater jobs accept only containers as targets. A GUS job needs targets or IncludeAllContainers set to True. It also needs MessagingSystems or IncludeAllMessagingSystems, and the identity store must have a messaging system. An OrphanGroupUpdater job requires an SMTP server on the identity store. For a Glm job without an SMTP server, the command creates the schedule and writes a warning.

Notification settings apply only to SmartGroup schedules.

## EXAMPLES

### Example 1: Create a daily SmartGroup schedule with notifications

This example creates a SmartGroup schedule with a daily trigger, a start time of 16:56, the Recruiting OU as its target, and the account that you enter with Get-Credential as the schedule's account. The schedule sends notifications to a recipient and the target owners when the job succeeds. The example then reads the schedule.

```powershell
$credential = Get-Credential
New-Schedule -ScheduleName "SmartGroupDaily" -JobType SmartGroup -TriggerType Daily -StartTime "16:56" -Targets "OU=Recruiting,DC=example,DC=com" -Credentials $credential -EnableNotifications $true -Recepients "recipient1@example.com" -SendToOwners $true -NotificationSendingCriteria OnSuccess
Get-Schedule -ScheduleName "SmartGroupDaily"
```

### Example 2: Create a monthly schedule

This example creates a SmartGroup schedule with a monthly trigger that runs on day 7 of March, August, and September, with a start time of 16:56. The target is the Recruiting OU, and the account that you enter with Get-Credential is the schedule's account. The example then reads the triggers.

```powershell
$credential = Get-Credential
New-Schedule -ScheduleName "SmartGroupMonthly" -JobType SmartGroup -TriggerType Monthly -StartTime "16:56" -YearMonths "March","August","September" -MonthDate 7 -Targets "OU=Recruiting,DC=example,DC=com" -Credentials $credential
(Get-Schedule -ScheduleName "SmartGroupMonthly").Triggers
```

### Example 3: Create a GUS schedule for all containers and messaging systems

This example creates a GUS schedule with a daily trigger and a start time of 16:56 that includes all containers and all messaging systems. The account that you enter with Get-Credential is the schedule's account. The example then reads the container and messaging system settings.

```powershell
$credential = Get-Credential
New-Schedule -ScheduleName "GusDaily" -JobType GUS -TriggerType Daily -StartTime "16:56" -IncludeAllContainers "true" -IncludeAllMessagingSystems $true -Credentials $credential
Get-Schedule -ScheduleName "GusDaily" | Select-Object -Property Name,IncludeAllContainers,IncludeAllMessageSystems
```

## PARAMETERS

### -Credentials

Specifies the account for the schedule, as a PSCredential object. To create the value, use Get-Credential.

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

### -EnableNotifications

Specifies whether the schedule sends notifications. If True, Recepients is required. The setting applies only to SmartGroup schedules. The default is False.

```yaml
Type: System.Boolean
DefaultValue: 'False'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -IncludeAllContainers

For a GUS job, specify True to include all containers instead of Targets. Valid values are True and False.

```yaml
Type: System.String
DefaultValue: 'False'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -IncludeAllMessagingSystems

For a GUS job, specifies whether to include all messaging systems. If False, MessagingSystems is required.

```yaml
Type: System.Boolean
DefaultValue: 'False'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -JobType

Specifies the type of job: SmartGroup, SynchronizeJob, Reporting, Glm, MembershipLifeCycle, SchemaReplication, GUS, HistoryRetention, UserLifeCycle, OrphanGroupUpdater, ManagedByLifeCycle, WorkflowApproverAcceleration, Entitlement, ReportPortal, EntitlementScope, SynchronizeJobPortal, EntitlementTemporaryPermission, or HealthMeter. The value None isn't allowed.

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.JobType
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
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

### -MessagingSystems

For a GUS job, specifies the messaging servers to include, by server name. You can also pass one string with names separated by semicolons.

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
  ValueFromPipelineByPropertyName: true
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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotificationSendingCriteria

Specifies when a SmartGroup schedule sends notifications: Always, OnSuccess, OnFailure, or OnMembershipChanged. The default is Always.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.NotificationSendingCriteria
DefaultValue: 'Always'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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
- Name: Plain Text Creds
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Recepients

Specifies the notification recipients. The parameter name is spelled Recepients. You can also pass one string with addresses separated by semicolons. At least one is required when EnableNotifications is True.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ScheduleName

Specifies the name of the new schedule.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SendToOwners

Specifies whether notifications also go to the owners of the targets. It applies only when EnableNotifications is True.

```yaml
Type: System.Boolean
DefaultValue: 'False'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -StartTime

Specifies the date and time when the trigger starts. Pass a DateTime value or a string that PowerShell converts to one, such as "2026-12-01 16:56".

```yaml
Type: System.DateTime
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Targets

Specifies the targets as distinguished names of groups or containers. You can also pass one string with names separated by semicolons. UserLifeCycle jobs don't use targets.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -TriggerType

Specifies the trigger type. This command supports Daily, Weekly, and Monthly.

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.TaskTriggerType
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Daily'
- 'Weekly'
- 'Monthly'
HelpMessage: ''
```

### -UserName

Specifies the user name of the account for the schedule. Use it with Password when you don't specify Credentials.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain Text Creds
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -WeekDays

Specifies the days of the week for a weekly trigger: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, or AllDays. To pass several days, use comma-separated quoted values, such as "Monday","Friday".

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.DaysOfTheWeek
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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

### -YearMonths

Specifies the months for a monthly trigger: January, February, March, April, May, June, July, August, September, October, November, December, or AllMonths. To pass several months, use comma-separated quoted values, as in -YearMonths "March","August" (see Example 2).

```yaml
Type: Imanami.GroupID.DataTransferObjects.Enums.MonthsOfTheYear
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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

### System.Management.Automation.PSObject

You can pipe objects that have properties named after this cmdlet's parameters. Every parameter except Credentials accepts pipeline input by property name only.

## OUTPUTS

### System.String

The command returns the text "Schedule has been created." after it creates the schedule. It also returns error messages as text.

### System.Management.Automation.WarningRecord

For a Glm job without an SMTP server, the command also writes a warning.

## NOTES

You must connect to an identity store before you run this cmdlet.

The connected user must have the permission to manage scheduling.

## RELATED LINKS

- [Get-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/getschedule.md)
- [Set-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/setschedule.md)
- [Invoke-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/invokeschedule.md)
- [Remove-Schedule](/docs/directorymanager/11.2/managementshell/scheduling/removeschedule.md)
- [Get-AvailableMessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getavailablemessagingservers.md)
