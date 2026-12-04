---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/sendtestnotification
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Send-TestNotification
description: "Sends a test email with the SMTP settings you specify, without saving them to the identity store."
keywords:
  - Send-TestNotification
  - test notification
  - SMTP settings
  - Directory Manager PowerShell
sidebar_position: 150
---

# Send-TestNotification

## SYNOPSIS

Sends a test email with the SMTP settings that you specify.

## SYNTAX

### __AllParameterSets

```
Send-TestNotification -IdentityStorename <string> -SmtpServer <string> -FromEmail <string>
 -ToEmail <string> -Port <int> [-Credential <pscredential>] [-UseSmptUserAuthentication]
 [-SslEnabled]
```

## ALIASES

None.

## DESCRIPTION

Send-TestNotification sends a test email through the SMTP server and port that you specify, for an identity store. The email uses the sender and recipient addresses that you specify, and its subject is "This is a test email".

The command doesn't save the SMTP settings. Use it to check settings before you save them with Set-SmtpServer.

## EXAMPLES

### Example 1: Send a test email without authentication

This example sends a test email from noreply@example.com to euser1@example.com through mail01.example.com on port 25 for the AdStore9 identity store.

```powershell
Send-TestNotification -IdentityStorename AdStore9 -SmtpServer mail01.example.com -FromEmail noreply@example.com -ToEmail euser1@example.com -Port 25
```

### Example 2: Send a test email with SSL and user authentication

This example prompts for the SMTP credential, and then sends a test email from admin@example.com to euser1@example.com through smtp.example.com on port 587 with SSL and user authentication for the AdStore9 identity store.

```powershell
$credential = Get-Credential
Send-TestNotification -IdentityStorename AdStore9 -SmtpServer smtp.example.com -FromEmail admin@example.com -ToEmail euser1@example.com -Port 587 -UseSmptUserAuthentication -SslEnabled -Credential $credential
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

Specifies the sender address of the test email.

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

Uses SSL for the connection to the SMTP server.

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

Specifies the recipient address of the test email.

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

Uses SMTP user authentication. You must also specify Credential.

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

Returns the text "Test notification has been sent" when the test succeeds. The text doesn't confirm that the email reached the recipient.

## NOTES

To confirm delivery, check the mailbox of the recipient.

## RELATED LINKS

- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Clear-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/clearsmtpserver.md)
- [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md)
- [Send-Notification](/docs/directorymanager/11.2/managementshell/general/sendnotification.md)
