---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/workflow/newworkflow
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-Workflow
description: "Creates a workflow that requires approval for a directory event in the connected Directory Manager identity store."
keywords:
  - New-Workflow
  - workflow
  - approval workflow
  - approvers
  - Management Shell
---

# New-Workflow

## SYNOPSIS

Creates a workflow in the connected identity store.

## SYNTAX

### __AllParameterSets

```
New-Workflow -Name <string> -Description <string> -ObjectTypes <WorkflowObjectType[]>
 -Event <WorkflowEvent> -Filters <string[][]> -ApproverTypes <WorkflowApproverType[]>
 [-Fields <string[]>] [-OtherApprovers <string[]>] [-DisableMailApprover]
 [-DisableApproverAcceleration] [-Disabled]
```

## ALIASES

None.

## DESCRIPTION

Creates a user-defined workflow in the connected identity store. A workflow defines the object types, the event, the filter conditions, and the approvers for approval requests.

By default, the new workflow is enabled and email approval is turned on. Use Disabled and DisableMailApprover to change these defaults. Use DisableApproverAcceleration to turn off approver acceleration for the workflow. By default, the cmdlet doesn't turn it off.

These rules apply:

- If Event is Edit, you must specify Fields.
- If ApproverTypes includes UserOrGroup, you must specify OtherApprovers.
- If Event is Create, you can't use the approver types Manager, ManagerAndAdditionalManager, ManagedBy, or OwnerAndAdditionalOwner.
- If ObjectTypes includes Group, you can't use Manager or ManagerAndAdditionalManager.
- If ObjectTypes includes User or Contact, you can't use ManagedBy or OwnerAndAdditionalOwner.

The cmdlet doesn't create a workflow that duplicates an existing user-defined workflow. A workflow is a duplicate if it has the same event, object types, and filters and, for the Edit event, the same fields. A different name, description, or list of approvers doesn't make it unique.

## EXAMPLES

### Example 1: Create a workflow for new groups

This command creates a workflow for groups that are created from a Directory Manager portal. The filter matches the groupidclient field, and the user in OtherApprovers approves the requests.

```powershell
$filters = @(, @('groupidclient', 'Equals', 'GroupIDPortal'))
New-Workflow -Name 'Group creation approval' -Description 'Approval for new groups' -ObjectTypes Group -Event Create -Filters $filters -ApproverTypes UserOrGroup -OtherApprovers 'CN=John Smith,CN=Users,DC=example,DC=com'
Get-Workflow -WorkflowName 'Group creation approval'
```

### Example 2: Create a workflow for changes to users

This command creates a workflow that applies when the title attribute of a user in the Sales department changes. The manager approves the requests.

```powershell
$filters = @(, @('department', 'Equals', 'Sales'))
New-Workflow -Name 'Sales title change' -Description 'Approval for title changes in Sales' -ObjectTypes User -Event Edit -Fields 'title' -Filters $filters -ApproverTypes Manager
Get-Workflow -WorkflowName 'Sales title change'
```

### Example 3: Create a disabled workflow with two filters

This command creates a disabled workflow for group deletions that match two filters. It uses the ManagedBy approver type and turns off email approval and approver acceleration.

```powershell
$filters = @(
    @('department', 'Equals', 'Finance'),
    @('groupidclient', 'Equals', 'GroupIDPortal')
)
New-Workflow -Name 'Finance group deletion' -Description 'Approval to delete Finance groups' -ObjectTypes Group -Event Delete -Filters $filters -ApproverTypes ManagedBy -DisableMailApprover -DisableApproverAcceleration -Disabled
Get-Workflow -WorkflowName 'Finance group deletion'
```

## PARAMETERS

### -ApproverTypes

The kinds of approvers. Specify one or more of UserOrGroup, Manager, ManagedBy, ManagerAndAdditionalManager, and OwnerAndAdditionalOwner. You can't use Manager, ManagerAndAdditionalManager, ManagedBy, or OwnerAndAdditionalOwner when Event is Create. You can't use Manager or ManagerAndAdditionalManager when ObjectTypes includes Group. You can't use ManagedBy or OwnerAndAdditionalOwner when ObjectTypes includes User or Contact. UserOrGroup requires OtherApprovers.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.WorkflowApproverType[]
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
- UserOrGroup
- Manager
- ManagedBy
- ManagerAndAdditionalManager
- OwnerAndAdditionalOwner
HelpMessage: ''
```

### -Description

The description of the workflow. It can't be empty or only spaces.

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

### -DisableApproverAcceleration

Turns off approver acceleration for this workflow. By default, the cmdlet doesn't turn it off.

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

### -Disabled

Creates the workflow in a disabled state. Workflows are enabled by default.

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

### -DisableMailApprover

Turns off email approval for the workflow. Email approval is on by default.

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

### -Event

The directory event that the workflow applies to. Specify Create, Delete, or Edit.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.WorkflowEvent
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
- Create
- Delete
- Edit
HelpMessage: ''
```

### -Fields

The schema attribute names for an Edit workflow. Required when Event is Edit. Each name you specify must be an attribute in the schema of the connected identity store, for any event. The match isn't case-sensitive.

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

### -Filters

The filter conditions. Specify at least one. Each filter has three values in this order: field, operator, and value. For one filter, use a nested array such as @(, @('groupidclient', 'Equals', 'GroupIDPortal')). For two or more filters, use one inner array for each filter, such as @(@('department', 'Equals', 'Finance'), @('groupidclient', 'Equals', 'GroupIDPortal')).

For every event, you can use the fields clienttype, clientname, groupidclient, and role, with the operator Equals or NotEquals. A clienttype value must be Automate, ManagementShell, or GroupIDPortal, and a client of that type must be registered. A clientname value must be the name of a registered client of one of these types. A role value must be the name of a role in the identity store. To list role names, run Get-IdentityStoreRoles. A groupidclient value must be a Directory Manager client type name, such as GroupIDPortal or ManagementShell.

For the Edit and Delete events, you can also use any schema attribute name as the field, with the operator Present, NotPresent, Equals, or NotEquals. Each filter still needs all three values.

```yaml
Type: System.String[][]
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

### -Name

The name of the workflow. It can't be empty or only spaces.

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

### -ObjectTypes

The object types that the workflow applies to. Specify one or more of Group, User, and Contact.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.WorkflowObjectType[]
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
- Group
- User
- Contact
HelpMessage: ''
```

### -OtherApprovers

The distinguished names of the users or groups who approve requests. Required when ApproverTypes includes UserOrGroup. Each value must be the distinguished name of a user or group in the connected identity store. The cmdlet uses this parameter only with UserOrGroup.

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

### System.String

A text message: "Workflow has been created." The cmdlet doesn't return a workflow object. If an error occurs while the cmdlet processes the request, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-Workflow](/docs/directorymanager/11.2/managementshell/workflow/getworkflow.md)
- [Remove-Workflow](/docs/directorymanager/11.2/managementshell/workflow/removeworkflow.md)
- [Get-SchemaAttributes](/docs/directorymanager/11.2/managementshell/identitystore/getschemaattributes.md)
- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
