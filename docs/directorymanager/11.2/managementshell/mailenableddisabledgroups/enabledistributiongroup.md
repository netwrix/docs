---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/mailenableddisabledgroups/enabledistributiongroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Enable-DistributionGroup
description: "Mail-enable a distribution group in the directory with the Enable-DistributionGroup cmdlet."
keywords:
  - Enable-DistributionGroup
  - mail-enable group
  - distribution group
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 20
---

# Enable-DistributionGroup

## SYNOPSIS

Mail-enables a distribution group.

## SYNTAX

### __AllParameterSets

```
Enable-DistributionGroup -Identity <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Enable-DistributionGroup mail-enables a distribution group in the directory. Directory Manager uses the messaging provider that is configured for the identity store to make mail changes.

To remove the mail capabilities of a group, use Disable-DistributionGroup.

## EXAMPLES

### Example 1: Mail-enable a group by distinguished name

This example mail-enables the Smart_Training group and then reads its mail attributes.

```powershell
Enable-DistributionGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com"
Get-Group -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -AttributesToLoad "mail","mailNickname"
```

### Example 2: Mail-enable a group with a credential

This example prompts for a user name and password, mail-enables a group in the identity store with ID 2 as that account, and then reads its mail attributes.

```powershell
$credential = Get-Credential
Enable-DistributionGroup -Identity "Smart_Training" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "Smart_Training" -AttributesToLoad "mail","mailNickname" -IdentityStoreId 2 -Credential $credential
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

Specifies the group. Use a distinguished name, GUID (with hyphens), SID, SAM account name, or name. You can also pipe the value to the cmdlet.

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

You can pipe the identity of a group to this cmdlet, either as a value or as an Identity or DistinguishedName property.

## OUTPUTS

### System.String

The cmdlet returns text. On success, the line is the group's common name followed by "Enabled Successfully". If it can't enable the group, for example because the group is already mail-enabled, it returns the common name followed by "Group Cannot Be Enabled", and then a line with the reason. If it can't find the group, it returns "Not a Valid Group". If an unexpected error occurs, the cmdlet writes it as an error record.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required. You need permission to modify the group.

Directory Manager keeps a history for this cmdlet. To view it, go to the History node in the left panel of the Directory Manager portal.

## RELATED LINKS

- [Disable-DistributionGroup](/docs/directorymanager/11.2/managementshell/mailenableddisabledgroups/disabledistributiongroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
