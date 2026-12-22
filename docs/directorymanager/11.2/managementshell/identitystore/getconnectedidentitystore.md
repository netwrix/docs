---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getconnectedidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ConnectedIdentityStore
description: "Gets the identity store that your Management Shell session is connected to."
keywords:
  - Get-ConnectedIdentityStore
  - connected identity store
  - Management Shell
  - Directory Manager PowerShell
---

# Get-ConnectedIdentityStore

## SYNOPSIS

Gets the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-ConnectedIdentityStore
```

## ALIASES

None.

## DESCRIPTION

Get-ConnectedIdentityStore returns the identity store of the user who is connected in the current session. The command doesn't change any data. If the identity store configuration values include a password, the command replaces that value with asterisks in the output.

If you aren't connected to an identity store, the command stops with an error.

## EXAMPLES

### Example 1: Get the connected identity store

This example shows the ID, name, and enabled state of the connected identity store.

```powershell
Get-ConnectedIdentityStore | Select-Object -Property IdentityStoreId,IdentityStoreName,IsEnabled
```

## PARAMETERS

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStore

One identity store object. Its properties include IdentityStoreId, IdentityStoreName, Description, IsEnabled, and IdentityStoreConfigurationValues. The command doesn't request the child settings of the identity store.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Get-Client](/docs/directorymanager/11.2/managementshell/identitystore/getclient.md)
