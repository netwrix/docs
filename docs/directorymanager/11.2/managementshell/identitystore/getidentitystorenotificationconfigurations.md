---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getidentitystorenotificationconfigurations
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-IdentityStoreNotificationConfigurations
description: "Gets the SMTP and notification settings of a Directory Manager identity store."
keywords:
  - Get-IdentityStoreNotificationConfigurations
  - notification settings
  - SMTP settings
  - identity store
  - PowerShell cmdlet
---

# Get-IdentityStoreNotificationConfigurations

## SYNOPSIS

Gets the notification settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-IdentityStoreNotificationConfigurations [-IdentityStoreName] <string>
```

## ALIASES

None.

## DESCRIPTION

Get-IdentityStoreNotificationConfigurations returns the SMTP settings, notification recipients, password portal URL, membership lifecycle notification settings, and managed-by notification settings of the identity store that you specify. The result also lists messaging server names. The command doesn't change any settings.

If no messaging system is configured, the command writes a warning and returns nothing. The command doesn't return the SMTP password. If the store has an SMTP password setting, the Password property shows eight asterisks.

## EXAMPLES

### Example 1: Get the notification settings of a store

This example gets the notification settings of the AdStore9 identity store.

```powershell
Get-IdentityStoreNotificationConfigurations -IdentityStoreName "AdStore9"
```

### Example 2: Show only the SMTP settings

This example gets the settings of the AdStore9 identity store and shows only the SMTP properties.

```powershell
Get-IdentityStoreNotificationConfigurations -IdentityStoreName "AdStore9" | Select-Object SmtpServer, Port, FromEmail, SslEnabled, UseSmtpUserAuthentication, UserName
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.IdentityStoreNotificationOptions

One object. All properties are directly on the object; the following groups only describe them.

- Messaging servers: the MessagingServers property, a list of server names.
- SMTP settings: the SmtpServer, FromEmail, Port, UseSmtpUserAuthentication, UserName, Password, and SslEnabled properties. Port is a nullable integer.
- Recipient settings: the PrimaryEmail, CarbonCopy, NotifyLoggedInUsers, NotifyOwnersAndManagers, NotifyModifiedObject, NotifyPublicGroupOwners, and NotifyAddedMembers properties. PrimaryEmail and CarbonCopy are string arrays, which are null when not set.
- Password portal: the PasswordPortalURL property.
- Membership lifecycle settings: the NotifyOnGroupJoinML, NotifyOnGroupLeaveML, NotifyXDaysBeforeEventML, and XDaysBeforeEventML properties. XDaysBeforeEventML is a nullable integer.
- Managed-by settings: the NotifyOnGroupJoinMB, NotifyOnGroupLeaveMB, NotifyXDaysBeforeEventMB, and XDaysBeforeEventMB properties. XDaysBeforeEventMB is a nullable integer.

The properties whose names start with Notify, as well as UseSmtpUserAuthentication and SslEnabled, are Boolean.

If no messaging system is configured, the command returns nothing.

## NOTES

You must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md)
- [Clear-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/clearnotifications.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
