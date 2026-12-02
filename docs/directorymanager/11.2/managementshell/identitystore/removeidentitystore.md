---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/removeidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-IdentityStore
description: "Deletes an identity store and its user settings from Directory Manager."
keywords:
  - Remove-IdentityStore
  - remove identity store
  - delete identity store
  - Management Shell cmdlet
sidebar_position: 140
---

# Remove-IdentityStore

## SYNOPSIS

Deletes an identity store.

## SYNTAX

### __AllParameterSets

```
Remove-IdentityStore [-IdentityStoreName] <string> [-PassThru]
```

## ALIASES

None.

## DESCRIPTION

Remove-IdentityStore deletes an identity store from Directory Manager. It first deletes the user settings for the store, and then deletes the store. If the user settings can't be deleted, the command displays a warning and continues to delete the store. The command doesn't prompt for confirmation.

## EXAMPLES

### Example 1: Delete one identity store

This example deletes the DemoAzStore1 identity store, and then lists the remaining stores so that you can confirm that it's gone.

```powershell
Remove-IdentityStore -IdentityStoreName DemoAzStore1
Get-IdentityStore -All
```

### Example 2: Delete identity stores through the pipeline and return them

This example deletes two identity stores, uses PassThru to return the deleted store objects, and then lists the remaining stores.

```powershell
'DemoGStore1','DemoGStore2' | Remove-IdentityStore -PassThru
Get-IdentityStore -All
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store to delete. The name isn't case-sensitive. The alias is StoreName. You can pipe names to the cmdlet.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- StoreName
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PassThru

Returns the deleted identity store object.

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

### System.String

You can pipe identity store names, or objects that have an IdentityStoreName property. Objects that Get-IdentityStore returns hold the store name in the Name property, so pipe the names, for example (Get-IdentityStore -Disabled).Name.

## OUTPUTS

### System.String

Returns a message that names the deleted identity store. If the command fails while it runs, for example because the store isn't found, it writes the error message to the output as text.

### Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStore

With PassThru, also returns the deleted store object. The service account password in the object is replaced with asterisks. Its properties include IdentityStoreName and IdentityStoreId. It isn't the same type that Get-IdentityStore returns.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [New-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/newidentitystore.md)
