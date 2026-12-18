---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/dynasty/setdynasty
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Dynasty
description: "Changes the group-by levels, query, templates, and group settings of an existing Dynasty."
keywords:
  - Set-Dynasty
  - modify Dynasty
  - Managerial Dynasty
  - group-by attributes
  - Directory Manager PowerShell
sidebar_position: 20
---

# Set-Dynasty

## SYNOPSIS

Changes the settings of an existing Dynasty.

## SYNTAX

### ManagerialDynasty

```
Set-Dynasty [-GroupBy <string[]>] [-ManagerialAttributes <string[]>] [-AliasTemplate <string>]
 [-DisplayNameTemplate <string>] [-InheritanceBehaviour <SetDynastyCommand1+AttributeInheritance>]
 [-TopManager <string>] [-ChildContainer <string[]>] [-ExcludeNestedLists <string>]
 [-CreateFlatManagerialList <string>] [-IncludeManagerAsMember <string>]
 [-SetManagerAsOwner <string>] [-Filters <string[]>] [-Separator <string[]>]
 [-SearchContainers <string[]>] [-SearchContainersScopeList <string[]>] [-ObjectTypes <string[]>]
 [-LdapFilter <string>] [-IncludeRecipients <string[]>] [-ExcludeRecipients <string[]>]
 [-Storage <string>] [-DataSourceId <string>] [-SystemDSN <string>] [-TableOrView <string>]
 [-DataSourceUserName <string>] [-DataSourcePassword <string>] [-FilePath <string>]
 [-Server <string>] [-Port <int>] [-LDAPSearchContainer <string>] [-DataSourceName <string>]
 [-DataSourceQuery <string>] [-WindowsAuthentication] [-EnableUpdate <string>]
 [-IsPasswordExpirySmartDL] [-ExpirationRange <int>] [-DomainExpiration <int>]
 [-MaximumPasswordAge <int>] [-MinimumPasswordAge <int>] [-IncludeDisabledUsers <string>]
 [-IncludePasswordNeverExpireUsers <string>] [-SendEmail <string>] [-EmailTemplatePath <string>]
 [-Script <string>] [-ScriptFilePath <string>] [-PowerTools <ArrayList>] [-KeyMapAD <string>]
 [-KeyMapDB <string>] [-ExtendGroupLife] [-ExpirationPolicy <int>]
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

Set-Dynasty overwrites settings of an existing Dynasty, and some of its parameters remove values. You can change the group-by levels, the membership query, the child group templates and inheritance, Managerial Dynasty settings, and general group settings.

SearchContainers and ObjectTypes replace the stored lists: values that you leave out are removed. LdapFilter replaces the stored filter. IncludeRecipients and ExcludeRecipients add to the current lists. To change individual values of lists and levels, use Add, Remove, Replace, and Clear. ChildContainer, Filters, and Separator apply to the levels that you name in GroupBy.

You can also expire or renew the Dynasty with IsExpired. You can't change the attributes of an expired group. Except for IsExpired, the command updates only Dynasties.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Set the group-by attributes

This example sets the group-by attributes of the Departmental Dynasty to department, company, and title, and then reads back the attribute of each level. ShouldReturnCollection returns the unformatted result, which keeps the level details.

```powershell
Set-Dynasty -Identity "CN=Departmental,OU=Recruiting,DC=example,DC=com" -GroupBy "department","company","title"
$result = Get-SmartGroup -Identity "CN=Departmental,OU=Recruiting,DC=example,DC=com" -AttributesToLoad "IMSGDynastyLevelAttributes" -ShouldReturnCollection
$result[0].AttributesBusinessObject.AttributesCollection["IMSGDynastyLevelAttributes"] | ForEach-Object { $_.AttributeCollection["Attribute"] }
```

### Example 2: Change the child group templates and inheritance

This example changes the alias and display name templates of the child groups, makes the child groups always inherit the selected attributes, and then reads back the three values. ShouldReturnCollection returns the unformatted result, which keeps the stored values. The stored value for AlwaysInheritSelectedAttributes is AlwaysInherit.

```powershell
Set-Dynasty -Identity "CN=Departmental,OU=Recruiting,DC=example,DC=com" -AliasTemplate "Departmental%GROUPBY%" -DisplayNameTemplate "Departmental %GROUPBY%" -InheritanceBehaviour AlwaysInheritSelectedAttributes
$result = Get-SmartGroup -Identity "CN=Departmental,OU=Recruiting,DC=example,DC=com" -AttributesToLoad "IMSGDynastyAliasTemplate","IMSGDynastyDisplayNameTemplate","IMSGDynastyInheritance" -ShouldReturnCollection
"IMSGDynastyAliasTemplate","IMSGDynastyDisplayNameTemplate","IMSGDynastyInheritance" | ForEach-Object { $result[0].AttributesBusinessObject.AttributesCollection[$_].Value }
```

### Example 3: Change the query filter and description

This example replaces the LDAP filter of the Dynasty query, changes the description, and then reads back the description.

```powershell
Set-Dynasty -Identity "CN=Managerial,OU=Recruiting,DC=example,DC=com" -LdapFilter "(memberOf=CN=Training,OU=Recruiting,DC=example,DC=com)" -Description "Reports of the recruiting manager"
Get-Group -Identity "CN=Managerial,OU=Recruiting,DC=example,DC=com"
```

## PARAMETERS

### -AcceptMessagesOnlyFrom

Adds users or contacts to the list of senders that the Dynasty accepts messages from. Specify each one by distinguished name, GUID, or SAM account name. The same object can't be on both the accept list and the reject list. Applies to distribution groups.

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

Adds groups to the list of groups whose messages the Dynasty accepts. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups.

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

Adds values to multivalued attributes. Specify a hashtable in which each key is an attribute and each value is one value or an array of values. Supported keys are AdditionalOwners, ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). For a Dynasty, you can also use SearchContainers (or StartPaths), IncludeRecipients (or Includes), ExcludeRecipients (or Excludes), and GroupBy. Write each GroupBy value as attribute#container#filter#separator, with an optional fifth part (True or False) that includes or excludes the separator of the filter in child group names. For example, company#OU=Recruiting,DC=example,DC=com sets a level that groups by company in that container.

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

Adds additional owners to the Dynasty. Specify each one by distinguished name, GUID, or SAM account name. The primary owner of the Dynasty can't also be an additional owner.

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

Sets notes that help you maintain or administer the Dynasty (the adminDescription attribute).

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

Sets the Exchange alias of the Dynasty. The command validates the value against the alias rules of the Exchange messaging system.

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

### -AliasTemplate

Sets the pattern for the aliases of child groups. For a Managerial Dynasty, include %MANAGER%. For other Dynasties, include %GROUPBY%.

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

### -Assistant

Sets the assistant attribute. Specify the distinguished name of the assistant.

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

### -ChildContainer

With GroupBy, specifies the distinguished name of the container for the child groups of each level, in the same order. When you supply this parameter, levels without an entry use the container of the Dynasty.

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

### -Clear

Removes all current values of the attributes that you name. Enter the names separated by commas, and don't enclose the whole list in one pair of quotation marks. Supported names are ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AdditionalOwners, AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). Names aren't case-sensitive. For a Dynasty, you can also clear IncludeRecipients (or Includes) and ExcludeRecipients (or Excludes). You can't clear SearchContainers.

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

Sets the company of the Dynasty.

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

### -CreateFlatManagerialList

Specify True to create a flat managerial list, in which all direct reports of the top manager and of lower-level managers are members of one group, without separate groups for each manager. Specify False to keep separate groups. The next update of the Dynasty rebuilds its membership.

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

### -CustomAttribute1

Sets the extensionAttribute1 attribute of the Dynasty.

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

Sets the extensionAttribute10 attribute of the Dynasty.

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

Sets the extensionAttribute11 attribute of the Dynasty.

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

Sets the extensionAttribute12 attribute of the Dynasty.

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

Sets the extensionAttribute13 attribute of the Dynasty.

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

Sets the extensionAttribute14 attribute of the Dynasty.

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

Sets the extensionAttribute15 attribute of the Dynasty.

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

Sets the extensionAttribute2 attribute of the Dynasty.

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

Sets the extensionAttribute3 attribute of the Dynasty.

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

Sets the extensionAttribute4 attribute of the Dynasty.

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

Sets the extensionAttribute5 attribute of the Dynasty.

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

Sets the extensionAttribute6 attribute of the Dynasty.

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

Sets the extensionAttribute7 attribute of the Dynasty.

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

Sets the extensionAttribute8 attribute of the Dynasty.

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

Sets the extensionAttribute9 attribute of the Dynasty.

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

Sets the external data source of the query by its ID. Also specify DataSourceQuery or TableOrView.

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

Specifies the name of the data source.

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

Specifies the password for the data source. The command encrypts the value.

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

With DataSourceId, specifies the query to run against the external data source.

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

Specifies the user name for the data source.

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

Accepts a string value.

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

Sets the department of the Dynasty.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DisplayName

Sets the display name of the Dynasty. The value can't begin or end with a space.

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

### -DisplayNameTemplate

Sets the pattern for the display names of child groups. For a Managerial Dynasty, include %MANAGER%. For other Dynasties, include %GROUPBY%.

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

For a password expiry group, specifies the maximum password age, in days.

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

Sets the email address of the Dynasty.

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

Specifies whether updates of the Dynasty are enabled. Specify True or False.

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

### -ExcludeNestedLists

Specify True to leave the groups of lower-level managers out of the membership of the higher-level manager's group, or False to include them.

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

### -ExcludeRecipients

Adds objects to the list that the membership always leaves out. Specify each object by an identity, such as a distinguished name, GUID, or SAM account name.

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

Sets the expiration policy of the Dynasty, in days. The Directory Manager policies are 0 (never expire), 30, 60, 90, 120, 180, and 365. For a value other than 0, the command also sets the expiration date to that many days from today.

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

For a password expiry group, specifies how many days before password expiry a user is included.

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

Extends the life of the Dynasty according to the value of ExpirationPolicy.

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

### -FilePath

Specifies the file path of a file-based data source.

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

### -Filters

With GroupBy, specifies how to derive child groups from the group-by values, one entry for each level in the same order. An empty value creates a group for each distinct value. Left or Right followed by a number, such as Left 3, groups by that many characters from the start or end of the value. To keep only the part of each value before a separator character, use %GROUPBY% followed by the character and an asterisk, such as `%GROUPBY%-*`. To keep only the part after the character, use the form `*-%GROUPBY%`. For example, for the value Sales-East, `%GROUPBY%-*` gives Sales, and `*-%GROUPBY%` gives East. If a value doesn't contain the character, the whole value is used. When you supply this parameter, levels without an entry have no filter.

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

### -GroupBy

Specifies the directory attributes for the levels of the Dynasty. Each name must be an attribute in the identity store schema. For an attribute that the Dynasty already uses, the level keeps its settings unless you supply Filters, Separator, or ChildContainer.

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

### -GroupScope

Sets the Dynasty scope. Specify Domain Local, Global Group, or Universal Group. If you omit Type, the Dynasty keeps its current type.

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

Specifies whether the Dynasty is hidden from Exchange address lists. Specify True or False.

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

Specifies whether the Dynasty membership is hidden in the Outlook address book. Specify True or False.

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

Sets the home page of the Dynasty (the wWWHomePage attribute).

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

Specifies the Dynasty to change. Use a distinguished name, GUID, SID, SAM account name, or name. Specify one Dynasty every time you run the cmdlet.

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

For a password expiry group, specifies whether to include disabled users. Specify True or False.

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

Adds objects to the list that the membership always includes. Specify each object by an identity, such as a distinguished name, GUID, or SAM account name.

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

### -InheritanceBehaviour

Sets how child groups inherit attributes. Specify InheritSelectedAttributeOnCreation, AlwaysInheritSelectedAttributes, or NeverInheritSelectedAttributes.

```yaml
Type: Imanami.Groups.Management.Commands.Set.SetDynastyCommand1+AttributeInheritance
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
- 'InheritSelectedAttributeOnCreation'
- 'AlwaysInheritSelectedAttributes'
- 'NeverInheritSelectedAttributes'
HelpMessage: ''
```

### -IsExpired

Specify True to expire the Dynasty or False to renew an expired group. A group needs an expiration policy before you can expire it.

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

Identifies the object as a password expiry Smart Group.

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

Specifies the key of the identity store provider that maps to the external data source in Query Designer.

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

Specifies the key of the external data source that maps to the identity store provider in Query Designer.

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

Replaces the LDAP filter of the Dynasty query.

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

Specifies the search container of an LDAP data source.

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

Sets the primary owner (manager) of the Dynasty and replaces the current value. Specify the owner by distinguished name, GUID, or SAM account name. To remove the manager, use Clear with ManagedBy (Active Directory) or Owners (Microsoft Entra ID).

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

### -ManagerialAttributes

Specifies directory attribute names for the levels of the Dynasty.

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

Sets the maximum email message size for the Dynasty, in kilobytes (the delivery content length limit). Specify 0 to remove the limit. Applies to distribution groups.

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

Specifies users as Exchange additional owners of the Dynasty. Specify each one by distinguished name, GUID, or SAM account name.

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

Specifies whether senders must be authenticated to send messages to the Dynasty. Specify True or False.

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

Sets the notes of the Dynasty (the info attribute).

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

Replaces the types of objects that the Dynasty query returns. Don't mix mail-enabled types (such as ExchangeUsers or ExternalContacts) with directory types (Users, Contacts, Groups) or computer types.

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

### -Port

Specifies the port number of the data source.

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

Specifies the references to supply when the command compiles the script.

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

Adds users or contacts to the list of senders that the Dynasty rejects messages from. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups.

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

Adds groups to the list of groups whose messages the Dynasty rejects. Specify each one by distinguished name, GUID, or SAM account name. Applies to distribution groups. In the Add, Remove, Replace, and Clear parameters, the name for this list is RejectMessagesFromGroups.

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

Removes specific values from multivalued attributes. Specify a hashtable that uses the same keys as Add. For the AdditionalOwners key, the value * removes all additional owners. For a Dynasty, you can also use SearchContainers, IncludeRecipients, ExcludeRecipients, and GroupBy. For GroupBy, specify the attribute name of the level to remove.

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

Replaces specific values of multivalued attributes. Specify a hashtable that uses the same keys as Add. For each key, the first value is the existing value to remove, and the remaining values are added in its place. For the AdditionalOwners key, one value alone removes that owner. A first value of * stands for all additional owners: the values that follow replace them, and * alone removes them all. To make several additional owner replacements, specify an array of arrays. For example: `@{AdditionalOwners = @("OldOwner1","NewOwner1"), @("OldOwner2","NewOwner2")}`. For SearchContainers, IncludeRecipients, and ExcludeRecipients, the first value is removed and the remaining values are added. For GroupBy, specify two values: the attribute name of the level to replace, followed by the new level in the same format as for Add.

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

Specifies whether delivery reports go to the Dynasty manager. Specify True or False.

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

Sets the quick filter value of the Dynasty (imsgquickfilter) to 2. Use it to correct groups that were upgraded from versions earlier than 10.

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

Sets the membership script. The command compiles the script and saves it only if it compiles without errors.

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

Reads the membership script from a file. The file must exist.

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

Replaces the list of containers that the Dynasty query searches. Specify distinguished names. Containers that you leave out are removed.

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

Specifies the scope of each container in SearchContainers, or in the SearchContainers key of Add, in the same order. Use 1 to search only the container, or 2 to include sub-containers. If you omit it with SearchContainers, every container uses 2. If you supply it, give one value for each container.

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

### -SendEmail

For a password expiry group, specifies whether to send password expiry email notifications. Specify True or False.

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

Specifies whether the sender of a message to the Dynasty receives out-of-office replies. Specify True or False.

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

### -Separator

With GroupBy, specifies the character that separates the group-by value from the rest of the child group name, one value for each level in the same order. When you supply this parameter, levels without an entry use an underscore (_).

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

Specifies the server of the data source.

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

### -SetManagerAsOwner

Specifies whether the manager is set as the owner. Specify True or False.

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

### -SimpleDisplayName

Sets the simple (printable) display name of the Dynasty.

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

Sets the mailbox store filter. Specify the name of a mailbox store, or * for all mailboxes.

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

Specifies the system data source name (DSN) of the data source.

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

With DataSourceId, specifies the table or view from which to build the default query when you omit DataSourceQuery.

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

### -TopManager

Sets the top manager of a Managerial Dynasty. Specify an identity of the manager, such as a distinguished name.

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

### -Type

Sets the Dynasty type. Specify Security or Distribution. If you omit GroupScope, the Dynasty keeps its current scope.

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

Specifies whether the Dynasty manager can update the membership list. Specify True or False.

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

By property name, you can pipe values to GroupBy, ManagerialAttributes, ChildContainer, Filters, and Separator.

### System.String

By property name, you can pipe values to Identity (or distinguishedName), AliasTemplate, DisplayNameTemplate, TopManager, Delimiter, ExcludeNestedLists, CreateFlatManagerialList, IncludeManagerAsMember, and SetManagerAsOwner. You can also pipe a Dynasty identity string to Identity.

### Imanami.Groups.Management.Commands.Set.SetDynastyCommand1+AttributeInheritance

By property name, you can pipe a value to InheritanceBehaviour.

## OUTPUTS

### System.String

Status text, such as the result of the update. If the change starts a workflow, the text says that the request was triggered. Expire and renew operations also return text. If there is nothing to change or the group is expired, the command says so.

### System.Dynamic.ExpandoObject

After a successful attribute update, the command returns the updated group.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [New-Dynasty](/docs/directorymanager/11.2/managementshell/dynasty/newdynasty.md)
- [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
