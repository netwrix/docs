---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getsecurityquestions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SecurityQuestions
description: "Lists the security questions of an identity store, or all questions in the question pool."
keywords:
  - Get-SecurityQuestions
  - security questions
  - question pool
  - identity store
  - Directory Manager PowerShell
---

# Get-SecurityQuestions

## SYNOPSIS

Lists the security questions of an identity store or all questions in the question pool.

## SYNTAX

### __AllParameterSets

```
Get-SecurityQuestions -IdentityStoreName <string> [-All]
```

## ALIASES

None.

## DESCRIPTION

Get-SecurityQuestions returns the text of the security questions of the identity store that you specify. This command doesn't change anything.

If you use All, the command instead returns the text of every question in the Directory Manager question pool, not only the questions of the identity store.

## EXAMPLES

### Example 1: List the security questions of an identity store

This example lists the security questions of the AdStore9 identity store.

```powershell
Get-SecurityQuestions -IdentityStoreName AdStore9
```

### Example 2: List all questions in the question pool

This example uses All to list every question in the question pool. You must still specify an identity store.

```powershell
Get-SecurityQuestions -IdentityStoreName AdStore9 -All
```

## PARAMETERS

### -All

Returns every question in the question pool instead of only the questions of the identity store.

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

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive. Required even when you use All.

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

### System.String

Returns the question text, one string for each question. Without All, the questions are those of the identity store. With All, they're all the questions in the question pool.

## NOTES

To change the security questions of an identity store, use Set-SecurityQuestions.

## RELATED LINKS

- [Set-SecurityQuestions](/docs/directorymanager/11.2/managementshell/identitystore/setsecurityquestions.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
