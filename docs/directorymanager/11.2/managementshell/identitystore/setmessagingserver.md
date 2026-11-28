---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setmessagingserver
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-MessagingServer
description: "Configures the messaging system, such as Microsoft 365, Google Workspace, or Exchange, for an identity store."
keywords:
  - Set-MessagingServer
  - messaging server
  - Exchange provider
  - Microsoft 365
  - PowerShell cmdlet
sidebar_position: 180
---

# Set-MessagingServer

## SYNOPSIS

Configures the messaging server of an identity store.

## SYNTAX

### secure

```
Set-MessagingServer -IdentityStoreName <string> -Provider <string> -Credential <pscredential>
 -SmtpServer <string> [-Priority <int>] [-Disabled]
```

### plain text

```
Set-MessagingServer -IdentityStoreName <string> -Provider <string> -UserName <string>
 -SmtpServer <string> [-Password <string>] [-Priority <int>] [-Disabled]
```

## ALIASES

None.

## DESCRIPTION

Set-MessagingServer configures the messaging system of an identity store, and if the store uses a different messaging provider, it overwrites the existing messaging system settings with the new ones.

The command first checks that SmtpServer is one of the servers that the provider reports, and it tests the connection with the account that you supply. It then does one of the following:

- If the store has no messaging server, or uses a different provider, it saves the server with priority 1.
- If the store already has this server for this provider, it doesn't change the configuration.
- If the store has a different server for the same provider, it fails. Adding such a server isn't supported.

Supply the account in one of two ways: a PSCredential object in Credential, or a user name in UserName with its password in Password. The gsuite provider doesn't use the password.

The value of Provider determines which other parameters the command accepts, and they're required:

- o365: Domain and AppId.
- exchange2010, exchange2013, exchange2016, or exchange2019: Domain.
- gsuite: AdminUsername and P12CertificatePath.

To list server names, use Get-AvailableMessagingServers.

## EXAMPLES

### Example 1: Configure Exchange

This example configures an Exchange 2019 server in the example.com domain for the AdStore9 identity store, using the account that you enter at the prompt. The last line shows the messaging servers of the store.

```powershell
$credential = Get-Credential
Set-MessagingServer -IdentityStoreName "AdStore9" -Provider exchange2019 -Domain "example.com" -SmtpServer "mail01.example.com" -Credential $credential
Get-IdentityStore -IdentityStoreName "AdStore9" | Select-Object MessagingServers
```

### Example 2: Configure Microsoft 365 in a disabled state

This example configures the ps.outlook.com server for Microsoft 365 for the AdStore9 identity store, with the domain, application ID, and account that you specify. The Disabled switch saves the server as disabled, and the last line shows the messaging servers. The last line applies when your session is connected to the AdStore9 identity store.

```powershell
$credential = Get-Credential
Set-MessagingServer -IdentityStoreName "AdStore9" -Provider o365 -Domain "example.onmicrosoft.com" -AppId "eeeeeeee-aaaa-dddd-bbbb-cccccccccccc" -SmtpServer "ps.outlook.com" -Credential $credential -Disabled
Get-MessagingServers -All | Select-Object ServerName, MessagingProviderType, Enabled
```

### Example 3: Configure Google Workspace

This example configures Google Workspace for the AdStore9 identity store. It passes the service account in UserName without a password, and specifies the administrator account and the P12 certificate file. Replace the server name with one that Get-AvailableMessagingServers returns.

```powershell
Set-MessagingServer -IdentityStoreName "AdStore9" -Provider gsuite -UserName "svcaccount@myproject-111222.iam.gserviceaccount.com" -AdminUsername "admin@example.com" -P12CertificatePath "C:\Keys\gsuite\key.p12" -SmtpServer "mail.example.com"
Get-IdentityStore -IdentityStoreName "AdStore9" | Select-Object MessagingServers
```

## PARAMETERS

### -AdminUsername

Specifies the Google Workspace administrator account. Available and required only when Provider is gsuite.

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

### -AppId

Specifies the application ID for Microsoft 365. Available and required only when Provider is o365.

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

### -Credential

Specifies the messaging system account as a PSCredential object. To create the value, use Get-Credential. For gsuite, the user name is the service account.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: secure
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Disabled

Saves the messaging server as disabled. Without this switch, the command saves a new messaging server as enabled.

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

### -Domain

Specifies the domain of the messaging system. Available and required only when Provider is o365, exchange2010, exchange2013, exchange2016, or exchange2019.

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

### -IdentityStoreName

Specifies the name of the identity store.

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

### -P12CertificatePath

Specifies the path of the P12 certificate file for Google Workspace. Available and required only when Provider is gsuite.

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

### -Password

Specifies the password for UserName as plain text. The gsuite provider does not use it. To avoid typing a password in plain text, use Credential.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: plain text
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Priority

Specifies a priority. The command saves a new messaging server with priority 1.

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

### -Provider

Specifies the messaging provider: o365, gsuite, exchange2010, exchange2013, exchange2016, or exchange2019.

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
AcceptedValues:
- o365
- gsuite
- exchange2010
- exchange2013
- exchange2016
- exchange2019
HelpMessage: ''
```

### -SmtpServer

Specifies the name of the messaging server. It must be one of the servers that the provider reports. The name is not case-sensitive.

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

### -UserName

Specifies the user name of the messaging system account. For gsuite, specify the service account. Use UserName or Credential.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: plain text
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

The message "Messaging server has been configured." when the command finishes, including when the server was already configured. If an error occurs while the command configures the server, it returns the error message as a string.

## NOTES

The command must connect to the messaging system with the account that you supply, or it fails.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-AvailableMessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getavailablemessagingservers.md)
- [Get-MessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getmessagingservers.md)
- [Clear-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/clearmessagingserver.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
