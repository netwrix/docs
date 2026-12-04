---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/membership/removegroupmember
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-GroupMember
description: "Removes a member from a group immediately, or records a temporary removal with a start date and an end date."
keywords:
  - Remove-GroupMember
  - remove group member
  - group membership
  - temporary removal
  - Directory Manager PowerShell
sidebar_position: 40
---

# Remove-GroupMember

## SYNOPSIS

Removes a member from a group.

## SYNTAX

### __AllParameterSets

```
Remove-GroupMember -GroupIdentity <string> -Identity <string> [-Type <string>]
 [-StartDate <datetime>] [-EndDate <datetime>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-GroupMember removes a member from a group, which changes the group membership. Specify the group with GroupIdentity and the member with Identity.

If you omit Type, the command removes the member immediately, and it doesn't use StartDate or EndDate. To schedule a temporary removal, specify Type together with StartDate and EndDate. If the start date is in the future, the removal is pending until that date. Otherwise, the removal takes effect as a temporary removal. The command saves only the date part of StartDate and EndDate.

The command first checks that the object is a member of the group. If it isn't, the command returns a message and changes nothing. To remove several members, pipe their identities to the command.

## EXAMPLES

### Example 1: Remove a member immediately

This example removes a user from the Event Management group and then lists the remaining members.

```powershell
Remove-GroupMember -GroupIdentity "CN=Event Management,OU=Recruiting,DC=example,DC=com" -Identity "CN=Brian Regan,OU=Users,DC=example,DC=com"
Get-GroupMember -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Remove several members through the pipeline

This example pipes the distinguished names of two members to the command and then lists the remaining members.

```powershell
"CN=Brian Regan,OU=Users,DC=example,DC=com","CN=Sonia Iqbal,OU=Users,DC=example,DC=com" | Remove-GroupMember -GroupIdentity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
Get-GroupMember -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
```

### Example 3: Remove a member temporarily

This example sets a temporary removal that starts tomorrow and ends a week later.

```powershell
$start = (Get-Date).AddDays(1)
$end = (Get-Date).AddDays(8)
Remove-GroupMember -GroupIdentity "CN=Event Management,OU=Recruiting,DC=example,DC=com" -Identity "CN=Brian Regan,OU=Users,DC=example,DC=com" -Type "Temporary Removed" -StartDate $start -EndDate $end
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

### -EndDate

Specifies the end date of a temporary removal. It's required when you specify Type, and it must be later than StartDate.

```yaml
Type: System.DateTime
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

### -GroupIdentity

Specifies the group to remove the member from. Use a distinguished name, GUID, SID, SAM account name, or name.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Identity

Specifies the member to remove. Use a distinguished name, GUID, SID, SAM account name, or name. A display name that differs from the name doesn't identify the member.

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

### -StartDate

Specifies the start date of a temporary removal. It's required when you specify Type. If you specify a past date and time, the command uses the current date and time.

```yaml
Type: System.DateTime
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

### -Type

Specifies a temporary removal. Valid values are Removal Pending and Temporary Removed. Both require StartDate and EndDate, and the start date determines whether the removal is pending or in effect. Omit this parameter to remove the member immediately. Any other value causes an error.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Removal Pending'
- 'Temporary Removed'
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe a string to Identity.

### System.Management.Automation.PSObject

You can pipe objects that have GroupIdentity, Identity, Type, StartDate, and EndDate properties. These parameters accept pipeline input by property name.

## OUTPUTS

### System.String

The command returns text. After it sends the change, it returns a line that begins with Status, and also a line that begins with Message if the service returns an error message. It returns a text message instead when the object isn't a member of the group, when a temporary removal lacks a date, when the end date isn't later than the start date, or when an error occurs.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Add-GroupMember](/docs/directorymanager/11.2/managementshell/membership/addgroupmember.md)
- [Get-GroupMember](/docs/directorymanager/11.2/managementshell/membership/getgroupmember.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
