---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/newcontainer
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-Container
description: "Create one or more organizational units in the directory with the New-Container cmdlet."
keywords:
  - New-Container
  - create organizational unit
  - nested OUs
  - Management Shell
sidebar_position: 80
---

# New-Container

## SYNOPSIS

Creates organizational units in the directory.

## SYNTAX

### __AllParameterSets

```
New-Container -ContainerName <string[]> -OrganizationalUnit <string> [-AccidentalDeletion]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Creates one or more organizational units under a parent that you specify. The command creates one organizational unit for each name in ContainerName and writes a status message for each.

To create nested organizational units, run the command again and set OrganizationalUnit to the distinguished name of the organizational unit that you created.

With AccidentalDeletion, the command also adds an access rule to each new organizational unit that denies the Delete right to Everyone.

## EXAMPLES

### Example 1: Create an organizational unit

This command creates the Recruiting organizational unit at the root of the example.com domain.

```powershell
New-Container -ContainerName "Recruiting" -OrganizationalUnit "DC=example,DC=com"
```

### Example 2: Create two organizational units with the deny Delete rule

This command creates two organizational units inside Recruiting and adds the access rule that denies the Delete right to Everyone on each one.

```powershell
New-Container -ContainerName "Interns","Contractors" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -AccidentalDeletion
```

### Example 3: Create an organizational unit with other credentials

The first command prompts for credentials. The second command uses them with identity store 2 to create the Local Recruiting organizational unit.

```powershell
$credential = Get-Credential
New-Container -ContainerName "Local Recruiting" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -AccidentalDeletion

Adds an access rule to each new organizational unit that denies the Delete right to Everyone, as protection against accidental deletion.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases:
- accidentaldelete
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ContainerName

The names of the organizational units to create, without the OU= prefix. Separate multiple names with commas.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Multiobjectname
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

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

### -IdentityStoreId

The ID of the identity store to authenticate against with the credentials in Credential. It takes effect for sign-in only when you also supply Credential. When you also supply Credential, the command creates the organizational unit in this identity store.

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

### -OrganizationalUnit

The distinguished name of the parent under which the command creates the organizational units, for example OU=Recruiting,DC=example,DC=com.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- parentcontainer
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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

### System.String[]

You can pipe objects that have a ContainerName property. The value binds by property name.

### System.String

You can pipe objects that have an OrganizationalUnit property. The value binds by property name.

### System.Management.Automation.SwitchParameter

You can pipe objects that have an AccidentalDeletion property. The value binds by property name.

## OUTPUTS

### System.String

Text, not directory objects. For each organizational unit that the command creates, it writes a line that contains the name and "Created Successfully". If the service doesn't report success, it writes a line that contains the name and "Cannot be created", followed by a line with the reason. If the request raises an exception, the command writes the exception message.

## NOTES

By default, the command works against the connected identity store. If you supply IdentityStoreId with Credential, it works against that identity store for this command only. If you supply SecurityToken, it works against the identity store of the token for this command only.

This cmdlet requires a valid user management or group management license.

## RELATED LINKS

- [Remove-Container](/docs/directorymanager/11.2/managementshell/general/removecontainer.md)
