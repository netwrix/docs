---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getidentitystoreauthenticationtypes
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-IdentityStoreAuthenticationTypes
description: "Gets the enrollment setting and authentication types of an identity store."
keywords:
  - Get-IdentityStoreAuthenticationTypes
  - authentication types
  - enrollment
  - identity store
  - Directory Manager PowerShell
---

# Get-IdentityStoreAuthenticationTypes

## SYNOPSIS

Gets the authentication types of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-IdentityStoreAuthenticationTypes -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-IdentityStoreAuthenticationTypes reads whether enrollment is enabled for an identity store, and lists the authentication types in the authentication policy of the store with their enabled state. It doesn't change any settings.

If the identity store doesn't support Password Center, the command displays a warning and returns no objects.

## EXAMPLES

### Example 1: Get the authentication types of an identity store

This example returns the authentication information of the AdStore9 identity store.

```powershell
Get-IdentityStoreAuthenticationTypes -IdentityStoreName AdStore9
```

### Example 2: Get authentication types through the pipeline

This example pipes the AdStore9 identity store name to the cmdlet.

```powershell
'AdStore9' | Get-IdentityStoreAuthenticationTypes
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive. You can pipe the name to the cmdlet.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe an identity store name, or an object that has an IdentityStoreName property. Objects that Get-IdentityStore returns hold the store name in the Name property, so pipe the names, for example (Get-IdentityStore -Disabled).Name.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.AuthenticationType

Returns a collection of objects with the Type and Enabled properties. The first object has the Type value Enrollment Enabled and shows whether enrollment is enabled. The other objects are the authentication types, in policy order, including disabled ones. For a store that doesn't support Password Center, the command returns no objects. If the command fails, for example because the identity store isn't found, the command stops with a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-IdentityStoreAuthenticationTypes](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystoreauthenticationtypes.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
