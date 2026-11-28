---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/setsmartgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-SmartGroup
description: "Changes the membership query, include and exclude lists, and other settings of a Smart Group or Password Expiry group."
keywords:
  - Set-SmartGroup
  - modify Smart Group
  - Smart Group query
  - Password Expiry group
  - Management Shell
sidebar_position: 40
---

# Set-SmartGroup

## SYNOPSIS

Changes the settings of a Smart Group or Password Expiry group.

## SYNTAX

### __AllParameterSets

```
Set-SmartGroup [-SearchContainers <string[]>] [-SearchContainersScopeList <string[]>]
 [-ObjectTypes <string[]>] [-LdapFilter <string>] [-IncludeRecipients <string[]>]
 [-ExcludeRecipients <string[]>] [-Storage <string>] [-DataSourceId <string>] [-SystemDSN <string>]
 [-TableOrView <string>] [-DataSourceUserName <string>] [-DataSourcePassword <string>]
 [-FilePath <string>] [-Server <string>] [-Port <int>] [-LDAPSearchContainer <string>]
 [-DataSourceName <string>] [-DataSourceQuery <string>] [-WindowsAuthentication]
 [-EnableUpdate <string>] [-IsPasswordExpirySmartDL] [-ExpirationRange <int>]
 [-DomainExpiration <int>] [-MaximumPasswordAge <int>] [-MinimumPasswordAge <int>]
 [-IncludeDisabledUsers <string>] [-IncludePasswordNeverExpireUsers <string>] [-SendEmail <string>]
 [-EmailTemplatePath <string>] [-Script <string>] [-ScriptFilePath <string>]
 [-PowerTools <ArrayList>] [-KeyMapAD <string>] [-KeyMapDB <string>] [-ExpirationPolicy <int>]
 [-MsExchCoManagedByLink <string[]>] [-IsExpired <string>] [-GroupScope <string>] [-Type <string>]
 [-Prefix <string>] [-SecurityType <string>] [-ManagedBy <string[]>] [-MaxSendSize <int>]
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

Set-SmartGroup overwrites settings of an existing Smart Group or Password Expiry group, and some of its parameters remove values. SearchContainers replaces the stored search containers, and ObjectTypes replaces the stored object types, so any value that you don't list is removed. LdapFilter replaces the query filter. IncludeRecipients and ExcludeRecipients add to the lists. Use Add, Remove, Replace, and Clear to change multivalued values.

Except for IsExpired, the command changes only Smart Groups and Password Expiry groups. It also accepts the parameters that Set-Group uses for general group attributes, ownership, expiration, and messaging. You can't change the attributes of an expired group.

Changing the query doesn't update the membership by itself. To update the membership, use Update-Group.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Add a member to the include list

This example adds the Administrator account to the include list, so it stays a member even if the query does not return it. Then it reads the include list.

```powershell
Set-SmartGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -IncludeRecipients "CN=Administrator,CN=Users,DC=example,DC=com"
Get-SmartGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property IncludeRecipients
```

### Example 2: Change the query in another identity store

This example signs in to identity store 2. It replaces the object types and the LDAP filter so that the query returns mail-enabled objects that are members of the Training group.

```powershell
$credential = Get-Credential
Set-SmartGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -ObjectTypes ExchangeUsers,ExternalUsers,ExternalContacts,EmailGroups -LdapFilter "(memberOf=CN=Training,OU=Recruiting,DC=example,DC=com)" -IdentityStoreId 2 -Credential $credential
Get-SmartGroup -Identity "CN=Smart_Training,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential | Select-Object -Property Criteria
```

### Example 3: Replace entries in the include and exclude lists

This example uses Replace on both lists. In each list, the command removes the first value and adds the remaining values. It replaces JaneDoe with JohnDoe on the include list, and Administrator with TestMailbox on the exclude list.

```powershell
Set-SmartGroup -Identity "CN=SampleSmartGroup,OU=Testit,DC=example,DC=com" -Replace @{Includes = "CN=JaneDoe,CN=Users,DC=example,DC=com","CN=JohnDoe,CN=Users,DC=example,DC=com"; Excludes = "CN=Administrator,CN=Users,DC=example,DC=com","CN=TestMailbox,CN=Users,DC=example,DC=com"}
Get-SmartGroup -Identity "CN=SampleSmartGroup,OU=Testit,DC=example,DC=com" -Resolved | Select-Object -Property IncludeRecipients,ExcludeRecipients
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

Adds values to multivalued attributes. Specify a hashtable in which each key is an attribute and each value is one value or an array of values. Supported keys are AdditionalOwners, ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). Set-SmartGroup also supports Includes (or IncludeRecipients), Excludes (or ExcludeRecipients), and SearchContainers (or StartPaths). When you add search containers and use SearchContainersScopeList, give one scope value for each added container.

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
AcceptedValues: []
HelpMessage: ''
```

### -Clear

Removes all current values of the attributes that you name. Enter the names separated by commas, and don't enclose the whole list in one pair of quotation marks. Supported names are ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AdditionalOwners, AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). Names aren't case-sensitive. Set-SmartGroup also supports Includes and Excludes. You can't clear the search containers.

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

### -DataSourceId

Specifies the numeric ID of an external data source that is defined in Directory Manager. Use it with DataSourceQuery or TableOrView.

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

### -DataSourceName

Specifies the name of a data source.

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

### -DataSourcePassword

Specifies the password for a data source. Do not store the password in plain text in scripts.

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

### -DataSourceQuery

Specifies the query to run against the data source in DataSourceId. If you omit it, specify TableOrView.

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

### -DataSourceUserName

Specifies the user name for a data source.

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

### -DomainExpiration

For a Password Expiry group, sets the password expiration period of the domain, in days.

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

### -EmailTemplatePath

Sets the path of the email template.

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

### -EnableUpdate

Specifies whether membership updates are enabled for the group. Specify True or False. When updates are disabled, Update-Group reports that the update is not enabled.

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

### -ExcludeRecipients

Adds objects to the exclude list. Objects on this list are left out of the membership even if the query returns them. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Excludes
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

### -ExpirationRange

For a Password Expiry group, sets the number of days before password expiry within which users become members.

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

### -FilePath

Specifies the path of a data source file.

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
- Domain Local
- Global Group
- Universal Group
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
AcceptedValues: []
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
AcceptedValues: []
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

Specifies the Smart Group or Password Expiry group to change. Use a distinguished name, GUID, SID, SAM account name, or name. Specify one group, and specify this parameter or pipe its value every time you run the cmdlet.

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

### -IncludeDisabledUsers

For a Password Expiry group, specifies whether disabled users can be members. Specify True or False.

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

### -IncludePasswordNeverExpireUsers

For a Password Expiry group, specifies whether users whose passwords never expire can be members. Specify True or False.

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

### -IncludeRecipients

Adds objects to the include list. Members on this list belong to the group even if the query does not return them. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Includes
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
AcceptedValues: []
HelpMessage: ''
```

### -IsPasswordExpirySmartDL

Identifies the group as a Password Expiry group.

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

### -KeyMapAD

Sets the directory key attribute that matches data source records to directory objects.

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

### -KeyMapDB

Sets the data source key field that matches data source records to directory objects.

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

### -LdapFilter

Replaces the LDAP filter of the membership query, such as (department=Support).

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

### -LDAPSearchContainer

Specifies an LDAP search container.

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

### -MaximumPasswordAge

Specifies a maximum password age.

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

### -MinimumPasswordAge

Specifies a minimum password age.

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
AcceptedValues: []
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

### -ObjectTypes

Replaces the types of objects that the query returns. Accepted values are ExchangeUsers, ExternalUsers, ExternalContacts, EmailGroups, EmailPublicFolders, Users, Contacts, Groups, Workstations, Servers, DomainControllers, GCServers, EmailQueryGroups, DomainLocalSecurityGroups, DomainLocalDistributionGroups, GlobalSecurityGroups, GlobalDistributionGroups, UniversalSecurityGroups, UniversalDistributionGroups, and None. None selects a broad set of types. You can't mix types from these three sets: (1) ExchangeUsers, ExternalUsers, ExternalContacts, EmailGroups, and EmailPublicFolders; (2) Users, Contacts, and Groups; (3) Workstations, Servers, and DomainControllers. Values are case-sensitive.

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

### -Port

Specifies a port number.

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

### -PowerTools

Specifies the references that the command uses when it compiles the script.

```yaml
Type: System.Collections.ArrayList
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

Removes specific values from multivalued attributes. Specify a hashtable that uses the same keys as Add. For the AdditionalOwners key, the value * removes all additional owners. Set-SmartGroup also supports the Includes, Excludes, and SearchContainers keys.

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

Replaces specific values of multivalued attributes. Specify a hashtable that uses the same keys as Add. For each key, the first value is the existing value to remove, and the remaining values are added in its place. For the AdditionalOwners key, one value alone removes that owner. A first value of * stands for all additional owners: the values that follow replace them, and * alone removes them all. To make several additional owner replacements, specify an array of arrays. For example: `@{AdditionalOwners = @("OldOwner1","NewOwner1"), @("OldOwner2","NewOwner2")}`. Set-SmartGroup also supports the Includes, Excludes, and SearchContainers keys.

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
AcceptedValues: []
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
AcceptedValues: []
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

### -Script

Sets the script of the group. The command compiles the script first. If it doesn't compile, the command shows the errors and doesn't save the script.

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

### -ScriptFilePath

Reads the script from a file. The file must exist.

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

### -SearchContainers

Replaces the containers that the membership query searches. Specify the distinguished names of the containers. Containers that you don't list are removed.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- StartPaths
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

### -SearchContainersScopeList

Sets the search scope for the containers, in the same order. Specify 1 to search only the container, or 2 to also search its subcontainers. With SearchContainers, the default is 2. If you use this parameter, give one value for each container.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- StartPathsScope
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- '1'
- '2'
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
- Private
- Semi_Private
- Public
HelpMessage: ''
```

### -SendEmail

Sets whether the group sends email notifications. Specify True or False.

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
AcceptedValues: []
HelpMessage: ''
```

### -Server

Specifies a server name.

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

### -Storage

Sets the mailbox store filter of the query. Specify the name of a mailbox store, or an asterisk for all stores.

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

### -SystemDSN

Specifies a system data source name (DSN).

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

### -TableOrView

Specifies the table or view of the data source in DataSourceId. The command builds a default query from it when you omit DataSourceQuery.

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
- Security
- Distribution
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
AcceptedValues: []
HelpMessage: ''
```

### -WindowsAuthentication

Specifies Windows authentication for a data source.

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

Returns status messages, such as the result of the update. If the change starts a workflow, the messages say that the request was triggered. If the target is not a Smart Group or Password Expiry group, the message says that it is not a valid Smart Group. If there is nothing to change, the message says that no group attribute will be updated. Expire and renew operations also return text.

### System.Collections.Generic.List[Imanami.Groups.Management.Common.AttributeList+Group]

After successful updates, the command writes the text Successfully processed groups: followed by one list of the updated groups.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md)
- [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [ConvertTo-StaticGroup](/docs/directorymanager/11.2/managementshell/smartgroup/converttostaticgroup.md)
