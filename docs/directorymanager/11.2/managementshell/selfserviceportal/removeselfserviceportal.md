---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/selfserviceportal/removeselfserviceportal
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-SelfServicePortal
description: "Deletes a Self-Service portal."
keywords:
  - Remove-SelfServicePortal
  - Self-Service portal
  - Management Shell
  - PowerShell cmdlet
unlisted: true
---

# Remove-SelfServicePortal

## SYNOPSIS

Deletes a Self-Service portal.

## SYNTAX

### __AllParameterSets

```
Remove-SelfServicePortal -PortalName <string>
```

## ALIASES

None.

## DESCRIPTION

Remove-SelfServicePortal deletes the Self-Service portal that you specify, including its portal files, its IIS virtual directory, and the client that Directory Manager keeps for the portal.

## EXAMPLES

No example is provided for this cmdlet.

## PARAMETERS

### -PortalName

The name of the portal to delete. The command matches the whole name and ignores case.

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

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

A message that says the portal has been deleted. If an error occurs while the command looks up or deletes the portal, it writes the error message as a string.

## NOTES

The command works with the portal engine, IIS, and portal files on the computer where you run it.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/getselfserviceportal.md)
- [Get-SspInfo](/docs/directorymanager/11.2/managementshell/selfserviceportal/getsspinfo.md)
- [Set-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/setselfserviceportal.md)
