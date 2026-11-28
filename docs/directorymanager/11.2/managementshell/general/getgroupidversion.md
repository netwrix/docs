---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getgroupidversion
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-GroupIdVersion
description: "Get the version of the Directory Manager Management Shell assembly."
keywords:
  - Get-GroupIdVersion
  - module version
  - Management Shell
---

# Get-GroupIdVersion

## SYNOPSIS

Gets the version of the Directory Manager Management Shell assembly.

## SYNTAX

### __AllParameterSets

```
Get-GroupIdVersion
```

## ALIASES

None.

## DESCRIPTION

Gets the version of the Management Shell assembly that provides this command. This command doesn't change anything.

## EXAMPLES

### Example 1: Get the version

This command returns the version of the Management Shell assembly.

```powershell
Get-GroupIdVersion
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

### System.Version

One version object, with properties such as Major, Minor, Build, and Revision.

## NOTES

None.

## RELATED LINKS

- [Get-GroupIdInformation](/docs/directorymanager/11.2/managementshell/general/getdirectorymanagerinformation.md)
