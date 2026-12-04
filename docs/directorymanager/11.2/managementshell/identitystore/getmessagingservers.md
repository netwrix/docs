---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getmessagingservers
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-MessagingServers
description: "Gets the messaging servers of the connected Directory Manager identity store."
keywords:
  - Get-MessagingServers
  - messaging servers
  - identity store
  - priority
  - PowerShell cmdlet
---

# Get-MessagingServers

## SYNOPSIS

Gets the messaging servers of the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-MessagingServers [-All]
```

## ALIASES

None.

## DESCRIPTION

Get-MessagingServers returns messaging servers of the connected identity store. By default, it returns the server that has priority 1. With the All switch, it returns every available server. The command doesn't change any settings.

If no messaging server is available, the command returns nothing and writes a verbose message.

## EXAMPLES

### Example 1: Get the priority 1 server

This example gets the priority 1 messaging server of the connected identity store.

```powershell
Get-MessagingServers
```

### Example 2: Get all servers

This example gets all messaging servers of the connected identity store and shows selected properties.

```powershell
Get-MessagingServers -All | Select-Object ServerName, MessagingProviderType, Priority, Enabled
```

## PARAMETERS

### -All

Returns all available messaging servers instead of only the server that has priority 1.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### Imanami.GroupID.DataTransferObjects.DataContracts.Services.MessagingServer

One object without the All switch, or one object for each server with the All switch. Properties include ServerName, MessagingProviderType, Priority, and Enabled. If no server is available, the command returns nothing.

## NOTES

You must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/setmessagingserver.md)
- [Get-AvailableMessagingServers](/docs/directorymanager/11.2/managementshell/identitystore/getavailablemessagingservers.md)
- [Clear-MessagingServer](/docs/directorymanager/11.2/managementshell/identitystore/clearmessagingserver.md)
