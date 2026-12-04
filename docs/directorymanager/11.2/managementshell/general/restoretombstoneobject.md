---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/restoretombstoneobject
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Restore-TombstoneObject
description: "Restores a deleted group from its tombstone object in the connected identity store."
keywords:
  - Restore-TombstoneObject
  - tombstone object
  - restore deleted group
  - unmanaged group
  - Directory Manager PowerShell
sidebar_position: 100
---

# Restore-TombstoneObject

## SYNOPSIS

Restores a deleted group in the connected identity store.

## SYNTAX

### __AllParameterSets

```
Restore-TombstoneObject [-Identity] <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Restore-TombstoneObject restores a deleted group, which changes the group in the identity store. For a tombstone object, the command restores the group to its original container as an unmanaged group, with its supported attributes. If the parent container was also deleted, the command reinstates the container.

If the object that the command finds is marked as deleted by Directory Manager but isn't a directory tombstone object, the command renews it instead.

If the command finds no matching deleted object, it returns the text "No TombStone Identity Found". To find the GUID of a deleted object, use Get-TombstoneObject.

## EXAMPLES

### Example 1: Restore a deleted group by GUID

This example restores a deleted group by its GUID and then reads the restored group. The Get-Group line uses the hyphenated form of the same GUID.

```powershell
Restore-TombstoneObject -Identity "3f2b8c1e5d474a9b9c0e7a1d2e6f4b83"
Get-Group -Identity "3f2b8c1e-5d47-4a9b-9c0e-7a1d2e6f4b83" | Select-Object -Property DistinguishedName,DisplayName
```

### Example 2: Restore a group from the pipeline

This example pipes the GUID of a deleted group to the command and then reads the restored group. The Get-Group line uses the hyphenated form of the same GUID.

```powershell
"9a6d4c201b8e4f53a7c90e2d5b814f6a" | Restore-TombstoneObject
Get-Group -Identity "9a6d4c20-1b8e-4f53-a7c9-0e2d5b814f6a" | Select-Object -Property DistinguishedName,DisplayName
```

## PARAMETERS

### -Credential

Specifies the user account to run the command as. Use it together with IdentityStoreId. To create the value, use Get-Credential.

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

### -Identity

Specifies the deleted object to restore, for example by GUID. The directory changes the distinguished name of a tombstone object, so the GUID is a dependable choice.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ObjectGuid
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

### -IdentityStoreId

Specifies the ID of the identity store to sign in to with the account in Credential. Use it together with Credential.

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

### System.String

You can pipe a value to Identity. Identity also accepts pipeline input by property name, including the alias ObjectGuid.

## OUTPUTS

### System.String

A restore returns text that contains "Status   ::" and the result, such as Command Executed Successfully, possibly followed by a separate "Message  ::" string. A renew returns "Status   ::" and the status value, preceded by a "Message  ::" string when the renewal doesn't succeed. The command returns "No TombStone Identity Found" when nothing matches, or an error message.

## NOTES

You must connect to an identity store before you run this cmdlet. The command requires a valid Group Management license.

## RELATED LINKS

- [Get-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/gettombstoneobject.md)
