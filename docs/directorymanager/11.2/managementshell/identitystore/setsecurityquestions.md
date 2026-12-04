---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setsecurityquestions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-SecurityQuestions
description: "Adds or removes the security questions of an identity store, or removes all of them."
keywords:
  - Set-SecurityQuestions
  - security questions
  - identity store
  - Directory Manager PowerShell
---

# Set-SecurityQuestions

## SYNOPSIS

Adds or removes security questions of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-SecurityQuestions -IdentityStoreName <string> -QuestionOperation <string>
 [-Questions <string[]>]
```

## ALIASES

None.

## DESCRIPTION

Set-SecurityQuestions adds security questions to an identity store or deletes them from it.

The QuestionOperation parameter selects what the command does:

- add: Adds the questions in Questions. The command skips a question that the identity store already has and any repeated question in your list. The comparison ignores case.
- remove: Removes the questions in Questions from the identity store. The comparison ignores case.
- remove all: Removes all security questions from the identity store.

## EXAMPLES

### Example 1: Add security questions

This example adds two questions to the AdStore9 identity store and then lists its questions.

```powershell
Set-SecurityQuestions -IdentityStoreName AdStore9 -QuestionOperation add -Questions 'What was the name of your first school?', 'In what city were you born?'
Get-SecurityQuestions -IdentityStoreName AdStore9
```

### Example 2: Remove a security question

This example removes one question from the AdStore9 identity store and then lists the remaining questions.

```powershell
Set-SecurityQuestions -IdentityStoreName AdStore9 -QuestionOperation remove -Questions 'In what city were you born?'
Get-SecurityQuestions -IdentityStoreName AdStore9
```

### Example 3: Remove all security questions

This example removes all security questions from the AdStore9 identity store and then reads the question list, which is empty.

```powershell
Set-SecurityQuestions -IdentityStoreName AdStore9 -QuestionOperation 'remove all'
Get-SecurityQuestions -IdentityStoreName AdStore9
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

### -QuestionOperation

Specifies the operation to perform. Accepted values are add, remove, and remove all. Put quotation marks around remove all. The value isn't case-sensitive.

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
AcceptedValues:
- add
- remove
- remove all
HelpMessage: ''
```

### -Questions

Specifies the text of one or more questions. Required with the add and remove operations. The remove all operation doesn't use it.

```yaml
Type: System.String[]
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

This cmdlet doesn't return output.

## NOTES

To check the result, use Get-SecurityQuestions.

## RELATED LINKS

- [Get-SecurityQuestions](/docs/directorymanager/11.2/managementshell/identitystore/getsecurityquestions.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
