---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getdirectorymanagerinformation
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-GroupIdInformation
description: "Get the database name, database server, version, and installation path of Directory Manager."
keywords:
  - Get-GroupIdInformation
  - Directory Manager version
  - installation path
  - Management Shell
sidebar_position: 30
---

# Get-GroupIdInformation

## SYNOPSIS

Gets general information about Directory Manager.

## SYNTAX

### __AllParameterSets

```
Get-GroupIdInformation
```

## ALIASES

None.

## DESCRIPTION

Gets general information about Directory Manager: the database name, the database server name, the version, and the installation path. This command doesn't change anything.

The database values come from the Directory Manager service configuration. The command reads the version and installation path from the Windows registry of the computer on which you run it.

## EXAMPLES

### Example 1: Get product information

This command returns the database name, database server, version, and installation path.

```powershell
Get-GroupIdInformation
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Information

One object with the DatabaseName, DatabaseServer, Version, and Path string properties.

### System.String

If the command fails to get the information, it writes the error message as text.

## NOTES

None.

## RELATED LINKS

- [Get-GroupIdVersion](/docs/directorymanager/11.2/managementshell/general/getgroupidversion.md)
- [Get-DatabaseName](/docs/directorymanager/11.2/managementshell/general/getdatabasename.md)
- [Get-DatabaseServer](/docs/directorymanager/11.2/managementshell/general/getdatabaseserver.md)
