---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/clearsmtpserver
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Clear-SmtpServer
description: "Removes the SMTP server settings and related notification settings of an identity store."
keywords:
  - Clear-SmtpServer
  - SMTP server
  - email notifications
  - identity store
  - Directory Manager PowerShell
sidebar_position: 30
---

# Clear-SmtpServer

## SYNOPSIS

Removes the SMTP server settings and related notification settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Clear-SmtpServer -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Clear-SmtpServer deletes the SMTP server settings of an identity store: the server, port, sender address, SSL option, authentication option, user name, and password.

The command also deletes these notification settings of the identity store:

- Notification recipients, including the To and CC addresses, and the options that control who gets notifications
- The password portal URL used for password expiry group notifications
- Membership lifecycle notification settings
- Managed-by notification settings

## EXAMPLES

### Example 1: Clear the SMTP settings of an identity store

This example clears the SMTP and related notification settings of the AdStore9 identity store, and then reads back the SMTP server, port, sender, SSL, authentication, user name, recipient, and password portal URL settings. The read-back requires a connection to an identity store that has a messaging system configured.

```powershell
Clear-SmtpServer -IdentityStoreName AdStore9
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 | Select-Object -Property SmtpServer, Port, FromEmail, SslEnabled, UseSmtpUserAuthentication, UserName, PrimaryEmail, CarbonCopy, PasswordPortalURL
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive.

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

Returns the text "SMTP settings cleared."

## NOTES

To configure an SMTP server again, use Set-SmtpServer.

## RELATED LINKS

- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Send-TestNotification](/docs/directorymanager/11.2/managementshell/identitystore/sendtestnotification.md)
- [Clear-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/clearnotifications.md)
- [Get-IdentityStoreNotificationConfigurations](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystorenotificationconfigurations.md)
