---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getgroupnameprefixes
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-GroupNamePrefixes
description: "Gets the group name prefixes that are configured for an identity store."
keywords:
  - Get-GroupNamePrefixes
  - group name prefixes
  - identity store
  - Directory Manager PowerShell
---

# Get-GroupNamePrefixes

## SYNOPSIS

Gets the group name prefixes of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-GroupNamePrefixes -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-GroupNamePrefixes reads the group name prefixes that are configured for an identity store. It doesn't change any settings.

## EXAMPLES

### Example 1: Get the prefixes of an identity store

This example returns the group name prefixes of the AdStore9 identity store.

```powershell
Get-GroupNamePrefixes -IdentityStoreName AdStore9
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

None. You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

Returns the prefixes as strings, one object for each stored value. If the command fails, for example because the identity store isn't found, the command stops with a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-GroupNamePrefixes](/docs/directorymanager/11.2/managementshell/identitystore/setgroupnameprefixes.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
