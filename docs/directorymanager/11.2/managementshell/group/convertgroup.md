---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/convertgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Convert-Group
description: "Converts an unmanaged group to a Smart Group, and can set its membership query and other group attributes."
keywords:
  - Convert-Group
  - convert unmanaged group
  - Smart Group
  - LDAP query
  - Directory Manager PowerShell
sidebar_position: 10
---

# Convert-Group

## SYNOPSIS

Converts an unmanaged group to a Smart Group.

## SYNTAX

### __AllParameterSets

```
Convert-Group -Identity <string> [-SearchContainers <string[]>]
 [-SearchContainersScopeList <string[]>] [-ObjectTypes <string[]>] [-LdapFilter <string>]
 [-IncludeRecipients <string[]>] [-ExcludeRecipients <string[]>] [-Storage <string>]
 [-DataSourceId <string>] [-SystemDSN <string>] [-TableOrView <string>]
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
 [-Clear <string[]>] [-Department <string>] [-Company <string>] [-Assistant <string>]
 [-HomePage <string>] [-Alias <string>] [-EmailAddress <string>] [-Description <string>]
 [-Notes <string>] [-AdministrativeNotes <string>] [-DisplayName <string>]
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

Convert-Group changes an unmanaged group to a Smart Group and overwrites the notes of the group. If you omit Notes, the command replaces the notes with the default text that's configured for automated groups. If no text is configured, it sets the notes to "This is an automated group, please do not modify membership.  Membership is controlled by GroupID."

You can set the membership query in the same command with parameters such as SearchContainers, ObjectTypes, and LdapFilter. If you don't specify a filter, this command doesn't set a query, so define one afterward, for example with Set-SmartGroup. You can also set other group attributes while you convert the group. Values that you specify overwrite current values, and some parameters remove values.

If the group has neither an expiration policy nor an expiration date, the command also requests a default policy for it.

When the update succeeds, the command returns the message "Status   :: Upgrade is Successful" and the group. If the group is already a Smart Group, the command returns a message that says so and doesn't convert it.

## EXAMPLES

### Example 1: Convert a group

This example converts the Marketing group to a Smart Group and then reads back its ManagedGroupType property, which is 2 for a Smart Group.

```powershell
Convert-Group -Identity "CN=Marketing,OU=Recruiting,DC=example,DC=com"
Get-SmartGroup -Identity "CN=Marketing,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DisplayName,ManagedGroupType
```

### Example 2: Convert a group and set its query

This example converts the Training group, sets a query that returns users in the Recruiting container and its subcontainers whose common names start with A, and then reads back the query.

```powershell
Convert-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -SearchContainers "OU=Recruiting,DC=example,DC=com" -ObjectTypes "Users" -LdapFilter "(cn=A*)"
Get-SmartGroup -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" | Select-Object -Property DisplayName,ManagedGroupType,Criteria
```

### Example 3: Convert a group and set its notes

This example converts the Outsourcing group, sets your own notes instead of the default text, and then reads back the notes.

```powershell
Convert-Group -Identity "CN=Outsourcing,OU=Recruiting,DC=example,DC=com" -Notes "Smart Group for outsourcing staff."
Get-Group -Identity "CN=Outsourcing,OU=Recruiting,DC=example,DC=com" -AttributesToLoad "info" | Select-Object -Property info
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

Adds values to multivalued attributes. Specify a hashtable in which each key is an attribute and each value is one value or an array of values. Supported keys are AdditionalOwners, ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). You can also use Includes (or IncludeRecipients), Excludes (or ExcludeRecipients), and SearchContainers (or StartPaths).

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

Removes all current values of the attributes that you name. Enter the names separated by commas, and don't enclose the whole list in one pair of quotation marks. Supported names are ManagedBy (the primary owner in an Active Directory identity store), Owners (the primary owner in a Microsoft Entra ID identity store), AdditionalOwners, AcceptMessagesOnlyFrom (or authorig), AcceptMessagesOnlyFromGroups (or dlmemsubmitprems), RejectMessagesFrom (or unauthorig), and RejectMessagesFromGroups (or dlmemrejectprems). You can also name Includes (or IncludeRecipients) and Excludes (or ExcludeRecipients). You can't clear search containers. Names aren't case-sensitive.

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

Specifies the ID of an external data source to use for the membership query. Use it with TableOrView or DataSourceQuery.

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

Specifies the name of the database that contains the table or view.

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

Specifies the password for connecting to an external data source, as text. The command encrypts the value.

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

Specifies the query to run against the external data source. Use it with DataSourceId.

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

Specifies the user name for connecting to an external data source.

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

Sets the maximum password age, in days, that a Password Expiry group uses (the domain expiration policy).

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

Specifies the path of the email template for notifications.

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

Specifies whether Directory Manager can update the group. Specify True or False.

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

Specifies objects to exclude from the membership regardless of the query results. Specify each object by distinguished name, GUID, SID, SAM account name, or name.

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

Sets the expiration range value of a Password Expiry group, in days.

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

Requests an extension of the life of the group.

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

Specifies the path of the file for a file-based data source.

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
AcceptedValues: []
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

Specifies the unmanaged group to convert. Use a distinguished name, GUID, SID, SAM account name, or name. Specify one group.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- distinguishedName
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

### -IncludeDisabledUsers

Specifies whether a Password Expiry group includes disabled users. Specify True or False.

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

Specifies whether a Password Expiry group includes users whose passwords never expire. Specify True or False.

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

Specifies objects to include in the membership regardless of the query results. Specify each object by distinguished name, GUID, SID, SAM account name, or name.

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

Specifies the expiry state of the group, as True or False.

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

Indicates a Password Expiry group.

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

Specifies the key attribute in the directory for matching records from an external data source.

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

Specifies the key field in the external data source for matching records to directory objects.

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

Specifies the LDAP filter that defines the membership query of the Smart Group. If you omit it, this command doesn't set a query.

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

Specifies the search container of an LDAP directory data source.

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

Accepts an integer value.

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

Sets the notes of the group (the info attribute). If you omit this parameter, the command replaces the notes with the default text for automated groups.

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

Specifies the types of objects that the Smart Group query returns. Values are case-sensitive. You can combine values only within one of these sets: ExchangeUsers, ExternalUsers, ExternalContacts, EmailGroups, and EmailPublicFolders; Users, Contacts, and Groups; or Workstations, Servers, and DomainControllers. GCServers, EmailQueryGroups, DomainLocalSecurityGroups, DomainLocalDistributionGroups, GlobalSecurityGroups, GlobalDistributionGroups, UniversalSecurityGroups, and UniversalDistributionGroups can go with any set. None stands for a predefined mix of types.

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

Specifies the port number of an external data source.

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

Specifies references that the command uses to compile the membership script.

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

Removes specific values from multivalued attributes. Specify a hashtable that uses the keys of Add. For the AdditionalOwners key, the value * removes all additional owners.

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

Specifies the text of a membership script, written in Visual Basic .NET. If the script doesn't compile, the command doesn't save it.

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

Specifies the path of a file that contains the membership script. The file must exist.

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

Specifies the containers that the Smart Group query searches for members. Specify each container by distinguished name.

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

Specifies the search scope for each container in SearchContainers, in the same order. Specify 1 to search only the container, or 2 to include its subcontainers. If you omit this parameter, the scope is 2. If you use it, specify one value for each container.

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
AcceptedValues: []
HelpMessage: ''
```

### -SendEmail

Specifies whether to send password expiry email notifications. Specify True or False.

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

Specifies the server name of an external data source.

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

Limits mailbox results to a mail server or mailbox store that you specify by name. Specify * for all of them.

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

Specifies the system data source name (DSN) of an ODBC data source.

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

Specifies the table or view of the external data source to build the default query from. Use it with DataSourceId when you don't specify DataSourceQuery.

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
AcceptedValues: []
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

Specifies Windows authentication for the connection to an external data source.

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

You can pipe the value of Identity to this cmdlet. Identity also accepts pipeline input by property name, including the alias distinguishedName.

## OUTPUTS

### System.String

Status and error messages as text, for example a success message, a message that the group is already a Smart Group, a message that a workflow request was triggered, or the reason for a failure.

### System.Dynamic.ExpandoObject

After a successful update, one object that describes the group, with properties such as DisplayName, ManagedGroupType, and Criteria.

## NOTES

You must connect to an identity store before you run this cmdlet. The command requires a valid Group Management license.

## RELATED LINKS

- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
