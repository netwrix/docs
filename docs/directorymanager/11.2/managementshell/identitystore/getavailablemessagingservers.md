---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getavailablemessagingservers
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-AvailableMessagingServers
description: "Lists the messaging servers available to an identity store for the messaging provider that you specify."
keywords:
  - Get-AvailableMessagingServers
  - messaging servers
  - messaging provider
  - Exchange
  - PowerShell cmdlet
sidebar_position: 40
---

# Get-AvailableMessagingServers

## SYNOPSIS

Gets the messaging servers available for a messaging provider.

## SYNTAX

### Plain text creds

```
Get-AvailableMessagingServers -Provider <string> [-IdentityStoreName <string>] [-UserName <string>]
 [-Password <string>]
```

### secure creds

```
Get-AvailableMessagingServers -Provider <string> -Credential <pscredential>
 [-IdentityStoreName <string>]
```

## ALIASES

None.

## DESCRIPTION

Get-AvailableMessagingServers returns the names of the messaging servers that are available for the messaging provider that you specify. The command doesn't change any settings.

Specify the identity store by name, or omit IdentityStoreName to use the connected identity store. Supply the provider account in one of two ways: a PSCredential object in Credential, or a user name in UserName with its password in Password. The gsuite provider does not use Password.

The value of Provider determines which other parameters the command accepts, and they're required:

- o365: Domain and AppId.
- exchange2010, exchange2013, exchange2016, or exchange2019: Domain.
- gsuite: AdminUsername and P12CertificatePath.
- builtin: no additional parameters.

## EXAMPLES

### Example 1: Get Exchange servers

This example gets the available Exchange 2019 servers in the example.com domain for the AdStore9 identity store, using the account that you enter at the prompt.

```powershell
$credential = Get-Credential
Get-AvailableMessagingServers -IdentityStoreName "AdStore9" -Provider exchange2019 -Domain "example.com" -Credential $credential
```

### Example 2: Get servers for Microsoft 365

This example uses the connected identity store and gets the Microsoft 365 servers for the domain and application ID that you specify, using the account that you enter at the prompt.

```powershell
$credential = Get-Credential
Get-AvailableMessagingServers -Provider o365 -Domain "example.onmicrosoft.com" -AppId "eeeeeeee-aaaa-dddd-bbbb-cccccccccccc" -Credential $credential
```

### Example 3: Get servers for Google Workspace

This example specifies the AdStore9 identity store, the service account, the administrator account, and the path of the P12 certificate file for Google Workspace.

```powershell
Get-AvailableMessagingServers -IdentityStoreName "AdStore9" -Provider gsuite -UserName "svcaccount@myproject-111222.iam.gserviceaccount.com" -AdminUsername "admin@example.com" -P12CertificatePath "C:\Keys\gsuite\key.p12"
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

Specifies the provider account as a PSCredential object. To create the value, use Get-Credential. For gsuite, the user name is the service account.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: secure creds
  Position: Named
  IsRequired: true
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

Specifies the name of the identity store. If you omit it, the command uses the connected identity store.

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
- Name: Plain text creds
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

Specifies the messaging provider. Specify o365, gsuite, exchange2010, exchange2013, exchange2016, exchange2019, or builtin.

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
- builtin
HelpMessage: ''
```

### -UserName

Specifies the user name of the provider account. For gsuite, specify the service account. Use UserName or Credential.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain text creds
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

When servers are found, one string for each server name. If an error occurs while the command gets the servers, it returns the error message as a string instead.

### System.Collections.Generic.List[System.String]

When no servers are found, an empty list.

## NOTES

If you omit IdentityStoreName, you must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
- [Clear-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/clearmessagingserver.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
