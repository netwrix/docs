---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/upgradegroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Upgrade-Group
description: "Upgrades managed and unmanaged groups and their history from an earlier version to the current Directory Manager version."
keywords:
  - Upgrade-Group
  - upgrade Smart Groups
  - upgrade Dynasties
  - group history upgrade
  - Management Shell
sidebar_position: 60
---

# Upgrade-Group

## SYNOPSIS

Upgrades groups from an earlier version of the product.

## SYNTAX

### __AllParameterSets

```
Upgrade-Group [-IdentityStoreId <int>] [-SearchContainer <List`1[string]>]
 [-SearchContainerScopeList <List`1[int]>] [-Identity <List`1[string]>] [-GroupType <List`1[int]>]
 [-KeepUserHistory] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Upgrade-Group changes groups: it upgrades managed groups (Smart Groups, Dynasties, and Password Expiry groups) and unmanaged groups from GroupID 10 SR2 to Directory Manager 11.2. Before you run it, upgrade the configurations and history with the Directory Manager Upgrade wizard. For more information, see Upgrade to Directory Manager 11 with the Wizard in the Directory Manager documentation.

By default, the command works on the connected identity store. IdentityStoreId sets the source identity store for the upgrade request. Use Identity, SearchContainer, and GroupType to limit which groups it upgrades. The command waits until the upgrade task finishes and then reports the result. It also lists any identities that the upgrade excluded.

## EXAMPLES

### Example 1: Upgrade the groups in a container

This example upgrades the groups in the Jobs container, with identity store 2 as the source identity store.

```powershell
Upgrade-Group -IdentityStoreId 2 -SearchContainer "OU=Jobs,DC=example,DC=com"
```

### Example 2: Upgrade Dynasties in one container only

This example upgrades Dynasties in the Jobs container. The scope value 1 limits the search to that container, without its subcontainers.

```powershell
Upgrade-Group -SearchContainer "OU=Jobs,DC=example,DC=com" -SearchContainerScopeList 1 -GroupType 3
```

### Example 3: Upgrade one group with history

This example upgrades one group, specified by distinguished name, and includes its history.

```powershell
Upgrade-Group -Identity "CN=Training,OU=Jobs,DC=example,DC=com" -KeepUserHistory
```

## PARAMETERS

### -Credential

Specifies the user account to run the command as. To create the value, use Get-Credential.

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

### -GroupType

Limits the upgrade to the listed group types. Specify 1 for unmanaged groups, 2 for Smart Groups, 3 for Dynasties, or 6 for Password Expiry groups. Other values cause the error Invalid group type. Middle and leaf Dynasty types (4 and 5) aren't accepted.

```yaml
Type: System.Collections.Generic.List`1[System.Int32]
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
AcceptedValues:
- 1
- 2
- 3
- 6
HelpMessage: ''
```

### -Identity

Specifies the groups to upgrade, by distinguished name, GUID, SID, SAM account name, or name. The command resolves the values in the connected identity store. If none of the values resolve, the command returns the text "Identitie(s) cannot be resolved."

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -IdentityStoreId

Specifies the source identity store for the upgrade request. If you omit it or specify 0, the command uses the connected identity store.

```yaml
Type: System.Int32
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

### -KeepUserHistory

Includes history in the upgrade.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### -SearchContainer

Specifies the containers in which to find the groups to upgrade.

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -SearchContainerScopeList

Sets the search scope for the containers in SearchContainer, in the same order. Specify 1 to search only the container, or 2 to also search its subcontainers. A container without a scope value uses 2. Other values cause an error.

```yaml
Type: System.Collections.Generic.List`1[System.Int32]
DefaultValue: '2'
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
AcceptedValues:
- 1
- 2
HelpMessage: ''
```

### -SecurityToken

Specifies a security token, as a CustomClaimsPrincipal object, under which the command runs.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.Int32

You can pipe an identity store ID to IdentityStoreId, by value or by property name.

### System.Collections.Generic.List[System.String]

You can pipe values to Identity or SearchContainer, by value or by property name.

### System.Collections.Generic.List[System.Int32]

You can pipe values to GroupType or SearchContainerScopeList, by value or by property name.

### System.Management.Automation.SwitchParameter

KeepUserHistory accepts pipeline input by value or by property name.

## OUTPUTS

### System.String

Returns text. After a successful upgrade, it returns a status message, preceded by a list of excluded identities if there are any. If the upgrade task fails, it returns Status :: Upgrade Failed. If an error occurs, it returns the error message.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [Upgrade to Directory Manager 11 with the Wizard](/docs/directorymanager/11.2/install/upgrade/upgrade.md)
