---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/invokereplication
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Invoke-Replication
description: "Starts replication, deleted objects replication, or a restore of extension data for one identity store or all identity stores."
keywords:
  - Invoke-Replication
  - start replication
  - deleted objects replication
  - restore replication
  - Directory Manager PowerShell
sidebar_position: 70
---

# Invoke-Replication

## SYNOPSIS

Starts the replication process for one identity store or for all identity stores.

## SYNTAX

### __AllParameterSets

```
Invoke-Replication [-IdentityStoreId <int>] [-DeletedObjects] [-RestoreReplication]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Invoke-Replication starts a replication operation in Directory Manager. It runs for the identity store that you specify with IdentityStoreId. If you omit IdentityStoreId or specify 0, it runs for all identity stores.

By default, the command starts replication. With DeletedObjects, it starts replication of deleted objects. With RestoreReplication, it starts a restore of the identity store extension data. You can't use both switches in the same command.

The command starts the operation and returns a status message. It doesn't wait for the operation to finish. If a replication is already in progress, the command doesn't start another one.

## EXAMPLES

### Example 1: Replicate all identity stores

This example starts replication for all identity stores.

```powershell
Invoke-Replication
```

### Example 2: Replicate one identity store

This example starts replication for the identity store with ID 2.

```powershell
Invoke-Replication -IdentityStoreId 2
```

### Example 3: Replicate deleted objects

This example starts replication of deleted objects for the identity store with ID 2.

```powershell
Invoke-Replication -IdentityStoreId 2 -DeletedObjects
```

## PARAMETERS

### -Credential

Specifies a user account for the command. To create the value, use Get-Credential.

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

### -DeletedObjects

Starts replication of deleted objects. Don't use it with RestoreReplication.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### -IdentityStoreId

Specifies the ID of the identity store to run the operation for. If you omit this parameter or specify 0, the operation runs for all identity stores.

```yaml
Type: System.Int32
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

### -RestoreReplication

Starts a restore of the identity store extension data. Don't use it with DeletedObjects.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### -SecurityToken

Specifies a security token, as a CustomClaimsPrincipal object, under which the command runs.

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

### System.Int32

You can pipe the identity store ID to IdentityStoreId.

### System.Management.Automation.SwitchParameter

DeletedObjects and RestoreReplication accept pipeline input.

## OUTPUTS

### System.String

A status message as text, such as "Replication is started." or "Replication Service is in progress." If the identity store ID isn't found, the message is "IdentityStore doesnot found." If you use both switches, the message is "Select atleast one switch at a time." Other failures can be reported as errors.

## NOTES

The command requires a valid Directory Manager license.

## RELATED LINKS

- [Get-ReplicationStatus](/docs/directorymanager/11.2/managementshell/general/getreplicationstatus.md)
- [Get-LastReplicationRunTime](/docs/directorymanager/11.2/managementshell/general/getlastreplicationruntime.md)
