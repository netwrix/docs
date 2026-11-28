---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getimanamicommand
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ImanamiCommand
description: "List Directory Manager Management Shell commands, or find commands by name, verb, or noun."
keywords:
  - Get-ImanamiCommand
  - Management Shell commands
  - cmdlet discovery
  - PowerShell cmdlet
sidebar_position: 40
---

# Get-ImanamiCommand

## SYNOPSIS

Gets information about Management Shell commands.

## SYNTAX

### __AllParameterSets

```
Get-ImanamiCommand [-Name <string[]>] [-Verb <string>] [-Noun <string>]
 [-AttributesToLoad <string[]>] [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Gets command information by running the PowerShell Get-Command cmdlet. This command doesn't change anything.

Without Name, the command searches only the Directory Manager Management Shell module. You can narrow the results with Verb, Noun, or both.

With Name, the command doesn't limit the search to that module, so the results can include matching commands from other modules. To list only Directory Manager commands, use Verb or Noun without Name. You can't combine Name with Verb or Noun.

The results come from a separate PowerShell runspace into which the command imports the Management Shell module.

## EXAMPLES

### Example 1: List all Management Shell commands

This command returns information about the commands in the Directory Manager Management Shell module.

```powershell
Get-ImanamiCommand
```

### Example 2: Find a command by verb and noun

This command returns information about the Management Shell command that has the Get verb and the ReplicationStatus noun.

```powershell
Get-ImanamiCommand -Verb "Get" -Noun "ReplicationStatus"
```

### Example 3: Find commands by name

This command returns commands whose names start with Set, including matching commands from other modules.

```powershell
Get-ImanamiCommand -Name "Set*"
```

## PARAMETERS

### -AttributesToLoad

A list of directory attributes to load. It doesn't affect the command information that this command returns.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Credential

The credentials to run this command under, as a PSCredential object. They take effect only when you also set IdentityStoreId to a value greater than 0. SecurityToken takes precedence if you supply it.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PSCredential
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

### -IdentityStoreId

The ID of the identity store to authenticate against with the credentials in Credential. It takes effect for sign-in only when you also supply Credential.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- storeid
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

### -Name

One or more command names or name patterns, passed to Get-Command. The search isn't limited to the Directory Manager module. Wildcards are accepted. Don't use Name with Verb or Noun.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: true
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Noun

The noun of the commands to find, passed to Get-Command, for example ReplicationStatus.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SecurityToken

A security token (CustomClaimsPrincipal object) whose context the command runs in.

```yaml
Type: Imanami.STS.Core.Models.CustomClaimsPrincipal
DefaultValue: ''
SupportsWildcards: false
Aliases:
- token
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

### -Verb

The verb of the commands to find, passed to Get-Command, for example Get.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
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

### System.String[]

Name and AttributesToLoad accept pipeline input by value and by property name. One piped item can bind to more than one parameter.

### System.String

Verb accepts pipeline input by value and by property name, and Noun accepts it by property name. One piped item can bind to more than one parameter.

## OUTPUTS

### System.Collections.ObjectModel.Collection[System.Management.Automation.PSObject]

For each input record, one collection that contains the command information objects from Get-Command.

### System.String

If an error occurs, the command writes the error message as text.

## NOTES

None.

## RELATED LINKS

- [General commands](/docs/directorymanager/11.2/managementshell/general/overview.md)
