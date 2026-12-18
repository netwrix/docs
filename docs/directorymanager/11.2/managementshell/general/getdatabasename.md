---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getdatabasename
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-DatabaseName
description: "Get the name of the database that Directory Manager uses."
keywords:
  - Get-DatabaseName
  - database name
  - Management Shell
---

# Get-DatabaseName

## SYNOPSIS

Gets the name of the Directory Manager database.

## SYNTAX

### __AllParameterSets

```
Get-DatabaseName
```

## ALIASES

None.

## DESCRIPTION

Gets the database name from the Directory Manager service configuration. This command doesn't change anything.

If the command can't get the configuration, it stops with an error that asks you to verify that the product is properly configured.

## EXAMPLES

### Example 1: Get the database name

This command returns the name of the database that Directory Manager uses.

```powershell
Get-DatabaseName
```

## PARAMETERS

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this command.

## OUTPUTS

### System.String

The database name.

## NOTES

None.

## RELATED LINKS

- [Get-DatabaseServer](/docs/directorymanager/11.2/managementshell/general/getdatabaseserver.md)
- [Get-GroupIdInformation](/docs/directorymanager/11.2/managementshell/general/getdirectorymanagerinformation.md)
