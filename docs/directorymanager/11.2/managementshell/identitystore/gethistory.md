---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/gethistory
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-History
description: "Gets the history tracking and retention settings of an identity store."
keywords:
  - Get-History
  - history tracking
  - history retention
  - identity store
  - Directory Manager PowerShell
---

# Get-History

## SYNOPSIS

Gets the history settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-History -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-History reads the history settings of an identity store: the tracking option, the tracked actions, and the retention period. It also returns details of the last history retention job run when they're available. It doesn't change any settings.

## EXAMPLES

### Example 1: Get the history settings of an identity store

This example returns the history settings of the AdStore9 identity store.

```powershell
Get-History -IdentityStoreName AdStore9
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive.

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

None. You can't pipe objects to this cmdlet.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.HistoryConfiguration

Returns one object with these properties:

- HistoryOption: Nothing, All_Actions, or Selected_Actions.
- TrackedActions: Display names of the tracked actions, for example Ownership Changed or Group Expired/Renewed. These aren't the values that the SelectedActions parameter of Set-History accepts. The list is empty unless the tracking option is Selected_Actions.
- Retention: An object with Quantity and Unit properties. Unit is Days, Weeks, Months, Years, or Indefinite. The command shows the stored number of days in the largest whole unit, counting a month as 30 days and a year as 365 days, so Last_120_Days appears as 4 Months. All appears with the unit Indefinite.
- JobLastRunTime: When the history retention job last ran.
- RecordsEffected: The number of records that the job affected.
- HistoryFilePath: The HistoryBin folder under the Directory Manager installation path.

The last three properties are empty when no job run details are available. If the command fails, for example because the identity store isn't found, the command stops with a terminating error.

## NOTES

PowerShell also includes a built-in cmdlet named Get-History. To make sure that you run the Directory Manager cmdlet, use the module-qualified name Imanami.GroupID.Management\Get-History.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-History](/docs/directorymanager/11.2/managementshell/identitystore/sethistory.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
