---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getcomputer
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Computer
description: "Retrieves computer objects from the connected identity store."
keywords:
  - Get-Computer
  - computer object
  - Management Shell
  - Directory Manager PowerShell
sidebar_position: 10
---

# Get-Computer

## SYNOPSIS

Retrieves computer objects from the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-Computer [-Identity <string>]
```

## ALIASES

None.

## DESCRIPTION

Get-Computer retrieves information about computer objects in the connected identity store. A computer can be a domain controller, an Exchange server, or a client computer in the domain. The command doesn't change anything.

Without Identity, the command returns the computers in the identity store. With Identity, it returns the computers whose common name, distinguished name, GUID, or SID exactly matches the value.

## EXAMPLES

### Example 1: List computers

This example returns the computers in the connected identity store.

```powershell
Get-Computer
```

### Example 2: Get one computer by name

This example returns the computer whose common name is computer01.

```powershell
Get-Computer -Identity "computer01"
```

## PARAMETERS

### -Identity

Specifies the computer to retrieve by common name, distinguished name, GUID, or SID.

```yaml
Type: System.String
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

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

Before any computer objects, the command writes a text message to the same output: the number of computers found, such as "Found 3 computers.", or "No computers found!" when there is no match. Error messages are also returned as text.

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Computer.Computer

One object when the command finds one computer, or a series of objects when it finds more. Properties include Name, CommonName, DistinguishedName, HostName, OperatingSystem, OperatingSytemVersion, ObjectGuid, WhenCreated, and WhenChanged.

## NOTES

You must connect to an identity store before you run this cmdlet.

## RELATED LINKS

- [Get-ConnectedStoreInformation](/docs/directorymanager/11.2/managementshell/general/getconnectedstoreinformation.md)
- [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md)
