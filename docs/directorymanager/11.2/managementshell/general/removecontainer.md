---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/removecontainer
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-Container
description: "Delete an empty, leaf-level organizational unit from the directory with the Remove-Container cmdlet."
keywords:
  - Remove-Container
  - delete organizational unit
  - leaf container
  - Management Shell
sidebar_position: 90
---

# Remove-Container

## SYNOPSIS

Deletes an organizational unit from the directory.

## SYNTAX

### __AllParameterSets

```
Remove-Container -Identity <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Deletes an organizational unit from the directory. You identify it by its distinguished name.

The command deletes only a leaf-level organizational unit that contains no objects. If the organizational unit contains objects or other organizational units, the command doesn't delete it. It returns a failed status with the reason.

## EXAMPLES

### Example 1: Delete an organizational unit

This command deletes the empty Miscellaneous organizational unit.

```powershell
Remove-Container -Identity "OU=Miscellaneous,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Delete an organizational unit with other credentials

The first command prompts for credentials. The second command uses them with identity store 2 to delete the empty Local Recruiting organizational unit.

```powershell
$credential = Get-Credential
Remove-Container -Identity "OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -Credential

The credentials to run this command under, as a PSCredential object. They take effect only when you also set IdentityStoreId to a value greater than 0. SecurityToken takes precedence if you supply it.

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

The distinguished name of the organizational unit to delete. The command sends the value to the service as you enter it.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DistinguishedName
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IdentityStoreId

The ID of the identity store to authenticate against with the credentials in Credential. It takes effect for sign-in only when you also supply Credential. When you also supply Credential, the command deletes the organizational unit from this identity store.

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

A security token (CustomClaimsPrincipal object) whose context the command runs in.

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

You can pipe a distinguished name to this command, or an object that has an Identity or DistinguishedName property.

## OUTPUTS

### System.String

Text. The command writes a line that begins with Status. On success it contains "Command Executed Successfully". When the service rejects the deletion, it contains "The action is failed!", followed by a line that begins with Message and gives the reason. A partial success contains "The action is succeeded partially!" and a Message line. If the request raises an exception, the command writes an error record.

## NOTES

By default, the command works against the connected identity store. If you supply IdentityStoreId with Credential, it works against that identity store for this command only. If you supply SecurityToken, it works against the identity store of the token for this command only.

This cmdlet requires a valid user management or group management license.

## RELATED LINKS

- [New-Container](/docs/directorymanager/11.2/managementshell/general/newcontainer.md)
