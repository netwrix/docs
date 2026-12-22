---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/clearmessagingserver
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Clear-MessagingServer
description: "Removes the messaging server, SMTP, and notification settings from a Directory Manager identity store."
keywords:
  - Clear-MessagingServer
  - messaging server
  - SMTP settings
  - identity store
  - PowerShell cmdlet
sidebar_position: 10
---

# Clear-MessagingServer

## SYNOPSIS

Removes the messaging server configuration from an identity store.

## SYNTAX

### __AllParameterSets

```
Clear-MessagingServer -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Clear-MessagingServer deletes the messaging system configuration of an identity store. It also deletes these settings of the identity store:

- SMTP settings.
- Notification recipient settings.
- The password portal URL used for password expiry notifications.
- Membership lifecycle notification settings.
- Managed-by notification settings.

## EXAMPLES

### Example 1: Clear the messaging server of a store

This example removes the messaging server and the related settings from the AdStore8 identity store, and then shows the messaging servers and notification settings of the store.

```powershell
Clear-MessagingServer -IdentityStoreName "AdStore8"
Get-IdentityStore -IdentityStoreName "AdStore8" | Select-Object MessagingServers, NotificationConfigurations
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store to clear.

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

The message "Messaging server has been removed." when the save succeeds. If an error occurs while the command saves the store, it returns the error message as a string.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
- [Clear-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/clearsmtpserver.md)
- [Clear-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/clearnotifications.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
