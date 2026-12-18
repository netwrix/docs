---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getoptions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Options
description: "Gets configuration settings of the connected Directory Manager identity store."
keywords:
  - Get-Options
  - identity store settings
  - configuration options
  - identity store
  - Management Shell
---

# Get-Options

## SYNOPSIS

Gets configuration settings of the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-Options [[-Options] <string[]>] [-AttributesToLoad <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Options returns the stored configuration settings of the connected identity store as names and values. Without Options, it returns all stored settings. With Options, it returns the settings you name and tells you which of them have no stored value. The cmdlet doesn't change anything.

## EXAMPLES

### Example 1: Get all stored settings

This example gets all stored settings of the connected identity store.

```powershell
Get-Options
```

### Example 2: Get selected settings

This example gets the support email address and support URL settings. The first object, $settings, holds the settings by name, and $notSet lists the requested settings that have no value.

```powershell
$settings, $notSet = Get-Options -Options SupportEmail, SupportURL
$settings["SupportEmail"]
```

## PARAMETERS

### -AttributesToLoad

A list of attribute names. You don't need it to get settings.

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

Credentials of a user account under which to run the cmdlet. Use it with IdentityStoreId. Create the object with Get-Credential.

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

Identifier of an identity store. Use it with Credential to run the cmdlet in the context of that sign-in.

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

### -Options

The names of the settings to get, such as SupportEmail, SupportURL, or DefaultExpirationPolicy. Names aren't case-sensitive and must be configuration setting names that Directory Manager defines. Setting names can differ from Set-Options parameter names. Run Get-Options without Options to see the stored setting names.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SecurityToken

A claims principal under whose context the cmdlet runs.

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

### System.String[]

AttributesToLoad accepts this type from the pipeline.

## OUTPUTS

### System.Collections.SortedList

The settings, with each setting name as the key and its stored value as the value. The keys use Directory Manager's spelling of the setting names. When you omit Options and a setting has several stored values, the values are joined with commas. The command writes the list and the text described next as two separate outputs. If you store the whole output in one variable, such as $result, the list is the first element, so read a setting with `$result[0]["SupportEmail"]`.

### System.String

A second output after the list. It has a line for each requested setting that has no stored value, and it's empty otherwise. If an error occurs while the cmdlet reads the settings, it returns only the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet. The cmdlet reads the connected identity store.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-Options](/docs/directorymanager/11.2/managementshell/identitystore/setoptions.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
