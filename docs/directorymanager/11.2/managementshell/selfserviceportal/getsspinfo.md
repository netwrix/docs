---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/selfserviceportal/getsspinfo
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SspInfo
description: "Gets IIS sites, supported localities, and available and unavailable Self-Service portals."
keywords:
  - Get-SspInfo
  - Self-Service portal
  - Management Shell
  - PowerShell cmdlet
unlisted: true
---

# Get-SspInfo

## SYNOPSIS

Gets information about the Self-Service portal environment.

## SYNTAX

### __AllParameterSets

```
Get-SspInfo
```

## ALIASES

None.

## DESCRIPTION

Get-SspInfo returns information that relates to Self-Service portals: the IIS sites that have an Imanami certificate, the supported localities, and the names of available and unavailable portals. The command doesn't change any settings.

## EXAMPLES

No example is provided for this cmdlet.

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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.SelfServicePortal.SspInfo

One object with four string array properties. SiteNamesIIS contains the IIS sites that have an Imanami certificate. SupportedLocalities contains the supported localities. UnavailablePortals contains the names of portals that have no matching virtual directory in IIS. AvailablePortals contains the names of the other portals.

### System.String

If an error occurs while the command processes the request, it writes the error message as a string.

## NOTES

The command works with the portal engine, IIS, and portal files on the computer where you run it.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/getselfserviceportal.md)
- [Set-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/setselfserviceportal.md)
