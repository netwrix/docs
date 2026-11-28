---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setprofilevalidationsettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-ProfileValidationSettings
description: "Changes the profile validation settings of a Directory Manager identity store."
keywords:
  - Set-ProfileValidationSettings
  - profile validation
  - user life cycle
  - identity store
  - Management Shell
---

# Set-ProfileValidationSettings

## SYNOPSIS

Changes the profile validation settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-ProfileValidationSettings -IdentityStoreName <string> [-GroupDN <string>]
 [-RegularProfileValidationLifecycle <int>] [-EnableNewProfileValidationLifecycle]
 [-DisableNewProfileValidationLifecycle] [-NewProfileValidationLifecycle <int>]
 [-ReminderOperation <string>] [-Reminders <string[][]>] [-ExtensionPeriod <int>]
 [-EnableAttributeUpdation] [-DisableAttributeUpdation] [-AttributeName <string>]
 [-AttributeValue <string>] [-EnableValidationDataRemoval] [-DisableValidationDataRemoval]
 [-ValidationDataRemovalInterval <int>]
```

## ALIASES

None.

## DESCRIPTION

Set-ProfileValidationSettings overwrites the profile validation settings that you specify for an identity store. You can set the group whose members must validate their profiles, the validation periods, and the extension period. You can also add or remove reminders, set an attribute value for users who expire because they didn't validate their profiles, and control the removal of validation data. An empty string for GroupDN clears the validation group, and removing reminders deletes them.

## EXAMPLES

### Example 1: Set the validation group and periods

This example sets the validation group, a 90-day validation cycle, and a 4-day extension period. It then reads back the settings, which show the periods in converted units (90 days reads back as 3 Months).

```powershell
Set-ProfileValidationSettings -IdentityStoreName AdStore9 -GroupDN 'CN=Sales,OU=Groups,DC=example,DC=com' -RegularProfileValidationLifecycle 90 -ExtensionPeriod 4
Get-ProfileValidationSettings -IdentityStoreName AdStore9 | Select-Object -Property Group, RegularProfileValidationLifecycle, ExtensionPeriod
```

### Example 2: Enable a separate period for new users

This example enables a separate 30-day validation period for new users and reads it back in converted units (30 days reads back as 1 Months).

```powershell
Set-ProfileValidationSettings -IdentityStoreName AdStore9 -EnableNewProfileValidationLifecycle -NewProfileValidationLifecycle 30
Get-ProfileValidationSettings -IdentityStoreName AdStore9 | Select-Object -Property NewProfileValidationLifecycleEnabled, NewProfileValidationLifecycle
```

### Example 3: Add two reminders

This example adds reminders 10 days and 3 days before the validation period ends, and then lists the reminders.

```powershell
Set-ProfileValidationSettings -IdentityStoreName AdStore9 -ReminderOperation add -Reminders @('Second reminder', '10'), @('Last reminder', '3')
Get-ProfileValidationSettings -IdentityStoreName AdStore9 | Select-Object -ExpandProperty Reminders
```

## PARAMETERS

### -AttributeName

The attribute to set for users who expire because they didn't validate their profiles. Specify it with AttributeValue. Use a single-valued text attribute from the identity store schema. The cmdlet excludes cn, userAccountControl, and names that start with IMG, IMSG, or X. Specifying them without the Disable switch also enables the attribute update setting.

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

### -AttributeValue

The value to set in the attribute. Specify it with AttributeName. Specifying them without the Disable switch also enables the attribute update setting.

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

### -DisableAttributeUpdation

Disables the attribute update setting. Don't use it with EnableAttributeUpdation.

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

### -DisableNewProfileValidationLifecycle

Disables the separate validation period for new users. Don't use it with EnableNewProfileValidationLifecycle or NewProfileValidationLifecycle.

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

### -DisableValidationDataRemoval

Disables the removal of validation data. Don't use it with EnableValidationDataRemoval.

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

### -EnableAttributeUpdation

Enables the attribute update setting. Specify AttributeName and AttributeValue with it.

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

### -EnableNewProfileValidationLifecycle

Enables a separate validation period for new users. If no period is stored, specify NewProfileValidationLifecycle too.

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

### -EnableValidationDataRemoval

Enables the removal of validation data. If removal is disabled, specify ValidationDataRemovalInterval too.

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

### -ExtensionPeriod

The number of days, from 1 through 7, in the extension period that can be granted to users who expired because they didn't validate their profiles.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -GroupDN

The distinguished name of the group whose members must validate their profiles. Only a group is accepted. Specify an empty string to clear the group.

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

### -NewProfileValidationLifecycle

The number of days, from 1 through 100, in which new users must first validate their profiles. Specifying this parameter without the Disable switch also enables the feature.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -RegularProfileValidationLifecycle

The number of days, from 1 through 100, in the regular profile validation cycle.

```yaml
Type: System.Nullable`1[System.Int32]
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

### -ReminderOperation

Whether to add or remove the reminders in Reminders. The values are add and remove. Specify it with Reminders.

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
HelpMessage: ''
```

### -Reminders

One or more reminders, each a pair of a title and a number of days from 0 through 100. The number is how many days before the validation period ends that the reminder is sent. For example: @('First reminder', '10'), @('Last reminder', '3'). For one reminder, specify @("Last reminder", "3"). Specify it with ReminderOperation.

When you add reminders, a title or number of days can't match an existing reminder. When you remove reminders, the cmdlet removes every reminder that matches a title or a number of days that you specify.

```yaml
Type: System.String[][]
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

### -ValidationDataRemovalInterval

The number of days after which the validation date of a disabled user is cleared. Specify a number greater than 0. Specifying this parameter without the Disable switch also enables the feature.

```yaml
Type: System.Nullable`1[System.Int32]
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

### None

The cmdlet returns no output when it saves the settings. A failure causes a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-ProfileValidationSettings](/docs/directorymanager/11.2/managementshell/identitystore/getprofilevalidationsettings.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
