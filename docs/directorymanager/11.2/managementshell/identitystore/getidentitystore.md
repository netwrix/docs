---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-IdentityStore
description: "Gets identity stores by name, or gets all, enabled, disabled, or the connected identity store."
keywords:
  - Get-IdentityStore
  - identity store information
  - connected identity store
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 60
---

# Get-IdentityStore

## SYNOPSIS

Gets information about one or more identity stores.

## SYNTAX

### Identity Store Name

```
Get-IdentityStore -IdentityStoreName <string>
```

### All Stores

```
Get-IdentityStore -All
```

### Connected Store

```
Get-IdentityStore -Connected
```

### Enabled Stores

```
Get-IdentityStore -Enabled
```

### Disabled Stores

```
Get-IdentityStore -Disabled
```

## ALIASES

None.

## DESCRIPTION

Get-IdentityStore reads information about identity stores. You can get one store by name, all stores, the enabled stores, the disabled stores, or the store that you're connected to. It doesn't change any settings.

The information includes the name, description, connection string, store type, roles, clients, and configuration settings. The command replaces the stored service account password with asterisks in the output.

## EXAMPLES

### Example 1: Get identity stores by name through the pipeline

This example sends two identity store names to the command and returns both stores.

```powershell
'AdStore1','AdStore2' | Get-IdentityStore
```

### Example 2: Get all identity stores

This example returns all identity stores.

```powershell
Get-IdentityStore -All
```

### Example 3: Get the connected identity store

This example returns the identity store that you're connected to.

```powershell
Get-IdentityStore -Connected
```

## PARAMETERS

### -All

Returns all identity stores.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: All Stores
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Connected

Returns the identity store that you're connected to.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Connected Store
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

Returns the identity stores that are disabled.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Disabled Stores
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Enabled

Returns the identity stores that are enabled.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Enabled Stores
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

Specifies the name of the identity store to get. The name isn't case-sensitive. You can pipe names to the cmdlet.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Identity Store Name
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

### System.String

You can pipe identity store names, or objects that have an IdentityStoreName property.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.IdentityStore

With IdentityStoreName or Connected, returns one object. With All, Enabled, or Disabled, returns a collection of objects, or nothing if no store matches. Properties include Id, Name, Description, ConnectionString, IsEnabled, StoreType, Roles, Clients, ConfigurationValues, NotificationConfigurations, AuthenticationPolicy, GroupLifecycleConfigurations, GroupNamePrefixes, HistoryConfiguration, OutOfBoundsConfigurations, ProfileValidationConfigurations, SecondWayAuthentication, and MessagingServers.

### System.String

If the command fails while it runs, for example because the named store isn't found, it writes the error message to the output as text.

## NOTES

To use the Connected parameter, you must connect to an identity store first.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [New-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/newidentitystore.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Remove-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/removeidentitystore.md)
