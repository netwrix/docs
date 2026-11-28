---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/workflow/getworkflow
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Workflow
description: "Gets the workflows of a Directory Manager identity store, optionally with the store's workflow settings."
keywords:
  - Get-Workflow
  - workflow
  - approval workflow
  - identity store
  - Management Shell
---

# Get-Workflow

## SYNOPSIS

Gets the workflows of an identity store.

## SYNTAX

### By store

```
Get-Workflow [-IdentityStoreName <string>] [-IncludeConfigurations]
```

### By workflow

```
Get-Workflow [-WorkflowName <string>] [-IncludeConfigurations]
```

## ALIASES

None.

## DESCRIPTION

Gets workflows from an identity store. The cmdlet doesn't change anything. It returns both system and user-defined workflows.

Use IdentityStoreName to get all workflows of the identity store you name. Use WorkflowName to get the workflows with that name in the connected identity store. The name match isn't case-sensitive and must be exact. More than one workflow can have the same name. If you specify neither parameter, the cmdlet gets all workflows of the connected identity store. You can't use IdentityStoreName and WorkflowName together.

Use IncludeConfigurations to also get the workflow settings of the identity store. The settings apply to the whole store, even when you use WorkflowName.

## EXAMPLES

### Example 1: Get a workflow by name

This command gets the workflows named Group creation approval from the connected identity store.

```powershell
Get-Workflow -WorkflowName 'Group creation approval'
```

### Example 2: Get the workflows and workflow settings of a store

This command gets all workflows of the AdStore9 identity store, together with the workflow settings of that store.

```powershell
$result = Get-Workflow -IdentityStoreName 'AdStore9' -IncludeConfigurations
$result.Workflows
$result.Configurations
```

## PARAMETERS

### -IdentityStoreName

The name of the identity store whose workflows you want. The match isn't case-sensitive. If you omit it, the cmdlet uses the connected identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: By store
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IncludeConfigurations

Returns one object that contains both the workflows and the workflow settings of the identity store.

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

### -WorkflowName

The name of the workflows to get from the connected identity store. More than one workflow can have the same name. The match isn't case-sensitive and doesn't support wildcards.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: By workflow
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.Workflow

Without IncludeConfigurations, the cmdlet returns one object for each workflow. The properties are Name, Description, Type, Objects, Event, Filters, Fields, Approvers, Enabled, EmailApproval, ApproverAccelaration, and IdentityStoreName. Type is UserDefined or System. Objects lists the object types. Event is an event name such as Create, Edit, Delete, or JoinGroup. Each Filters item has Field, Operator, and Value. Each Approvers item has Name, DN, and Type. A user or group approver has Type Self; when the cmdlet finds that object, DN holds its distinguished name and Name holds its display name or object name. If no workflow has the name you specify, the cmdlet returns no workflow objects.

### Imanami.Groups.Management.Commands.NewCommands.DTOs.WorkflowWithConfigurations

With IncludeConfigurations, the cmdlet returns one object. Its Workflows property contains the list of workflows. Its Configurations property contains RequestDeletionDays, DeleteApprovalRequests, DeleteDeniedRequests, DeletePendingRequests, ApproverAccelerationEnabled, MaximumAccelerationLevels, and AccelerationDays. RequestDeletionDays and AccelerationDays are objects with Quantity and Unit (Days, Weeks, Months, or Years). Call GetDays() to get the number of days. If the identity store has no value for a setting, DeleteApprovalRequests, DeleteDeniedRequests, DeletePendingRequests, and ApproverAccelerationEnabled are False, MaximumAccelerationLevels is 0, and RequestDeletionDays and AccelerationDays are empty. RequestDeletionDays is also empty when the stored value is 0. If no workflow has the name you specify, the Workflows property is empty.

### System.String

If an error occurs while the cmdlet processes the request, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet, even when you use IdentityStoreName.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [New-Workflow](/docs/directorymanager/11.2/managementshell/workflow/newworkflow.md)
- [Remove-Workflow](/docs/directorymanager/11.2/managementshell/workflow/removeworkflow.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
