---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getprofilevalidationsettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-ProfileValidationSettings
description: "Gets the profile validation settings of a Directory Manager identity store."
keywords:
  - Get-ProfileValidationSettings
  - profile validation
  - user life cycle
  - identity store
  - Management Shell
---

# Get-ProfileValidationSettings

## SYNOPSIS

Gets the profile validation settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-ProfileValidationSettings -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-ProfileValidationSettings returns the profile validation settings of an identity store. These include the validation group, the validation periods, reminders, the extension period, the attribute update setting, and the removal of validation data. The cmdlet doesn't change anything.

## EXAMPLES

### Example 1: Get the profile validation settings

This example gets the profile validation settings of the AdStore9 identity store and lists every property.

```powershell
Get-ProfileValidationSettings -IdentityStoreName AdStore9 | Format-List -Property *
```

## PARAMETERS

### -IdentityStoreName

Name of the identity store. The name isn't case-sensitive.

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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.ProfileValidationConfigurations

One object with these properties:

- Group: the distinguished name of the validation group, or an empty string if no group is found.
- RegularProfileValidationLifecycle, NewProfileValidationLifecycle, ExtensionPeriod, and ValidationDataRemovalInterval: durations, each with a Quantity and a Unit. The cmdlet shows a number of days in the largest unit that divides it evenly: 365 days is one year, 30 days one month, and 7 days one week. For example, 90 days is Quantity 3 and Unit Months. Call GetDays() on a duration to get its number of days.
- Reminders: a list ordered by days. Each reminder has a Title and a DaysBefore value.
- NewProfileValidationLifecycleEnabled, AttributeUpdationEnabled, and ValidationDataRemovalEnabled: True or False.
- Attribute and AttributeValue: the attribute and value for the attribute update setting.

NewProfileValidationLifecycle, Attribute, AttributeValue, and ValidationDataRemovalInterval are empty when the related feature is disabled.

A failure causes a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-ProfileValidationSettings](/docs/directorymanager/11.2/managementshell/identitystore/setprofilevalidationsettings.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
