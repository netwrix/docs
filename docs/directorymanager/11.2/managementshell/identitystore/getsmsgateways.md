---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getsmsgateways
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SmsGateways
description: "Lists the SMS gateway accounts configured in Directory Manager."
keywords:
  - Get-SmsGateways
  - SMS gateways
  - Directory Manager PowerShell
sidebar_position: 110
---

# Get-SmsGateways

## SYNOPSIS

Lists the SMS gateways configured in Directory Manager.

## SYNTAX

### __AllParameterSets

```
Get-SmsGateways
```

## ALIASES

None.

## DESCRIPTION

Get-SmsGateways lists the SMS gateway accounts configured in Directory Manager. You don't specify an identity store. If no gateway is configured, the command returns a message that says so. This command doesn't change anything.

## EXAMPLES

### Example 1: List the SMS gateways

This example lists all configured SMS gateways.

```powershell
Get-SmsGateways
```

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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.SmsGatewayAccount

When gateways are configured, returns one object for each gateway, with the Name, Description, Username, and URL properties.

### System.String

When no gateway is configured, returns the text "No SMS Gateway is configured."

## NOTES

To assign a gateway to an identity store, use Set-SmsConfiguration with the gateway name.

## RELATED LINKS

- [Set-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/setsmsconfiguration.md)
- [Get-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/getsmsconfiguration.md)
