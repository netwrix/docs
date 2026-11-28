---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getlogsettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-LogSettings
description: "Gets the file and Windows logging levels of a Directory Manager client deployment."
keywords:
  - Get-LogSettings
  - log settings
  - client deployment
  - logging level
  - PowerShell cmdlet
sidebar_position: 80
---

# Get-LogSettings

## SYNOPSIS

Gets the logging levels of a client deployment.

## SYNTAX

### __AllParameterSets

```
Get-LogSettings [-ClientName] <string> [-DeploymentName] <string>
```

## ALIASES

None.

## DESCRIPTION

Get-LogSettings returns the file logging level and the Windows logging level that are set for a deployment of a Directory Manager client. The command doesn't change any settings.

To list clients and their deployments, run Get-Client with the LoadDeployments parameter. The deployment names are in the DeploymentName property of each item in the Deployments property.

## EXAMPLES

### Example 1: Get the logging levels of a deployment

This example gets the logging levels of the APP01 deployment of the Admin Center client. Replace both names with names from your environment.

```powershell
Get-LogSettings -ClientName "Admin Center" -DeploymentName "APP01"
```

### Example 2: Find deployment names first

This example uses Get-Client with LoadDeployments to list the deployment names of the Admin Center client, and then gets the logging levels of the first deployment.

```powershell
$deployments = (Get-Client -ClientName "Admin Center" -LoadDeployments).Deployments
$deployments | Select-Object DeploymentName
Get-LogSettings -ClientName "Admin Center" -DeploymentName $deployments[0].DeploymentName
```

## PARAMETERS

### -ClientName

Specifies the name of the client. The name is not case-sensitive and must match exactly one client.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DeploymentName

Specifies the name of the deployment of the client.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 1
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.LogConfigurations

One object with the FileLogging and WindowsLogging properties. If the command can't get the deployment settings, it writes an error and returns no object.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-Client](/docs/directorymanager/11.2/managementshell/identitystore/getclient.md)
- [Set-LogSettings](/docs/directorymanager/11.2/managementshell/identitystore/setlogsettings.md)
