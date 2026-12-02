---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/clearnotifications
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Clear-Notifications
description: "Removes notification settings from a Directory Manager identity store, one setting at a time or in sets."
keywords:
  - Clear-Notifications
  - notification settings
  - notification recipients
  - identity store
  - Management Shell
sidebar_position: 20
---

# Clear-Notifications

## SYNOPSIS

Removes notification settings from an identity store.

## SYNTAX

### Clear by switch

```
Clear-Notifications -IdentityStoreName <string> [-PrimaryRecepients] [-CarbonCopy]
 [-NotifyLoggedInUsers] [-NotifyOwners] [-NotifyModifiedObject] [-NotifyPublicGroupOwner]
 [-NotifyAddedMembers] [-PasswordPortalUrl] [-NotifyUserGroupJoinML] [-NotifyUserGroupLeaveML]
 [-XDaysBeforeLeaveNotificationML] [-NotifyUserGroupJoinMB] [-NotifyUserGroupLeaveMB]
 [-XDaysBeforeLeaveNotificationMB]
```

### Clear by set

```
Clear-Notifications -IdentityStoreName <string> [-ClearSet <string>]
```

## ALIASES

None.

## DESCRIPTION

Clear-Notifications deletes or resets notification settings of an identity store. You can select individual settings with switches, or a whole set of settings with ClearSet. You can't combine ClearSet with the switches.

With switches, the cmdlet clears only the settings you select. It empties recipient lists and the password portal URL, and turns off notification options. The two "X days before" switches also set the number of days to 0.

With ClearSet, the cmdlet removes the stored settings in the selected set.

## EXAMPLES

### Example 1: Turn off two notification options

This example turns off the notification to logged-in users and the membership lifecycle notification sent before a user leaves a group, which also sets its number of days to 0. It then reads back the settings.

```powershell
Clear-Notifications -IdentityStoreName AdStore9 -NotifyLoggedInUsers -XDaysBeforeLeaveNotificationML
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 |
    Select-Object -Property NotifyLoggedInUsers, NotifyXDaysBeforeEventML
```

### Example 2: Clear the recipient settings as a set

This example removes the recipient settings of the AdStore9 identity store and reads back the recipients and the owner notification option. Enter the set name as Recepients.

```powershell
Clear-Notifications -IdentityStoreName AdStore9 -ClearSet Recepients
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 |
    Select-Object -Property PrimaryEmail, CarbonCopy, NotifyOwnersAndManagers
```

## PARAMETERS

### -CarbonCopy

Clears the carbon copy (CC) recipients.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ClearSet

The set of settings to remove. The values are:

- All: all of the following sets.
- Recepients: the primary and CC recipients, and the options that notify logged-in users; owners and managers; modified objects; public group owners; and added members. Enter the value as spelled here.
- PasswordExpiry: the password portal URL.
- ML: the membership lifecycle notification settings.
- MB: the "managed by" notification settings.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by set
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- All
- Recepients
- PasswordExpiry
- ML
- MB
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

### -NotifyAddedMembers

Turns off the notification to objects added to the membership of a group.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyLoggedInUsers

Turns off the notification to logged-in users about changes they make.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyModifiedObject

Turns off the notification to the object being modified.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyOwners

Turns off the notification to owners and managers about changes to their objects.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyPublicGroupOwner

Turns off the notification to public group owners.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupJoinMB

Turns off the "managed by" notification sent when a user joins a group.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupJoinML

Turns off the membership lifecycle notification sent when a user joins a group.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupLeaveMB

Turns off the "managed by" notification sent when a user leaves a group.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupLeaveML

Turns off the membership lifecycle notification sent when a user leaves a group.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PasswordPortalUrl

Clears the password portal URL.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PrimaryRecepients

Clears the primary recipients. Enter the parameter name as spelled here.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -XDaysBeforeLeaveNotificationMB

Turns off the "managed by" notification sent a number of days before a user leaves a group, and sets the number of days to 0. This switch takes no value.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -XDaysBeforeLeaveNotificationML

Turns off the membership lifecycle notification sent a number of days before a user leaves a group, and sets the number of days to 0. This switch takes no value.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Clear by switch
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

### System.String

When the cmdlet saves the settings, it returns the text "Notifications configured". If it fails, for example because the messaging server or SMTP check fails, it returns the error message as text. An identity store that isn't found causes a terminating error.

## NOTES

The identity store must have a messaging server and an SMTP server configured. Use Set-MessagingServer and Set-SmtpServer to configure them. The cmdlet checks for both.

Specify at least one switch or ClearSet. IdentityStoreName alone doesn't identify a parameter set.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
- [Clear-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/clearsmtpserver.md)
- [Get-IdentityStoreNotificationConfigurations](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystorenotificationconfigurations.md)
