---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setgrouplifecycleoptions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-GroupLifecycleOptions
description: "Changes the group lifecycle settings of an identity store, such as expiry, containers, deletion, and notifications."
keywords:
  - Set-GroupLifecycleOptions
  - group lifecycle
  - group expiry policy
  - expiry notifications
  - Directory Manager PowerShell
---

# Set-GroupLifecycleOptions

## SYNOPSIS

Changes the group lifecycle settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-GroupLifecycleOptions -IdentityStoreName <string> [-ExpiryQuantity <int>]
 [-ExpiryUnit <ExpirationPolicyUnit>] [-ContainersPolicy <GLContainersPolicy>]
 [-Containers <string[]>] [-ContainersOperation <string>] [-EnableSecurityGroupsExpiry]
 [-DisableSecurityGroupsExpiry] [-EnableExpiredGroupDeletion] [-ExpiredGroupsDeletionInterval <int>]
 [-DisableExpiredGroupDeletion] [-EnableGUSLifecycle]
 [-GroupExtensionPolicy <GUSGroupExtensionPolicy>] [-GroupLifeDays <int>] [-DisableGUSLifecycle]
 [-EnableGroupAttestation] [-DisableGroupAttestation] [-DefaultApprover <string>]
 [-NotifyOwnersXDaysBefore <int[]>] [-EnableNotificationOfTodaysExpiry]
 [-DisableNotificationOfTodaysExpiry]
```

## ALIASES

None.

## DESCRIPTION

Set-GroupLifecycleOptions overwrites group lifecycle settings of the identity store that you name, and some of its options remove containers from the lifecycle settings. You can set the default expiry policy, the target containers, security group expiry, deletion of expired groups, the group usage lifecycle, group attestation, the default group approver, and expiry notifications.

The command changes the settings for the parameters that you specify and then saves the identity store. You can't specify both the Enable and the Disable switch of the same setting.

## EXAMPLES

### Example 1: Set the default expiry policy

This example sets the default expiry policy of the AdStore9 identity store to six months and then reads back the lifecycle settings.

```powershell
Set-GroupLifecycleOptions -IdentityStoreName "AdStore9" -ExpiryQuantity 6 -ExpiryUnit Months
Get-IdentityStore -IdentityStoreName "AdStore9" | Select-Object -ExpandProperty GroupLifecycleConfigurations
```

### Example 2: Add a target container

This example applies the lifecycle policy to the selected containers, adds a container to the list, and then reads back the settings.

```powershell
Set-GroupLifecycleOptions -IdentityStoreName "AdStore9" -ContainersPolicy Include -ContainersOperation add -Containers "OU=Recruiting,DC=example,DC=com"
Get-IdentityStore -IdentityStoreName "AdStore9" | Select-Object -ExpandProperty GroupLifecycleConfigurations
```

### Example 3: Set security group expiry and notifications

This example turns on expiry for security groups, adds owner notifications 7 and 30 days before expiry, turns on the notification for groups that expire today, and then reads back the settings.

```powershell
Set-GroupLifecycleOptions -IdentityStoreName "AdStore9" -EnableSecurityGroupsExpiry -NotifyOwnersXDaysBefore 7,30 -EnableNotificationOfTodaysExpiry
Get-IdentityStore -IdentityStoreName "AdStore9" | Select-Object -ExpandProperty GroupLifecycleConfigurations
```

## PARAMETERS

### -Containers

Specifies the distinguished names of containers to add to or remove from the list of selected containers. When you use Containers, you must also use ContainersOperation. Use it with the add and remove operations.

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

### -ContainersOperation

Specifies what to do with the list of selected containers. With add, the command adds the containers in Containers with a one-level scope and skips values that are not containers in the identity store. With remove, it removes the containers in Containers. With remove all, it clears the list. add and remove require Containers. Enclose remove all in quotation marks.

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
- add
- remove
- remove all
HelpMessage: ''
```

### -ContainersPolicy

Specifies how the lifecycle policy treats the selected containers. With Include, the policy applies to the selected containers. With Exclude, it does not apply to them.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.GLContainersPolicy]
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
- Exclude
- Include
HelpMessage: ''
```

### -DefaultApprover

Specifies the default group approver. Specify the distinguished name of a user or group. An empty string clears the value.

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

### -DisableExpiredGroupDeletion

Turns off deletion of expired groups.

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

### -DisableGroupAttestation

Turns off group attestation.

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

### -DisableGUSLifecycle

Turns off the group usage lifecycle.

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

### -DisableNotificationOfTodaysExpiry

Turns off the notification for groups that expire today.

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

### -DisableSecurityGroupsExpiry

Turns off expiry for security groups.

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

### -EnableExpiredGroupDeletion

Turns on deletion of expired groups. A deletion interval from 1 to 998 days is required. See ExpiredGroupsDeletionInterval.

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

### -EnableGroupAttestation

Turns on group attestation, in which the attributes and membership of an expiring group are reviewed and validated before the group is renewed.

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

### -EnableGUSLifecycle

Turns on the group usage lifecycle, which sets the expiry of mail-enabled distribution groups based on their usage. An extension policy and a number of days are required. See GroupExtensionPolicy and GroupLifeDays.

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

### -EnableNotificationOfTodaysExpiry

Turns on the notification for groups that expire today.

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

### -EnableSecurityGroupsExpiry

Turns on expiry for security groups.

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

### -ExpiredGroupsDeletionInterval

Specifies the number of days after a group expires before the group is deleted. The command ignores it when you use DisableExpiredGroupDeletion. To turn on deletion, the interval must be from 1 to 998 days.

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

### -ExpiryQuantity

Specifies the number of units in the default expiry policy. With ExpiryUnit, specify a number from 1 to 998. Without ExpiryUnit, the value is a number of days. The command converts it to whole years, months, or weeks where the days divide evenly, and that number must also be from 1 to 998.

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

### -ExpiryUnit

Specifies the unit for ExpiryQuantity: Days, Weeks, Months (30 days each), or Years (365 days each). Use these units with ExpiryQuantity. To set the policy to never expire, specify Never without ExpiryQuantity, or specify Indefinite with ExpiryQuantity.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.ExpirationPolicyUnit]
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
- Never
- Days
- Weeks
- Months
- Years
- Indefinite
HelpMessage: ''
```

### -GroupExtensionPolicy

Specifies how the group usage lifecycle changes the life of a group. Specify Extend or Reduce. The command ignores it when you use DisableGUSLifecycle.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.GUSGroupExtensionPolicy]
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
- Extend
- Reduce
HelpMessage: ''
```

### -GroupLifeDays

Specifies the number of days that the group usage lifecycle uses to extend or reduce group life, depending on GroupExtensionPolicy. The lifecycle settings show the value as ExtendGroupLifeDays or ReduceGroupLifeDays. The command ignores it when you use DisableGUSLifecycle.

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

### -IdentityStoreName

Specifies the name of the identity store to change.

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

### -NotifyOwnersXDaysBefore

Specifies one or more numbers of days before expiry on which to notify group owners. The command adds notification days and does not remove days that are already set.

```yaml
Type: System.Int32[]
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

### None

The command returns no output when it succeeds. If it can't validate or save the settings, it stops with an error. If you add a value that isn't a container in the identity store, it writes a warning and skips that value.

## NOTES

The identity store name is not case-sensitive. If no identity store has that name, the command stops with an error.

## RELATED LINKS

- [Get-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/getgrouplifecycleoptions.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Renew-Group](/docs/directorymanager/11.2/managementshell/group/renewgroup.md)
- [Expire-Group](/docs/directorymanager/11.2/managementshell/group/expiregroup.md)
