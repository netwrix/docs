---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getschemaattributes
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SchemaAttributes
description: "Lists the names of the schema attributes of an identity store."
keywords:
  - Get-SchemaAttributes
  - schema attributes
  - identity store
  - Directory Manager PowerShell
sidebar_position: 100
---

# Get-SchemaAttributes

## SYNOPSIS

Lists the names of the schema attributes of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-SchemaAttributes [-IdentityStoreName] <string>
```

## ALIASES

None.

## DESCRIPTION

Get-SchemaAttributes returns the schema attribute names of the identity store that you specify. The command converts the names to lowercase and sorts them in ascending order. Use it to find attribute names that other commands need, such as the identity store role commands. This command doesn't change anything.

## EXAMPLES

### Example 1: List the schema attributes of an identity store

This example lists the schema attribute names of the AdStore9 identity store.

```powershell
Get-SchemaAttributes -IdentityStoreName AdStore9
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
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

Returns a collection of attribute names, one lowercase string for each schema attribute, sorted in ascending order.

## NOTES

The identity store name is not case-sensitive.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Set-IdentityStoreRole](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystorerole.md)
- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
