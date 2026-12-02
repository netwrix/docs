---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setgroupnameprefixes
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-GroupNamePrefixes
description: "Adds or removes the group name prefixes of an identity store."
keywords:
  - Set-GroupNamePrefixes
  - group name prefixes
  - identity store
  - Directory Manager PowerShell
---

# Set-GroupNamePrefixes

## SYNOPSIS

Adds or removes group name prefixes of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-GroupNamePrefixes -IdentityStoreName <string> -PrefixOperation <string> [-Prefixes <string[]>]
```

## ALIASES

None.

## DESCRIPTION

Set-GroupNamePrefixes changes the list of group name prefixes of an identity store, and it can delete prefixes. The PrefixOperation parameter sets what the command does:

- add: Adds the prefixes that you specify. The command skips a duplicate prefix and displays a warning.
- remove: Removes the prefixes that you specify. Matching isn't case-sensitive.
- remove all: Removes every prefix.

## EXAMPLES

### Example 1: Add prefixes

This example adds the dev and ment prefixes to the AdStore9 identity store, and then reads back the list.

```powershell
Set-GroupNamePrefixes -IdentityStoreName AdStore9 -PrefixOperation add -Prefixes 'dev','ment'
Get-GroupNamePrefixes -IdentityStoreName AdStore9
```

### Example 2: Remove one prefix

This example removes the ment prefix, and then reads back the list.

```powershell
Set-GroupNamePrefixes -IdentityStoreName AdStore9 -PrefixOperation remove -Prefixes 'ment'
Get-GroupNamePrefixes -IdentityStoreName AdStore9
```

### Example 3: Remove all prefixes

This example removes every prefix from the identity store, and then reads back the list.

```powershell
Set-GroupNamePrefixes -IdentityStoreName AdStore9 -PrefixOperation 'remove all'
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

### -Prefixes

Specifies one or more prefixes to add or remove. Required when PrefixOperation is add or remove. Don't use it with remove all.

```yaml
Type: System.String[]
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

### -PrefixOperation

Specifies the operation: add, remove, or remove all. Put quotation marks around remove all. The values aren't case-sensitive.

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
- add
- remove
- remove all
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

Returns the text "Prefixes updated." after the change is saved. If the command fails, for example because the identity store isn't found, the command stops with a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-GroupNamePrefixes](/docs/directorymanager/11.2/managementshell/identitystore/getgroupnameprefixes.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
