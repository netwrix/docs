---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/membership/addgroupmember
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Add-GroupMember
description: "Add a user, contact, or group to the perpetual or temporary membership of a group with the Add-GroupMember cmdlet."
keywords:
  - Add-GroupMember
  - add group members
  - perpetual membership
  - temporary membership
  - Management Shell
sidebar_position: 10
---

# Add-GroupMember

## SYNOPSIS

Adds an object to the perpetual or temporary membership of a group.

## SYNTAX

### __AllParameterSets

```
Add-GroupMember -GroupIdentity <string> -Identity <string> [-Type <string>] [-StartDate <datetime>]
 [-EndDate <datetime>] [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Add-GroupMember adds an object to the membership of a group. If the object is already a member, the cmdlet updates that membership with the type and dates in your command. If you omit Type, the cmdlet sends the membership as perpetual, even for an existing member.

Directory Manager supports perpetual and temporary membership. For temporary membership, you specify a start date and an end date. The cmdlet sends the dates without the time of day.

Each run takes one member in Identity. To add several members, pipe their identities to the cmdlet.

Don't use this cmdlet to change the membership of a Smart Group or Dynasty. Directory Manager discards your changes the next time it updates the group.

## EXAMPLES

### Example 1: Add a perpetual member

This example adds the user Brian Regan to the Event Management group and lists the members of the group.

```powershell
Add-GroupMember -GroupIdentity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -Identity "CN=Brian Regan,CN=Users,DC=example,DC=com"
Get-GroupMember -Identity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Add a temporary member

This example adds a user as a temporary member from today until seven days from today, and lists the members of the group. The list shows that the user is a member.

```powershell
Add-GroupMember -GroupIdentity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -Identity "CN=Brian Regan,CN=Users,DC=example,DC=com" -Type "Temporary Member" -StartDate (Get-Date) -EndDate (Get-Date).AddDays(7)
Get-GroupMember -Identity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com"
```

### Example 3: Add all users from a container

This example gets the objects of the user object class in the Local Recruiting container and its subcontainers (up to 1,000 by default), adds each one to the group by distinguished name, and lists the members. In Active Directory, this class also includes computer objects.

```powershell
Get-Object -SearchContainer "OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -ObjectType "User" | ForEach-Object { Add-GroupMember -GroupIdentity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -Identity $_.DistinguishedName }
Get-GroupMember -Identity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com"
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

Specifies when a temporary membership ends. Takes a date value, such as (Get-Date).AddDays(7). Required for Temporary Member and Addition Pending, and must be later than the start date. Not used for perpetual membership.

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

Specifies the group to add the member to. Use a distinguished name, GUID, SID, SAM account name, or name. User principal names aren't accepted.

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

Specifies the object to add, such as a user, contact, or group. Use a distinguished name, GUID, SID, SAM account name, or name. Display names that differ from these values and user principal names aren't accepted. Specify one object, or pipe several identities.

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

Specifies when a temporary membership starts. Takes a date value, such as (Get-Date).AddDays(7). Required for Temporary Member and Addition Pending. If the value is in the past, the cmdlet uses the current date and time. Not used for perpetual membership.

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

Specifies the membership type: Perpetual, Temporary Member, or Addition Pending. The value isn't case-sensitive. Put values that contain a space in quotation marks. If you omit this parameter, the membership is perpetual. Temporary Member and Addition Pending require StartDate and EndDate and are handled the same way: if the start date is in the future, the addition is pending; otherwise, the temporary membership starts now.

```yaml
Type: System.String
DefaultValue: 'Perpetual'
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
- 'Perpetual'
- 'Temporary Member'
- 'Addition Pending'
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe identities to the Identity parameter, as values or as an Identity or DistinguishedName property. GroupIdentity and Type accept values from a pipeline object property.

### System.DateTime

StartDate and EndDate accept values from a pipeline object property.

## OUTPUTS

### System.String

The cmdlet returns text. A line that starts with Status reports the result, such as "Command Executed Successfully". If the addition fails or succeeds only partially, a line that starts with Message can give the reason. If the group or object isn't found, the cmdlet returns a line that ends with "does not exist". It also returns a message when a required date is missing or the end date isn't later than the start date.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

Directory Manager keeps a history for this cmdlet. To view it, go to the History node in the left panel of the Directory Manager portal.

## RELATED LINKS

- [Get-GroupMember](/docs/directorymanager/11.2/managementshell/membership/getgroupmember.md)
- [Remove-GroupMember](/docs/directorymanager/11.2/managementshell/membership/removegroupmember.md)
- [Get-Object](/docs/directorymanager/11.2/managementshell/membership/getobject.md)
