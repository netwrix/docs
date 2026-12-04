---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setoutofboundssettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-OutOfBoundsSettings
description: "Changes the group membership limit and out-of-bounds alert settings of an identity store."
keywords:
  - Set-OutOfBoundsSettings
  - out-of-bounds
  - group membership limit
  - identity store
  - Management Shell
---

# Set-OutOfBoundsSettings

## SYNOPSIS

Changes the out-of-bounds settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-OutOfBoundsSettings -IdentityStoreName <string> [-MaximumMembersPerGroup <int>]
 [-WhenThresholdReach <OutOfBoundsThresholdReachedAction>] [-EnableOrphanGroupsDeletion]
 [-DisableOrphanGroupsDeletion] [-EnableAlerts] [-DisableAlerts] [-MembershipCountThreshold <int>]
 [-MembershipPercentageThreshold <int>]
```

## ALIASES

None.

## DESCRIPTION

Set-OutOfBoundsSettings overwrites the out-of-bounds settings that you specify for an identity store. You can set the maximum number of group members and what happens at that limit, control the deletion of orphan nested groups, and configure out-of-bounds alerts. Settings whose parameters you omit keep their values.

The membership thresholds work only when alerts are enabled, and alerts work only when an SMTP server is configured. The cmdlet warns you about these conditions.

## EXAMPLES

### Example 1: Set the membership limit and nest into child groups

This example sets a limit of 500 members, nests the membership into child groups at the limit, and turns on the deletion of orphan nested groups. It then reads back the settings.

```powershell
Set-OutOfBoundsSettings -IdentityStoreName AdStore9 -MaximumMembersPerGroup 500 -WhenThresholdReach NestIntoChildGroups -EnableOrphanGroupsDeletion
Get-OutOfBoundsSettings -IdentityStoreName AdStore9 | Select-Object -Property MaximumMembersPerGroup, WhenThresholdReach, DeleteOrphanNestedGroups
```

### Example 2: Enable alerts and set the thresholds

This example enables alerts and sets a membership change threshold of 20 percent and a membership count threshold of 25. It then reads back the settings.

```powershell
Set-OutOfBoundsSettings -IdentityStoreName AdStore9 -EnableAlerts -MembershipPercentageThreshold 20 -MembershipCountThreshold 25
Get-OutOfBoundsSettings -IdentityStoreName AdStore9 | Select-Object -Property AlertsEnabled, MembershipPercentageThreshold, MembershipCountThreshold
```

## PARAMETERS

### -DisableAlerts

Disables out-of-bounds alerts. Don't use it with EnableAlerts.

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

### -DisableOrphanGroupsDeletion

Turns off the deletion of orphan nested groups. Don't use it with EnableOrphanGroupsDeletion.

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

### -EnableAlerts

Enables out-of-bounds alerts. Don't use it with DisableAlerts.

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

### -EnableOrphanGroupsDeletion

Turns on the deletion of orphan nested groups. Don't use it with DisableOrphanGroupsDeletion.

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

### -IdentityStoreName

Name of the identity store. The name isn't case-sensitive.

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

### -MaximumMembersPerGroup

The maximum number of members for a group. Specify a number greater than 1.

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

### -MembershipCountThreshold

The membership count for out-of-bounds exceptions. Directory Manager doesn't raise an exception for a group whose current or new membership is equal to or less than this number. Specify a number greater than 1.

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

### -MembershipPercentageThreshold

The percentage of membership change for out-of-bounds exceptions, from 1 through 100.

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

### -WhenThresholdReach

What happens when a group reaches the maximum number of members. PreventUpdation doesn't update the membership. NestIntoChildGroups splits the membership into nested child groups.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.OutOfBoundsThresholdReachedAction]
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
- PreventUpdation
- NestIntoChildGroups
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

After it saves the settings, the cmdlet returns the text "Out-of-Bounds settings changed." It can also write warnings to the warning stream: one when alerts are disabled, and one when SMTP isn't configured for alert settings. A failure causes a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-OutOfBoundsSettings](/docs/directorymanager/11.2/managementshell/identitystore/getoutofboundssettings.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
