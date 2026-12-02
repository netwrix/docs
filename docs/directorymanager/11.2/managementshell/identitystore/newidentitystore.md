---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/newidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-IdentityStore
description: "Creates an Active Directory, Microsoft Entra ID, or Google Workspace identity store in Directory Manager."
keywords:
  - New-IdentityStore
  - create identity store
  - Microsoft Entra ID
  - Google Workspace
  - PowerShell cmdlet
sidebar_position: 130
---

# New-IdentityStore

## SYNOPSIS

Creates an identity store.

## SYNTAX

### Secure Credentials

```
New-IdentityStore -IdentityStoreType <IdentityStoreType> -IdentityStoreName <string>
 -Credential <pscredential> [-Domain <string>] [-AppId <string>] [-AdminUsername <string>]
 [-P12CertificatePath <string>] [-Description <string>] [-IgnoreConnectionFail]
```

### Plain text credentials

```
New-IdentityStore -IdentityStoreType <IdentityStoreType> -IdentityStoreName <string>
 -UserName <string> [-Password <string>] [-Domain <string>] [-AppId <string>]
 [-AdminUsername <string>] [-P12CertificatePath <string>] [-Description <string>]
 [-IgnoreConnectionFail]
```

## ALIASES

None.

## DESCRIPTION

New-IdentityStore creates an identity store in Directory Manager. The new store is enabled, and its notifications are turned off.

Before it creates the store, the command tests the connection with the information that you provide. If the test fails, the command doesn't create the store unless you specify IgnoreConnectionFail.

The IdentityStoreType value determines which other parameters you must specify:

- ActiveDirectory: Domain.
- WindowsAzure (Microsoft Entra ID): Domain and AppId.
- GSuite (Google Workspace): AdminUsername and P12CertificatePath.

Specify the service account with Credential, or with UserName and Password. Credential is more secure because you don't enter the password in plain text.

## EXAMPLES

### Example 1: Create an Active Directory identity store

This example prompts for the service account, creates an Active Directory identity store for the example.com domain with a description, and then reads back the new store.

```powershell
$credential = Get-Credential
New-IdentityStore -IdentityStoreType ActiveDirectory -IdentityStoreName DemoAdStore2 -Credential $credential -Domain example.com -Description 'Demo store'
Get-IdentityStore -IdentityStoreName DemoAdStore2
```

### Example 2: Create a Microsoft Entra ID identity store

This example creates a Microsoft Entra ID identity store with the domain and the application ID, and then reads back the new store.

```powershell
$credential = Get-Credential
New-IdentityStore -IdentityStoreType WindowsAzure -IdentityStoreName DemoAzStore1 -Credential $credential -Domain mydomain.onmicrosoft.com -AppId 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee'
Get-IdentityStore -IdentityStoreName DemoAzStore1
```

### Example 3: Create a Google Workspace identity store

This example creates a Google Workspace identity store with an administrator user name and a certificate file, and then reads back the new store.

```powershell
$credential = Get-Credential
New-IdentityStore -IdentityStoreType GSuite -IdentityStoreName DemoGStore2 -Credential $credential -AdminUsername admin@example.com -P12CertificatePath 'C:\Keys\gsuite\key.p12'
Get-IdentityStore -IdentityStoreName DemoGStore2
```

## PARAMETERS

### -AdminUsername

Specifies the user name of the Google Workspace administrator. Required when IdentityStoreType is GSuite.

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

### -AppId

Specifies the application ID of the Directory Manager application that's registered in Microsoft Entra ID. Required when IdentityStoreType is WindowsAzure.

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

### -Credential

Specifies the service account of the identity store as a PSCredential object. To create the value, use Get-Credential. For a GSuite store, enter the service account as the user name; the command doesn't use the password.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Secure Credentials
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Description

Specifies a description for the identity store.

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

### -Domain

Specifies the domain of the identity store. Required when IdentityStoreType is ActiveDirectory or WindowsAzure. For Active Directory, if the user name has the DOMAIN\user or user@domain form, the command uses the domain from the user name. You must still specify Domain.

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

### -IdentityStoreName

Specifies the name of the new identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

### -IdentityStoreType

Specifies the type of identity store: ActiveDirectory, WindowsAzure (Microsoft Entra ID), or GSuite (Google Workspace).

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.IdentityStoreType
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- ActiveDirectory
- WindowsAzure
- GSuite
HelpMessage: ''
```

### -IgnoreConnectionFail

Creates the identity store even if the connection test fails. The command displays a warning.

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

### -P12CertificatePath

Specifies the path, including the file name, of the .p12 certificate file that you downloaded from the Google Admin console. Required when IdentityStoreType is GSuite.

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

### -Password

Specifies the password of the service account in plain text. Use it with UserName. The command doesn't use it for a GSuite store. To avoid plain text, use Credential.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain text credentials
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -UserName

Specifies the user name of the service account. Use it with Password. For a GSuite store, specify the service account.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain text credentials
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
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

### Imanami.Groups.Management.Commands.NewCommands.Common.Enums.IdentityStoreType

You can pipe the identity store type.

### System.String

You can pipe string values, such as the identity store name. Objects can supply parameter values through properties that have the parameter names. An object can also supply IgnoreConnectionFail through a property with that name.

### System.Management.Automation.PSCredential

You can pipe the credential.

## OUTPUTS

### System.String

Returns a message that states that the identity store has been created. If the command fails while it runs, it writes the error message to the output as text.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Remove-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/removeidentitystore.md)
