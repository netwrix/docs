---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getdatabaseserver
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-DatabaseServer
description: "Get the name of the database server that Directory Manager uses."
keywords:
  - Get-DatabaseServer
  - database server
  - SQL Server
  - Management Shell
---

# Get-DatabaseServer

## SYNOPSIS

Gets the name of the Directory Manager database server.

## SYNTAX

### __AllParameterSets

```
Get-DatabaseServer
```

## ALIASES

None.

## DESCRIPTION

Gets the database server name from the Directory Manager service configuration. This command doesn't change anything.

If the command can't get the configuration, it stops with an error that asks you to verify that the product is properly configured.

## EXAMPLES

### Example 1: Get the database server name

This command returns the name of the database server that Directory Manager uses.

```powershell
Get-DatabaseServer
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

The database server name.

## NOTES

None.

## RELATED LINKS

- [Get-DatabaseName](/docs/directorymanager/11.2/managementshell/general/getdatabasename.md)
- [Get-GroupIdInformation](/docs/directorymanager/11.2/managementshell/general/getdirectorymanagerinformation.md)
