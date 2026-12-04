---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getclient
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Client
description: "Gets Directory Manager clients, with their names, types, and enabled state."
keywords:
  - Get-Client
  - Directory Manager clients
  - client status
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 50
---

# Get-Client

## SYNOPSIS

Gets Directory Manager clients.

## SYNTAX

### __AllParameterSets

```
Get-Client [[-ClientName] <string>] [-LoadDeployments]
```

## ALIASES

None.

## DESCRIPTION

Get-Client returns information about Directory Manager clients, such as Admin Center, portals, Management Shell, and services. The information includes the name, `Realm` value, type, enabled state, identity stores, and deployments of a client. The command doesn't change any data.

Without ClientName, the command returns all clients. With ClientName, it returns the clients whose names match exactly, ignoring case. If no client matches, it writes a warning.

## EXAMPLES

### Example 1: Get all clients

This example returns all Directory Manager clients.

```powershell
Get-Client
```

### Example 2: Get one client with its deployments

This example gets the Admin Center client, includes its deployments, and shows them.

```powershell
Get-Client -ClientName "Admin Center" -LoadDeployments | Select-Object -ExpandProperty Deployments
```

### Example 3: Get clients by name from the pipeline

This example pipes two client names to the cmdlet.

```powershell
"Admin Center","GroupIDPortal1" | Get-Client
```

## PARAMETERS

### -ClientName

Specifies the name of the client to get. The match is exact and ignores case. If you omit it, the command returns all clients. To see the exact names, run Get-Client without ClientName and read the Name property. Wildcard characters aren't supported.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -LoadDeployments

Includes each client's deployments, such as the deployment name, launch URL, and deployment configurations, in the Deployments property.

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

### System.String

You can pipe a client name to ClientName, or pipe an object that has a ClientName property.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Client

One object for each matching client. Its properties are `Name`, `Realm`, `Type`, Enabled, IdentityStores, and Deployments. Use LoadDeployments to fill Deployments.

## NOTES

None.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Get-ConnectedIdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getconnectedidentitystore.md)
