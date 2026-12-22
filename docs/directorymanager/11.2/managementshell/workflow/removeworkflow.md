---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/workflow/removeworkflow
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-Workflow
description: "Deletes all workflows that have the specified name from the connected Directory Manager identity store."
keywords:
  - Remove-Workflow
  - delete workflow
  - approval workflow
  - identity store
  - Management Shell
---

# Remove-Workflow

## SYNOPSIS

Deletes workflows by name from the connected identity store.

## SYNTAX

### __AllParameterSets

```
Remove-Workflow -WorkflowName <string>
```

## ALIASES

None.

## DESCRIPTION

Deletes every workflow in the connected identity store that has the name you specify. More than one workflow can have the same name, and the cmdlet deletes all of them. The name match isn't case-sensitive and must be exact.

To see which workflows a name matches before you delete them, run Get-Workflow with the WorkflowName parameter.

## EXAMPLES

### Example 1: Delete a workflow by name

This command deletes the workflows named Group creation approval. The last line then looks for that name again and returns no workflow objects after the deletion.

```powershell
Remove-Workflow -WorkflowName 'Group creation approval'
Get-Workflow -WorkflowName 'Group creation approval'
```

## PARAMETERS

### -WorkflowName

The name of the workflows to delete. The cmdlet deletes every workflow in the connected identity store that has this name. The match isn't case-sensitive and doesn't support wildcards.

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

A message that states how many workflows the cmdlet deleted, for example "Deleted 1 workflow routes." If an error occurs while the cmdlet processes the request, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-Workflow](/docs/directorymanager/11.2/managementshell/workflow/getworkflow.md)
- [New-Workflow](/docs/directorymanager/11.2/managementshell/workflow/newworkflow.md)
