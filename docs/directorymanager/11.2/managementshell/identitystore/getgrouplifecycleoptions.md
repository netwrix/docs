---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getgrouplifecycleoptions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-GroupLifecycleOptions
description: "Gets the group lifecycle settings of an identity store."
keywords:
  - Get-GroupLifecycleOptions
  - group lifecycle
  - group expiry policy
  - identity store
  - Directory Manager PowerShell
---

# Get-GroupLifecycleOptions

## SYNOPSIS

Gets the group lifecycle settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-GroupLifecycleOptions [-IdentityStoreName] <string>
```

## ALIASES

None.

## DESCRIPTION

Get-GroupLifecycleOptions returns the group lifecycle settings of the identity store that you name. The settings cover the default expiry policy, the containers that the policy targets, security group expiry, deletion of expired groups, the group usage lifecycle, group attestation, the default group approver, and expiry notifications. The command doesn't change any settings.

## EXAMPLES

### Example 1: Get all lifecycle settings

This example returns the group lifecycle settings of the AdStore9 identity store.

```powershell
Get-GroupLifecycleOptions -IdentityStoreName "AdStore9"
```

### Example 2: Show the expiry settings from a piped store name

This example pipes the store name to the cmdlet and shows the expiry policy and container settings.

```powershell
"AdStore9" | Get-GroupLifecycleOptions | Select-Object -Property DefaultExpiryPolicy,ContainersPolicy,Containers
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store whose group lifecycle settings you want.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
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

### System.String

You can pipe an identity store name to IdentityStoreName, or pipe an object that has an IdentityStoreName property.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.GroupLifecycleConfiguration

One object with these properties: DefaultExpiryPolicy, ContainersPolicy (a sentence that says whether the policy applies to the selected containers), Containers, ExpireSecurityGroups, DeleteExpiredGroups, GroupDeletionInterval (days), EnableGroupUsageLifecycle, ExtendGroupLife, ExtendGroupLifeDays, ReduceGroupLife, ReduceGroupLifeDays, EnableGroupAttestationLifecycle, DefaultGroupApprover, NotifyOwnersTodaysExpiry, NotifyOwnersDaysBeforeExpiry, and GUSJobsAvailable (whether the identity store has a scheduled group usage lifecycle job). DefaultExpiryPolicy, ExtendGroupLifeDays, and ReduceGroupLifeDays are quantities with a Unit and a Quantity.

## NOTES

The identity store name is not case-sensitive. If no identity store has that name, the command stops with an error.

## RELATED LINKS

- [Set-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/setgrouplifecycleoptions.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [Renew-Group](/docs/directorymanager/11.2/managementshell/group/renewgroup.md)
- [Expire-Group](/docs/directorymanager/11.2/managementshell/group/expiregroup.md)
