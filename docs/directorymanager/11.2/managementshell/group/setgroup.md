---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/setgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Group
description: "Changes the attributes, ownership, expiration, and messaging settings of an existing group."
keywords:
  - Set-Group
  - modify group
  - group expiration policy
  - additional owners
  - Directory Manager PowerShell
sidebar_position: 80
---

# Set-Group

## SYNOPSIS

Changes the attributes and settings of an existing group.

## SYNTAX

### __AllParameterSets

```
Set-Group [-ExtendGroupLife] [-ExpirationPolicy <int>] [-MsExchCoManagedByLink <string[]>]
 [-IsExpired <string>] [-GroupScope <string>] [-Type <string>] [-Prefix <string>]
 [-SecurityType <string>] [-ManagedBy <string[]>] [-MaxSendSize <int>]
 [-AcceptMessagesOnlyFrom <string[]>] [-RejectMessagesFrom <string[]>]
 [-AcceptMessagesOnlyFromGroups <string[]>] [-RejectMessagesFromGroup <string[]>]
 [-AdditionalOwners <string[]>] [-NotifyOptOutAdditionalOwners <string[]>]
 [-ExpansionServer <string>] [-BypassOwnersPolicy <string>] [-MsExchRequireAuthToSendTo <string>]
 [-HiddenFromAddressListEnabled <string>] [-SendOofMessageToOriginatorEnabled <string>]
 [-HideMembershipFromAddressListEnabled <string>] [-ReportToManagerEnabled <string>]
 [-ReportToOriginatorEnabled <string>] [-UpdateMembershipByManagerEnabled <string>]
 [-ResetQuickFilter] [-Add <hashtable[]>] [-Remove <hashtable[]>] [-Replace <hashtable[]>]
 [-Clear <string[]>] [-Identity <string>] [-Department <string>] [-Company <string>]
 [-Assistant <string>] [-HomePage <string>] [-Alias <string>] [-EmailAddress <string>]
 [-Description <string>] [-Notes <string>] [-AdministrativeNotes <string>] [-DisplayName <string>]
 [-SimpleDisplayName <string>] [-CustomAttribute1 <string>] [-CustomAttribute2 <string>]
 [-CustomAttribute3 <string>] [-CustomAttribute4 <string>] [-CustomAttribute5 <string>]
 [-CustomAttribute6 <string>] [-CustomAttribute7 <string>] [-CustomAttribute8 <string>]
 [-CustomAttribute9 <string>] [-CustomAttribute10 <string>] [-CustomAttribute11 <string>]
 [-CustomAttribute12 <string>] [-CustomAttribute13 <string>] [-CustomAttribute14 <string>]
 [-CustomAttribute15 <string>] [-Delimiter <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Set-Group overwrites values on an existing group in the identity store, and some of its parameters remove values. You can change general attributes, the manager and additional owners, the group type and scope, the security type, the expiration policy, and messaging settings. You can also expire or renew a group.

Use Set-Group for unmanaged groups, and for the attributes of a Smart Group that are native group attributes in the directory. To change settings that are specific to Smart Groups, use Set-SmartGroup.

To work with multivalued attributes, use Add, Remove, Replace, and Clear. The AdditionalOwners parameter and the parameters that accept or reject messages add to the current values. You can't use the command to change the attributes of an expired group.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Set the expiration policy and manager

This example sets a 60-day expiration policy on the Training group, assigns a manager, and then reads back the values.

```powershell
Set-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -ExpirationPolicy 60 -ManagedBy "CN=John Smith,CN=Users,DC=example,DC=com"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property ManagedBy,ExpirationPolicy,ExpirationDate
```

### Example 2: Add and remove additional owners

This example removes one additional owner, adds two others, excludes one of the new owners from notifications, and then reads back the list.

```powershell
Set-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Remove @{AdditionalOwners = "KillenEdward"} -Add @{AdditionalOwners = "RobinSoto","MeganFox"} -NotifyOptOutAdditionalOwners "RobinSoto"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property AdditionalOwner
```

### Example 3: Clear all additional owners

This example removes every additional owner from the Training group and then reads back the list.

```powershell
Set-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Clear AdditionalOwners
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property AdditionalOwner
```

## PARAMETERS

### -AcceptMessagesOnlyFrom

Adds users or contacts to the list of senders that the group accepts messages from. Specify each one by distinguished name, GUID, or SAM account name. The same object can't be on both the accept list and the reject list. Applies to distribution groups.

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

### -AcceptMessagesOnlyFromGroups

Adds groups to the list of groups whose messages the group accepts. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups.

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

### -Add

Adds values to multivalued attributes. Specify a hashtable in which each key is an attribute and each value is one value or an array of values. Supported keys are AdditionalOwners, ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems).

```yaml
Type: System.Collections.Hashtable[]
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

### -AdditionalOwners

Adds additional owners to the group. Specify each one by distinguished name, GUID, or SAM account name. The primary owner of the group can't also be an additional owner.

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

### -AdministrativeNotes

Sets notes that help you maintain or administer the group (the adminDescription attribute).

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Alias

Sets the Exchange alias of the group. The command validates the value against the alias rules of the Exchange messaging system.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Assistant

Sets the assistant attribute. Specify the distinguished name or GUID of a user or contact.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -BypassOwnersPolicy

Bypasses the configured owner requirements, such as the primary owner and the minimum number of additional owners. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -Clear

Removes all current values of the attributes that you name. Enter the names separated by commas, and don't enclose the whole list in one pair of quotation marks. Supported names are ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AdditionalOwners, AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). Names aren't case-sensitive.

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

### -Company

Sets the company of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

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

### -CustomAttribute1

Sets the extensionAttribute1 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute10

Sets the extensionAttribute10 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute11

Sets the extensionAttribute11 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute12

Sets the extensionAttribute12 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute13

Sets the extensionAttribute13 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute14

Sets the extensionAttribute14 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute15

Sets the extensionAttribute15 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute2

Sets the extensionAttribute2 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute3

Sets the extensionAttribute3 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute4

Sets the extensionAttribute4 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute5

Sets the extensionAttribute5 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute6

Sets the extensionAttribute6 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute7

Sets the extensionAttribute7 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute8

Sets the extensionAttribute8 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -CustomAttribute9

Sets the extensionAttribute9 attribute of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Delimiter

Accepts a string value. This parameter accepts pipeline input by property name.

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
AcceptedValues: []
HelpMessage: ''
```

### -Department

Sets the department of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Description

Sets the description of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DisplayName

Sets the display name of the group. The value can't begin or end with a space.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -EmailAddress

Sets the email address of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ExpansionServer

Sets the Exchange expansion server, which expands the distribution list and creates a message for each member.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ExpirationPolicy

Sets the expiration policy of the group, in days. The Directory Manager policies are 0 (never expire), 30, 60, 90, 120, 180, and 365. For a value other than 0, the command also sets the expiration date to that many days from today.

```yaml
Type: System.Int32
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

### -ExtendGroupLife

Extends the life of the group according to the value of ExpirationPolicy.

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

### -GroupScope

Sets the group scope. Specify Domain Local, Global Group, or Universal Group. If you omit Type, the group keeps its current type.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- grpscope
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Domain Local'
- 'Global Group'
- 'Universal Group'
HelpMessage: ''
```

### -HiddenFromAddressListEnabled

Specifies whether the group is hidden from Exchange address lists. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -HideMembershipFromAddressListEnabled

Specifies whether the group membership is hidden in the Outlook address book. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -HomePage

Sets the home page of the group (the wWWHomePage attribute).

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Identity

Specifies the group to change. Use a distinguished name, GUID, SID, SAM account name, or name. Specify one group, and specify this parameter or pipe its value every time you run the cmdlet.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- distinguishedName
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

### -IsExpired

Specify True to expire the group or False to renew an expired group. A group needs an expiration policy before you can expire it.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -ManagedBy

Sets the primary owner (manager) of the group and replaces the current value. Specify the owner by distinguished name, GUID, or SAM account name. To remove the manager, use Clear with ManagedBy (Active Directory) or Owners (Microsoft Entra ID).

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

### -MaxSendSize

Sets the maximum email message size for the group, in kilobytes (the delivery content length limit). Specify 0 to remove the limit. Applies to distribution groups.

```yaml
Type: System.Int32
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

### -MsExchCoManagedByLink

Specifies users as Exchange additional owners of the group. Specify each one by distinguished name, GUID, or SAM account name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Exchange2010AdditionalOwners
- Exchange2013AdditionalOwners
- ExchangeAdditionalOwners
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

### -MsExchRequireAuthToSendTo

Specifies whether senders must be authenticated to send messages to the group. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -Notes

Sets the notes of the group (the info attribute).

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NotifyOptOutAdditionalOwners

Specifies which of the additional owners that you add in the same command don't receive expiry, deletion, and renewal notifications. Use it with AdditionalOwners, Add, or Replace. Specify each one by distinguished name, GUID, or SAM account name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DonotNotifyAdditionalOwners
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

### -Prefix

Specifies a group name prefix. The command shortens a value that exceeds the maximum prefix length.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -RejectMessagesFrom

Adds users or contacts to the list of senders that the group rejects messages from. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups.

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

### -RejectMessagesFromGroup

Adds groups to the list of groups whose messages the group rejects. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups. In the Add, Remove, Replace, and Clear parameters, the name for this list is RejectMessagesFromGroups.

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

### -Remove

Removes specific values from multivalued attributes. Specify a hashtable that uses the same keys as Add. For the AdditionalOwners key, the value * removes all additional owners.

```yaml
Type: System.Collections.Hashtable[]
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

### -Replace

Replaces specific values of multivalued attributes. Specify a hashtable that uses the same keys as Add. For each key, the first value is the existing value to remove, and the remaining values are added in its place. For the AdditionalOwners key, one value alone removes that owner. A first value of * stands for all additional owners: the values that follow replace them, and * alone removes them all. To make several additional owner replacements, specify an array of arrays. For example: `@{AdditionalOwners = @("OldOwner1","NewOwner1"), @("OldOwner2","NewOwner2")}`.

```yaml
Type: System.Collections.Hashtable[]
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

### -ReportToManagerEnabled

Specifies whether delivery reports go to the group manager. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -ReportToOriginatorEnabled

Specifies whether delivery reports go to the sender of the message. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -ResetQuickFilter

Sets the quick filter value of the group (imsgquickfilter) to 2. Use it to correct groups that were upgraded from versions earlier than 10.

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

### -SecurityType

Sets the Directory Manager security type of the group. Specify Private, Semi_Private, or Public.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- groupSecurityType
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Private'
- 'Semi_Private'
- 'Public'
HelpMessage: ''
```

### -SendOofMessageToOriginatorEnabled

Specifies whether the sender of a message to the group receives out-of-office replies. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### -SimpleDisplayName

Sets the simple (printable) display name of the group.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Type

Sets the group type. Specify Security or Distribution. If you omit GroupScope, the group keeps its current scope.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- groupType
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Security'
- 'Distribution'
HelpMessage: ''
```

### -UpdateMembershipByManagerEnabled

Specifies whether the group manager can update the membership list. Specify True or False.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'True'
- 'False'
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe a group identity string to Identity. By property name, Identity binds from an Identity or distinguishedName property, and Delimiter binds from a Delimiter property.

## OUTPUTS

### System.String

Status messages, such as the result of the update. If the change starts a workflow, the messages say that the request was triggered. Expire and renew operations also return text.

### System.Dynamic.ExpandoObject

After a successful attribute update, the command returns the updated group.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

If the group lifecycle settings of the identity store exclude the container of the group, you can't change its expiration policy or expire it.

## RELATED LINKS

- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md)
- [Expire-Group](/docs/directorymanager/11.2/managementshell/group/expiregroup.md)
- [Renew-Group](/docs/directorymanager/11.2/managementshell/group/renewgroup.md)
- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
