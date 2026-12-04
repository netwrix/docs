---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/sethistory
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-History
description: "Changes which actions an identity store tracks in history and how long it keeps history."
keywords:
  - Set-History
  - history tracking
  - history retention
  - identity store
  - Directory Manager PowerShell
---

# Set-History

## SYNOPSIS

Changes the history settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-History -IdentityStoreName <string> [-TrackingOption <TrackHistory>]
 [-ActionsOperation <string>] [-SelectedActions <HistoryAction[]>] [-Retention <KeepHistory>]
```

## ALIASES

None.

## DESCRIPTION

Set-History overwrites history settings of an identity store, and it can delete entries from the list of tracked actions. You can change the tracking option, the list of tracked actions, and the retention period. A setting whose parameter you omit isn't changed.

The ActionsOperation parameter adds actions to the list of tracked actions, removes the specified actions, or removes all actions. The list applies when the tracking option is Selected_Actions.

## EXAMPLES

### Example 1: Track selected actions

This example sets the tracking option of AdStore9 to Selected_Actions, adds two actions to the list of tracked actions, and then reads back the settings.

```powershell
Set-History -IdentityStoreName AdStore9 -TrackingOption Selected_Actions -ActionsOperation add -SelectedActions AdditionalOwnerChange,GroupExpireRenew
Get-History -IdentityStoreName AdStore9
```

### Example 2: Change the retention period

This example keeps history for the last 120 days, and then reads back the settings.

```powershell
Set-History -IdentityStoreName AdStore9 -Retention Last_120_Days
Get-History -IdentityStoreName AdStore9
```

## PARAMETERS

### -ActionsOperation

Specifies how to change the list of tracked actions: add, remove, or remove all. Put quotation marks around remove all. With add or remove, also specify SelectedActions.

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
AcceptedValues:
- add
- remove
- remove all
HelpMessage: ''
```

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

### -Retention

Specifies how long history is kept: All, Last_30_Days, Last_60_Days, Last_90_Days, Last_120_Days, Last_6_Months, Last_1_Year, Last_2_Years, or Last_5_Years. Get-History shows the retention in the largest whole unit. For example, Last_120_Days reads back as 4 Months.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.KeepHistory]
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
AcceptedValues:
- All
- Last_30_Days
- Last_60_Days
- Last_90_Days
- Last_120_Days
- Last_6_Months
- Last_1_Year
- Last_2_Years
- Last_5_Years
HelpMessage: ''
```

### -SelectedActions

Specifies one or more actions for the add or remove operation. Separate values with commas. Accepted values: OwnershipChange, AdditionalOwnerChange, ExpirationPolicyChange, GroupExpireRenew, QueryChange, SecurityTypeChange, ObjectCreated, ObjectDeleted, IdentityStoreHistory, SecurityRolesHistory, and WorkflowsHistory. Use it with ActionsOperation set to add or remove. Without ActionsOperation, the command ignores this parameter.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.HistoryAction[]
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
AcceptedValues:
- OwnershipChange
- AdditionalOwnerChange
- ExpirationPolicyChange
- GroupExpireRenew
- QueryChange
- SecurityTypeChange
- ObjectCreated
- ObjectDeleted
- IdentityStoreHistory
- SecurityRolesHistory
- WorkflowsHistory
HelpMessage: ''
```

### -TrackingOption

Specifies what history tracks: Nothing, All_Actions, or Selected_Actions.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.TrackHistory]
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
AcceptedValues:
- Nothing
- All_Actions
- Selected_Actions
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

Returns the text "History settings updated." after the change is saved. If the command fails, for example because the identity store isn't found, the command stops with a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-History](/docs/directorymanager/11.2/managementshell/identitystore/gethistory.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
