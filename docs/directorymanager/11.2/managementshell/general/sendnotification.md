---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/sendnotification
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Send-Notification
description: "Sends an email notification about a directory object, using a template file as the message body."
keywords:
  - Send-Notification
  - email notification
  - notification template
  - SMTP server
  - Directory Manager PowerShell
sidebar_position: 110
---

# Send-Notification

## SYNOPSIS

Sends an email notification to a group, user, or other directory object, using a template file as the message body.

## SYNTAX

### __AllParameterSets

```
Send-Notification -Identity <string> -Subject <string> -TemplateFile <string>
 [-InlineImageFile <string>] [-QueueEmail] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Send-Notification sends an email to the email address of the directory object that you specify, such as a group or a user. The command doesn't change any data in the identity store.

The content of the template file is the message body. If the file extension starts with .htm, such as .htm or .html, the command sends the body as HTML. Otherwise, it sends the body as plain text.

The sender address is the email address of the account that the identity store uses to connect to the directory. The command passes the SMTP settings of the identity store to the notification service. If the SMTP server or the SMTP port isn't set, the command shows a message and doesn't send the email. To configure these settings, use Set-SmtpServer. The recipient needs an email address. If the command can't find the sender account, or can't get an email address for the recipient, it doesn't send the email.

The command writes status messages to the console.

## EXAMPLES

### Example 1: Send a notification to a user

This example sends a notification to a user, using an HTML template.

```powershell
Send-Notification -Identity "CN=John Smith,CN=Users,DC=example,DC=com" -Subject "Expiry Notification" -TemplateFile "C:\Templates\ExpiringTemplate.html"
```

### Example 2: Include an inline image

This example sends a welcome message to the New Arrivals group and passes an image file to embed in the message.

```powershell
Send-Notification -Identity "CN=New Arrivals,CN=Users,DC=example,DC=com" -Subject "Welcome" -TemplateFile "C:\Templates\Welcome.html" -InlineImageFile "C:\Templates\WelcomeNote.jpg"
```

### Example 3: Send as another account

This example sends a notification under another account in the identity store with ID 2.

```powershell
$credential = Get-Credential
Send-Notification -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Subject "Group Update" -TemplateFile "C:\Templates\GroupUpdate.html" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -Credential

Specifies the user account to run the command as. Use it together with IdentityStoreId. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PSCredential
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

### -Identity

Specifies the directory object to send the notification to, for example by distinguished name, GUID, SID, or SAM account name. The object needs an email address.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DistinguishedName
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IdentityStoreId

Specifies the ID of the identity store to sign in to with the account in Credential. Use it together with Credential.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- storeid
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

### -InlineImageFile

Specifies the full path of an image file that the command passes to the notification service to embed in the message.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -QueueEmail

Requests that the email be queued.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SecurityToken

Specifies a security token, as a CustomClaimsPrincipal object, under which the command runs.

```yaml
Type: Imanami.STS.Core.Models.CustomClaimsPrincipal
DefaultValue: ''
SupportsWildcards: false
Aliases:
- token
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

### -Subject

Specifies the subject of the email.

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

### -TemplateFile

Specifies the full path of the file whose content is the body of the email. A file extension that starts with .htm produces an HTML message.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe the value of Identity to this cmdlet. Identity, Subject, TemplateFile, and InlineImageFile also accept pipeline input by property name.

### System.Management.Automation.SwitchParameter

QueueEmail accepts pipeline input by property name.

## OUTPUTS

### None

The cmdlet returns no objects to the pipeline, regardless of whether it sends a request. Empty output doesn't show that the email was sent. When the command makes a send request, it writes the status to the console.

### System.String

If an exception occurs while the command processes the request, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet. The command requires a valid Directory Manager license.

## RELATED LINKS

- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
