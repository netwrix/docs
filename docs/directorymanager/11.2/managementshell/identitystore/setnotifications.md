---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setnotifications
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Notifications
description: "Changes the notification recipients and notification options of a Directory Manager identity store."
keywords:
  - Set-Notifications
  - notification settings
  - membership lifecycle notifications
  - identity store
  - Management Shell
sidebar_position: 190
---

# Set-Notifications

## SYNOPSIS

Changes the notification settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-Notifications -IdentityStoreName <string> [-PrimaryRecepients <string[]>]
 [-CarbonCopy <string[]>] [-NotifyLoggedInUsers <bool>] [-NotifyOwners <bool>]
 [-NotifyModifiedObject <bool>] [-NotifyPublicGroupOwner <bool>] [-NotifyAddedMembers <bool>]
 [-PasswordPortalUrl <string>] [-NotifyUserGroupJoinML <bool>] [-NotifyUserGroupLeaveML <bool>]
 [-XDaysBeforeLeaveNotificationML <int>] [-NotifyUserGroupJoinMB <bool>]
 [-NotifyUserGroupLeaveMB <bool>] [-XDaysBeforeLeaveNotificationMB <int>]
```

## ALIASES

None.

## DESCRIPTION

Set-Notifications overwrites the notification settings that you specify for an identity store. These include recipients, notification options, the password portal URL, and the membership lifecycle and "managed by" notifications. A recipient list that you specify replaces the stored list. Settings whose parameters you omit keep their values.

## EXAMPLES

### Example 1: Set recipients and owner notifications

This example replaces the primary and CC recipients and turns on notifications to owners and to public group owners. It then reads back the settings.

```powershell
Set-Notifications -IdentityStoreName AdStore9 -PrimaryRecepients 'euser1@example.com', 'euser2@example.com' -CarbonCopy 'exmb1@example.com' -NotifyOwners $true -NotifyPublicGroupOwner $true
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 |
    Select-Object -Property PrimaryEmail, CarbonCopy, NotifyOwnersAndManagers, NotifyPublicGroupOwners
```

### Example 2: Configure membership lifecycle notifications

This example turns on the notification sent when a user joins a group, and the notification sent 7 days before a user leaves a group. It then reads back the settings.

```powershell
Set-Notifications -IdentityStoreName AdStore9 -NotifyUserGroupJoinML $true -XDaysBeforeLeaveNotificationML 7
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 |
    Select-Object -Property NotifyOnGroupJoinML, NotifyXDaysBeforeEventML, XDaysBeforeEventML
```

### Example 3: Turn off "managed by" and added-member notifications

This example turns off the "managed by" notifications for users who join or leave a group, and turns off the notification to added members. It then reads back the settings.

```powershell
Set-Notifications -IdentityStoreName AdStore9 -NotifyUserGroupJoinMB $false -NotifyUserGroupLeaveMB $false -NotifyAddedMembers $false
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 |
    Select-Object -Property NotifyOnGroupJoinMB, NotifyOnGroupLeaveMB, NotifyAddedMembers
```

## PARAMETERS

### -CarbonCopy

One or more email addresses for the carbon copy (CC) recipients. The list replaces the stored list. You can't specify an empty array.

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

Whether to notify objects when they're added to the membership of a group. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyLoggedInUsers

Whether to notify logged-in users about changes they make to directory objects. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyModifiedObject

Whether to notify the object being modified. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyOwners

Whether to notify primary and additional owners of groups, and managers of users and contacts, about changes to those objects. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyPublicGroupOwner

Whether to notify the primary and additional owners of a public group when its membership changes. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupJoinMB

Whether to send the "managed by" notification when a user joins a group. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupJoinML

Whether to send the membership lifecycle notification when a user joins a group. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupLeaveMB

Whether to send the "managed by" notification when a user leaves a group. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -NotifyUserGroupLeaveML

Whether to send the membership lifecycle notification when a user leaves a group. Specify $true to turn on the option or $false to turn it off.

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
AcceptedValues: []
HelpMessage: ''
```

### -PasswordPortalUrl

The password portal URL. It must match the return URL of a Password Center client that's linked to the identity store. Specify an empty string to clear the URL.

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

### -PrimaryRecepients

One or more email addresses for the primary notification recipients. The list replaces the stored list. You can't specify an empty array. Enter the parameter name as spelled here.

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

### -XDaysBeforeLeaveNotificationMB

Turns on the "managed by" notification sent before a user leaves a group, and sets how many days before. Specify a number greater than 0.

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

### -XDaysBeforeLeaveNotificationML

Turns on the membership lifecycle notification sent before a user leaves a group, and sets how many days before. Specify a number greater than 0.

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

When the cmdlet saves the settings, it returns the text "Notifications configured". If it fails, for example because the messaging server or SMTP check fails or a value is rejected, it returns the error message as text. An identity store that isn't found causes a terminating error.

## NOTES

The identity store must have a messaging server and an SMTP server configured. Use Set-MessagingServer and Set-SmtpServer to configure them. The cmdlet checks for both.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Clear-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/clearnotifications.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
- [Send-TestNotification](/docs/directorymanager/11.2/managementshell/identitystore/sendtestnotification.md)
- [Get-IdentityStoreNotificationConfigurations](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystorenotificationconfigurations.md)
