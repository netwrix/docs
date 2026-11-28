---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/dynasty/newdynasty
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-Dynasty
description: "Creates a Dynasty that builds child Smart Groups from group-by attributes or from a manager hierarchy."
keywords:
  - New-Dynasty
  - create Dynasty
  - Managerial Dynasty
  - Smart Group
  - Directory Manager PowerShell
sidebar_position: 10
---

# New-Dynasty

## SYNOPSIS

Creates a Dynasty in the identity store.

## SYNTAX

### DefaultDynasty (Default)

```
New-Dynasty -GroupBy <string[]> -SamAccountName <string> -Name <string> -OrganizationalUnit <string>
 -GroupScope <string> -Type <string> -SecurityType <string> [-ManagerialAttributes <string[]>]
 [-ChildContainer <string[]>] [-Filters <string[]>] [-Separator <string[]>]
 [-DynastyInheritance <bool>] [-SearchContainers <string[]>] [-SearchContainersScopeList <string[]>]
 [-ObjectTypes <string[]>] [-LdapFilter <string>] [-IncludeRecipients <string[]>]
 [-ExcludeRecipients <string[]>] [-Storage <string>] [-DataSourceId <string>] [-SystemDSN <string>]
 [-WindowsAuthentication] [-TableorView <string>] [-DataSourceUserName <string>]
 [-DataSourcePassword <string>] [-Server <string>] [-Port <int>] [-LDAPSearchContainer <string>]
 [-DataSourceName <string>] [-DataSourceConnection <string>] [-DataSourceQuery <string>]
 [-KeyMapDB <string>] [-KeyMapAD <string>] [-WindowsAthentication] [-IsPasswordExpiryGroup]
 [-DomainExpiration <int>] [-ExpirationRange <int>] [-IncludeDisabledUsers <string>]
 [-SendPasswordExpiryEmail <string>] [-IncludePasswordNeverExpireUsers <string>] [-Script <string>]
 [-ScriptFilePath <string>] [-Sun_Container <string>] [-GroupAlias <string>] [-ManagedBy <string[]>]
 [-DisplayName <string>] [-MailEnabled <string>] [-Description <string>]
 [-AdditionalOwners <string[]>] [-NotifyOptOutAdditionalOwners <string[]>] [-Members <string[]>]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

### ManagerialDynasty

```
New-Dynasty -TopManager <string> -SamAccountName <string> -Name <string>
 -OrganizationalUnit <string> -GroupScope <string> -Type <string> -SecurityType <string>
 [-ChildContainer <string[]>] [-Filters <string[]>] [-Separator <string[]>]
 [-ExcludeNestedLists <string>] [-CreateFlatManagerialList <string>]
 [-IncludeManagerAsMember <string>] [-SetManagerAsOwner <string>] [-DynastyInheritance <bool>]
 [-SearchContainers <string[]>] [-SearchContainersScopeList <string[]>] [-ObjectTypes <string[]>]
 [-LdapFilter <string>] [-IncludeRecipients <string[]>] [-ExcludeRecipients <string[]>]
 [-Storage <string>] [-DataSourceId <string>] [-SystemDSN <string>] [-WindowsAuthentication]
 [-TableorView <string>] [-DataSourceUserName <string>] [-DataSourcePassword <string>]
 [-Server <string>] [-Port <int>] [-LDAPSearchContainer <string>] [-DataSourceName <string>]
 [-DataSourceConnection <string>] [-DataSourceQuery <string>] [-KeyMapDB <string>]
 [-KeyMapAD <string>] [-WindowsAthentication] [-IsPasswordExpiryGroup] [-DomainExpiration <int>]
 [-ExpirationRange <int>] [-IncludeDisabledUsers <string>] [-SendPasswordExpiryEmail <string>]
 [-IncludePasswordNeverExpireUsers <string>] [-Script <string>] [-ScriptFilePath <string>]
 [-Sun_Container <string>] [-GroupAlias <string>] [-ManagedBy <string[]>] [-DisplayName <string>]
 [-MailEnabled <string>] [-Description <string>] [-AdditionalOwners <string[]>]
 [-NotifyOptOutAdditionalOwners <string[]>] [-Members <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

New-Dynasty creates a Dynasty, which is a Smart Group that creates and maintains child Smart Groups. The command has two parameter sets:

- With GroupBy, the Dynasty divides the results of its query into child groups by attribute values. With several attributes, such as co, st, and l, each attribute adds a level under the previous one.
- With TopManager, the command creates a Managerial Dynasty, which builds groups from the reporting hierarchy under the top manager.

To process the membership and create the child groups, update the Dynasty, for example, with Update-Group.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Create a Dynasty grouped by department

This example creates a mail-enabled, universal distribution Dynasty with one child group level for the department attribute, and then reads back the new group.

```powershell
New-Dynasty -Name "Departmental" -SamAccountName "Departmental" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type "Distribution" -SecurityType "Public" -MailEnabled "True" -GroupAlias "Departmental" -GroupBy "department"
Get-Group -Identity "CN=Departmental,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Create a multilevel Dynasty

This example creates a Dynasty with levels for country, state, and city. It groups countries and states by their first three characters, sets the separator of each level, and then reads back the new group.

```powershell
New-Dynasty -Name "Geographical" -SamAccountName "Geographical" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type "Distribution" -SecurityType "Public" -GroupBy "co","st","l" -Filters "Left 3","Left 3","" -Separator "_","_","_"
Get-Group -Identity "CN=Geographical,OU=Recruiting,DC=example,DC=com"
```

### Example 3: Create a Managerial Dynasty

This example creates a Managerial Dynasty for the reports of the top manager. It searches two containers and their sub-containers, includes the groups of lower-level managers in the membership of the higher-level manager's group, and then reads back the new group.

```powershell
New-Dynasty -Name "Managerial" -SamAccountName "Managerial" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type "Distribution" -SecurityType "Public" -SearchContainers "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com" -SearchContainersScopeList "2","2" -TopManager "CN=Brian Regan,CN=Users,DC=example,DC=com" -ExcludeNestedLists "False"
Get-Group -Identity "CN=Managerial,OU=Recruiting,DC=example,DC=com"
```

## PARAMETERS

### -AdditionalOwners

Sets additional owners of the Dynasty. Specify each one by an identity, such as a distinguished name or SAM account name.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ChildContainer

Specifies the distinguished name of the container for the child groups of each level, in the same order as GroupBy. A level without a value uses the container in OrganizationalUnit.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- childOU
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

### -CreateFlatManagerialList

Specify True to create a flat managerial list, in which all direct reports of the top manager and of lower-level managers are members of one group, without separate groups for each manager. Specify False to keep separate groups.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- createflatmanageriallists
ParameterSets:
- Name: ManagerialDynasty
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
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

### -DataSourceConnection

Specifies the connection string of an external data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrccon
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

### -DataSourceId

Specifies the ID of an external data source to use for the membership query. Also specify DataSourceQuery or TableorView.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrcid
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

### -DataSourceName

Specifies the name of the data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrcname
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

### -DataSourcePassword

Specifies the password for the external data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrcuserpassword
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

### -DataSourceQuery

Specifies the query to run against the external data source named by DataSourceId.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrcquery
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

### -DataSourceUserName

Specifies the user name for the external data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- datasrcusername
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

### -Description

Sets the description of the Dynasty.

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

### -DisplayName

Sets the display name of the Dynasty. The default is the value of Name.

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

### -DomainExpiration

For a password expiry group, specifies the maximum password age, in days. Applies when you use IsPasswordExpiryGroup.

```yaml
Type: System.Int32
DefaultValue: '42'
SupportsWildcards: false
Aliases:
- domainExpiry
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

### -DynastyInheritance

Accepts a Boolean value for inheritance of attributes by child groups.

```yaml
Type: System.Boolean
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DInheritance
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

### -ExcludeNestedLists

Specify True to leave the groups of lower-level managers out of the membership of the higher-level manager's group, or False to include them.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- excludenestedlist
ParameterSets:
- Name: ManagerialDynasty
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ExcludeRecipients

Specifies objects to always leave out of the membership. Specify each object by an identity, such as a distinguished name or SAM account name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- excludes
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

### -ExpirationRange

For a password expiry group, specifies how many days before password expiry a user is included. Applies when you use IsPasswordExpiryGroup.

```yaml
Type: System.Int32
DefaultValue: '14'
SupportsWildcards: false
Aliases:
- expiryrange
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

### -Filters

Specifies how to derive child groups from the group-by values, one entry for each level in the same order. An empty value creates a group for each distinct value. Left or Right followed by a number, such as Left 3, groups by that many characters from the start or end of the value. To keep only the part of each value before a separator character, use %GROUPBY% followed by the character and an asterisk, such as `%GROUPBY%-*`. To keep only the part after the character, use the form `*-%GROUPBY%`. For example, for the value Sales-East, `%GROUPBY%-*` gives Sales, and `*-%GROUPBY%` gives East. If a value doesn't contain the character, the whole value is used.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- fltr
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

### -GroupAlias

Specifies the mail alias of a mail-enabled Dynasty. The default is the value of Name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- alias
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

### -GroupBy

Specifies the directory attributes by which to create child groups, such as department. Each attribute adds one level, in the order given. Required for a Dynasty that isn't managerial.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- grpby
ParameterSets:
- Name: DefaultDynasty
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -GroupScope

Sets the group scope. Specify Domain Local, Global Group, or Universal Group.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- grpscope
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Domain Local'
- 'Global Group'
- 'Universal Group'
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

For a password expiry group, specifies whether to include disabled users. Specify True or False.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- incldisabledusers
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

### -IncludeManagerAsMember

Specify True to add each manager as a member of the group of that manager's direct reports, or False to leave the manager out.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: ManagerialDynasty
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IncludePasswordNeverExpireUsers

For a password expiry group, specifies whether to include users whose passwords never expire. Specify True or False.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- inclpasswordneverexpireusers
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

### -IncludeRecipients

Specifies objects to always include in the membership. Specify each object by an identity, such as a distinguished name or SAM account name.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- includes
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

### -IsPasswordExpiryGroup

Applies the password expiry group settings: DomainExpiration, ExpirationRange, IncludeDisabledUsers, IncludePasswordNeverExpireUsers, and SendPasswordExpiryEmail.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ispasswordexpiry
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

### -KeyMapAD

Specifies the key of the identity store provider that maps to the external data source in Query Designer.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- keyad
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

### -KeyMapDB

Specifies the key of the external data source that maps to the identity store provider in Query Designer.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- keydb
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

### -LdapFilter

Specifies the LDAP filter that selects the objects for the Dynasty.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ldpfilter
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

### -LDAPSearchContainer

Specifies the search container of an LDAP data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ldpsearchcontainer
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

### -MailEnabled

Specify "True" to create a mail-enabled Dynasty.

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

### -ManagedBy

Sets the primary owner of the Dynasty. Specify the owner by an identity, such as a distinguished name or SAM account name.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ManagerialAttributes

Specifies directory attribute names for the levels of a Dynasty. This parameter is available only in the same parameter set as GroupBy.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- mgrattr
ParameterSets:
- Name: DefaultDynasty
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Members

Specifies objects to add as members when the command creates the group. Specify each object by an identity, such as a distinguished name or SAM account name.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Name

Specifies the name of the Dynasty.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Identity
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

### -NotifyOptOutAdditionalOwners

Specifies which of the additional owners in AdditionalOwners don't receive expiry, deletion, and renewal notifications.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ObjectTypes

Specifies the types of objects that the Dynasty query returns. Specify one or more ObjectType names, such as Users, Contacts, Groups, ExchangeUsers, or Workstations. The names must match exactly, including case. Don't mix mail-enabled types (such as ExchangeUsers or ExternalContacts) with directory types (Users, Contacts, Groups) or computer types. If you omit it, the command selects Exchange users, external contacts, and external users when a messaging provider is configured, and users, groups, and contacts otherwise.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- objTypes
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'ExchangeUsers'
- 'ExternalUsers'
- 'ExternalContacts'
- 'EmailGroups'
- 'EmailPublicFolders'
- 'Users'
- 'Contacts'
- 'Groups'
- 'Workstations'
- 'Servers'
- 'DomainControllers'
- 'GCServers'
- 'EmailQueryGroups'
- 'DomainLocalSecurityGroups'
- 'DomainLocalDistributionGroups'
- 'GlobalSecurityGroups'
- 'GlobalDistributionGroups'
- 'UniversalSecurityGroups'
- 'UniversalDistributionGroups'
- 'None'
HelpMessage: ''
```

### -OrganizationalUnit

Specifies the distinguished name of the container in which to create the Dynasty. If a policy of the identity store requires you to create objects in your own container, that container is used instead.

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

### -Port

Specifies the port number of an LDAP data source.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- portnumber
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

### -SamAccountName

Sets the SAM account name of the Dynasty. The command replaces characters that aren't valid in a SAM account name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- samAcctName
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

### -Script

Specifies a script for the membership query.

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

### -ScriptFilePath

Specifies the path of a file that contains a membership script.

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

Specifies the distinguished names of the containers that the Dynasty query searches. If you omit it, the command uses the container in the connection settings of the identity store, including its sub-containers.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- srchcontainers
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

### -SearchContainersScopeList

Specifies the scope of each container in SearchContainers, in the same order. Use 1 to search only the container, or 2 to include sub-containers. A container without a value uses 2.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- srchcontainersscopelist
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

Sets the Directory Manager security type of the Dynasty. Specify Private, Semi_Private, or Public.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- groupSecurityType
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Private'
- 'Semi_Private'
- 'Public'
HelpMessage: ''
```

### -SendPasswordExpiryEmail

For a password expiry group, specifies whether to send password expiry email notifications. Specify True or False.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- sendpwdexpiryemail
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

### -Separator

Specifies the character that separates the group-by value from the rest of the child group name, one value for each level in the same order. The default is an underscore (_).

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- fltsep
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

### -Server

Specifies the server filter of the query. The default is *.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- servername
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

### -SetManagerAsOwner

Specify True to set the top manager as the primary owner of the Dynasty when you don't specify ManagedBy, or False not to.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: ManagerialDynasty
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Storage

Specifies the mailbox store filter of the query. The default is *, which means all mailboxes.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- storageparam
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

### -Sun_Container

Specifies the distinguished name of a container in an external data source, such as a Sun ONE iPlanet directory.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ProviderContainer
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

### -SystemDSN

Specifies the system data source name (DSN) of the data source.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- sysdsn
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

### -TableorView

With DataSourceId, specifies the table or view from which to build the default query when you omit DataSourceQuery.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- tblorview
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

### -TopManager

Creates a Managerial Dynasty. Specify the identity of the top manager, such as a distinguished name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- topmanageridentity
ParameterSets:
- Name: ManagerialDynasty
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Type

Sets the group type. Specify Security or Distribution.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- groupType
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Security'
- 'Distribution'
HelpMessage: ''
```

### -WindowsAthentication

Accepts a switch value for Windows authentication.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases:
- jobname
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

### -WindowsAuthentication

Uses Windows authentication to connect to the data source.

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

### System.String[]

By property name, you can pipe values to array parameters such as GroupBy, SearchContainers, and ChildContainer.

### System.String

By property name, you can pipe values to string parameters such as Name, OrganizationalUnit, and TopManager.

### System.Boolean

By property name, you can pipe a value to DynastyInheritance.

### System.Management.Automation.SwitchParameter

By property name, you can pipe values to IsPasswordExpiryGroup, WindowsAuthentication, and WindowsAthentication.

### System.Int32

By property name, you can pipe values to Port, DomainExpiration, and ExpirationRange.

## OUTPUTS

### System.String

Status text that describes the result of the create operation, followed by a message when the service returns more detail. Error messages are also returned as text. The command doesn't return the new group object.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Set-Dynasty](/docs/directorymanager/11.2/managementshell/dynasty/setdynasty.md)
- [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md)
