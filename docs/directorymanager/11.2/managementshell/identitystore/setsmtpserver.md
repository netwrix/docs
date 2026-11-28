---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setsmtpserver
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-SmtpServer
description: "Sets the SMTP server settings of an identity store after a test email is sent successfully."
keywords:
  - Set-SmtpServer
  - SMTP server
  - email notifications
  - identity store
  - Directory Manager PowerShell
sidebar_position: 200
---

# Set-SmtpServer

## SYNOPSIS

Sets the SMTP server settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-SmtpServer -IdentityStorename <string> -SmtpServer <string> -FromEmail <string>
 -ToEmail <string> -Port <int> [-Credential <pscredential>] [-UseSmptUserAuthentication]
 [-SslEnabled]
```

## ALIASES

None.

## DESCRIPTION

Set-SmtpServer overwrites the existing SMTP settings of an identity store. The new settings include the server, port, sender address, SSL option, and authentication settings. The command doesn't keep earlier values for options that you omit. If you omit UseSmptUserAuthentication, the command turns user authentication off and removes the saved SMTP user name and password. If you omit SslEnabled, the command turns SSL off.

Before it saves, the command uses the new settings to send a test email from the FromEmail address to the ToEmail address. It saves the settings only if the test email is sent successfully.

## EXAMPLES

### Example 1: Configure an SMTP server without authentication

This example configures mail01.example.com on port 25 for the AdStore9 identity store, sends the test email to euser1@example.com, and then reads back the settings.

```powershell
Set-SmtpServer -IdentityStorename AdStore9 -SmtpServer mail01.example.com -FromEmail noreply@example.com -ToEmail euser1@example.com -Port 25
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 | Select-Object -Property SmtpServer,Port,FromEmail,SslEnabled,UseSmtpUserAuthentication,UserName
```

### Example 2: Configure SSL and user authentication

This example configures a server on port 587 with SSL and user authentication, and then reads back the settings.

```powershell
$credential = Get-Credential
Set-SmtpServer -IdentityStorename AdStore9 -SmtpServer smtp.example.com -FromEmail admin@example.com -ToEmail euser1@example.com -Port 587 -UseSmptUserAuthentication -SslEnabled -Credential $credential
Get-IdentityStoreNotificationConfigurations -IdentityStoreName AdStore9 | Select-Object -Property SmtpServer,Port,FromEmail,SslEnabled,UseSmtpUserAuthentication,UserName
```

## PARAMETERS

### -Credential

Specifies the user name and password for SMTP authentication. Required when you use UseSmptUserAuthentication, and used only with it. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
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

### -FromEmail

Specifies the sender address for email from the identity store. The test email is sent from this address.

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

### -IdentityStorename

Specifies the name of the identity store to configure. The name isn't case-sensitive.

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

### -Port

Specifies the port number of the SMTP server, such as 25 or 587.

```yaml
Type: System.Int32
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

### -SmtpServer

Specifies the host name or address of the SMTP server.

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

### -SslEnabled

Uses SSL for the connection to the SMTP server. If you omit it, the saved settings have SSL turned off.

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

### -ToEmail

Specifies the recipient of the test email. This command doesn't save the address in the SMTP settings.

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

### -UseSmptUserAuthentication

Turns on SMTP user authentication. You must also specify Credential.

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

When it saves the settings, the command returns the text "SMTP Configured."

## NOTES

The command must send the test email without an error, or it doesn't save the settings.

## RELATED LINKS

- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Send-TestNotification](/docs/directorymanager/11.2/managementshell/identitystore/sendtestnotification.md)
- [Clear-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/clearsmtpserver.md)
- [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md)
- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
