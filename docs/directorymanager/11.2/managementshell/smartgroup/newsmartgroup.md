---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/newsmartgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-SmartGroup
description: "Creates a Smart Group or Password Expiry group whose membership is defined by a query in Directory Manager."
keywords:
  - New-SmartGroup
  - create Smart Group
  - Password Expiry group
  - LDAP query membership
  - Management Shell
sidebar_position: 30
---

# New-SmartGroup

## SYNOPSIS

Creates a Smart Group or a Password Expiry group.

## SYNTAX

### __AllParameterSets

```
New-SmartGroup -SamAccountName <string> -Name <string> -OrganizationalUnit <string>
 -GroupScope <string> -Type <string> -SecurityType <string> [-SearchContainers <string[]>]
 [-SearchContainersScopeList <string[]>] [-ObjectTypes <string[]>] [-LdapFilter <string>]
 [-IncludeRecipients <string[]>] [-ExcludeRecipients <string[]>] [-Storage <string>]
 [-DataSourceId <string>] [-SystemDSN <string>] [-WindowsAuthentication] [-TableorView <string>]
 [-DataSourceUserName <string>] [-DataSourcePassword <string>] [-Server <string>] [-Port <int>]
 [-LDAPSearchContainer <string>] [-DataSourceName <string>] [-DataSourceConnection <string>]
 [-DataSourceQuery <string>] [-KeyMapDB <string>] [-KeyMapAD <string>] [-WindowsAthentication]
 [-IsPasswordExpiryGroup] [-DomainExpiration <int>] [-ExpirationRange <int>]
 [-IncludeDisabledUsers <string>] [-SendPasswordExpiryEmail <string>]
 [-IncludePasswordNeverExpireUsers <string>] [-Script <string>] [-ScriptFilePath <string>]
 [-Sun_Container <string>] [-GroupAlias <string>] [-ManagedBy <string[]>] [-DisplayName <string>]
 [-MailEnabled <string>] [-Description <string>] [-AdditionalOwners <string[]>]
 [-NotifyOptOutAdditionalOwners <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

New-SmartGroup creates a group in the connected identity store. By default, it creates a Smart Group, which is a distribution or security group with a membership query. With IsPasswordExpiryGroup, it creates a Password Expiry group, whose membership depends on password expiry conditions.

The query uses the search containers, object types, LDAP filter, and include and exclude lists that you specify. To change the query later, use Set-SmartGroup. To update the membership according to the query, use Update-Group.

The command also sets the notes of the new group to a default text that says the membership is managed automatically.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Create a mail-enabled Smart Group

This example creates a mail-enabled, universal distribution Smart Group with the alias Smart_Training, and then reads back its name and managed group type.

```powershell
New-SmartGroup -Name "Smart_Training" -SamAccountName "Smart_Training" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type Distribution -SecurityType Public -MailEnabled True -GroupAlias "Smart_Training"
Get-SmartGroup -Identity "Smart_Training" | Select-Object -Property Name,ManagedGroupType
```

### Example 2: Create a Smart Group with a custom query

This example creates a Smart Group whose query returns users and contacts in the Training department. It searches two containers: the first container with its subcontainers (scope 2), and only the second container itself (scope 1).

```powershell
New-SmartGroup -Name "Smart_Enrollment" -SamAccountName "Smart_Enrollment" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type Distribution -SecurityType Public -SearchContainers "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com" -SearchContainersScopeList "2","1" -ObjectTypes Users,Contacts -LdapFilter "(department=Training)"
Get-SmartGroup -Identity "Smart_Enrollment" | Select-Object -Property Name,Criteria
```

### Example 3: Create a Password Expiry group in another identity store

This example signs in to identity store 2 and creates a Password Expiry group. With a 30-day password period and a 10-day range, users become members within 10 days of expiry. Disabled users can also be members.

```powershell
$credential = Get-Credential
New-SmartGroup -Name "Password_Expiry" -SamAccountName "Password_Expiry" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Domain Local" -Type Distribution -SecurityType Public -IsPasswordExpiryGroup -DomainExpiration 30 -ExpirationRange 10 -IncludeDisabledUsers True -IdentityStoreId 2 -Credential $credential
Get-SmartGroup -Identity "Password_Expiry" -IdentityStoreId 2 -Credential $credential | Select-Object -Property Name,ManagedGroupType
```

## PARAMETERS

### -AdditionalOwners

Specifies additional owners of the new group. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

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

Specifies a connection string for a data source.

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

Specifies the numeric ID of an external data source that is defined in Directory Manager. Use it with DataSourceQuery or TableorView.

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

Specifies the name of a data source.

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

Specifies the password for a data source. Do not store the password in plain text in scripts.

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

Specifies the query to run against the data source in DataSourceId. If you omit it, specify TableorView.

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

Specifies the user name for a data source.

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

Specifies the description of the group.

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

Specifies the display name of the group. If you omit it, the command uses the value of Name.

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

For a Password Expiry group, specifies the password expiration period of the domain, in days. The default is 42.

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

### -ExcludeRecipients

Specifies objects to exclude from the membership, even if the query returns them. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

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

For a Password Expiry group, specifies the number of days before password expiry within which users become members. The default is 14.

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

### -GroupAlias

Specifies the alias of a mail-enabled group. If you omit it, the command uses the value of Name. It applies only when MailEnabled is True.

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

### -GroupScope

Specifies the group scope. Specify Domain Local, Global Group, or Universal Group.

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
- Domain Local
- Global Group
- Universal Group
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

For a Password Expiry group, specifies whether disabled users can be members. Specify True or False. The default is False.

```yaml
Type: System.String
DefaultValue: 'False'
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

### -IncludePasswordNeverExpireUsers

For a Password Expiry group, specifies whether users whose passwords never expire can be members. Specify True or False. The default is False.

```yaml
Type: System.String
DefaultValue: 'False'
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

Specifies objects to add to the membership, even if the query does not return them. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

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

Creates a Password Expiry group instead of a Smart Group.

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

Specifies the directory key attribute that matches data source records to directory objects.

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

Specifies the data source key field that matches data source records to directory objects.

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

Specifies the LDAP filter that defines the membership query, such as (department=Sales).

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

Specifies an LDAP search container.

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

Specify True to create a mail-enabled group. With any other value, or if you omit the parameter, the command doesn't mail-enable the group.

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

Specifies the primary owner (manager) of the group. Specify it by distinguished name, GUID, SID, SAM account name, or name. If the identity store requires a primary owner and you omit this parameter, the connected user becomes the owner.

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

Specifies the name of the new group.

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

Specifies which of the additional owners don't receive notifications. Use it with AdditionalOwners. Specify each one by distinguished name, GUID, SID, SAM account name, or name.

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

Specifies the types of objects that the query returns. Values include ExchangeUsers, ExternalUsers, ExternalContacts, EmailGroups, EmailPublicFolders, Users, Contacts, Groups, Workstations, Servers, DomainControllers, GCServers, EmailQueryGroups, DomainLocalSecurityGroups, DomainLocalDistributionGroups, GlobalSecurityGroups, GlobalDistributionGroups, UniversalSecurityGroups, and UniversalDistributionGroups. If you omit it, the command uses ExchangeUsers, ExternalContacts, and ExternalUsers when a messaging provider is configured, and otherwise Users, Groups, and Contacts. Values are case-sensitive.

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
AcceptedValues: []
HelpMessage: ''
```

### -OrganizationalUnit

Specifies the distinguished name of the container in which to create the group. If the identity store requires users to create objects in their own container, the command uses that container instead.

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

Specifies a port number.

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

Specifies the SAM account name of the group. The command replaces characters that are not valid in a SAM account name.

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

Specifies script text.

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

Specifies the path of a script file.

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

Specifies the distinguished names of the containers that the membership query searches. If you omit it, the command uses the container from the connection string of the identity store, including its subcontainers.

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

Sets the search scope for the containers in SearchContainers, in the same order. Specify 1 to search only the container, or 2 to also search its subcontainers. A container without a value uses 2.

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

Specifies the Directory Manager security type of the group. Specify Private, Semi_Private, or Public.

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
- Private
- Semi_Private
- Public
HelpMessage: ''
```

### -SendPasswordExpiryEmail

For a Password Expiry group, specifies whether to send password expiry email. Specify True or False. The default is False.

```yaml
Type: System.String
DefaultValue: 'False'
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

### -Server

Specifies the server filter of the query. The default is an asterisk (all servers).

```yaml
Type: System.String
DefaultValue: '*'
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

### -Storage

Specifies the mailbox store filter of the query. The default is an asterisk (all stores).

```yaml
Type: System.String
DefaultValue: '*'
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

Accepts a provider container value.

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

Specifies a system data source name (DSN).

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

Specifies the table or view of the data source in DataSourceId. The command builds a default query from it when you omit DataSourceQuery.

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

### -Type

Specifies the group type. Specify Security or Distribution.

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
- Security
- Distribution
HelpMessage: ''
```

### -WindowsAthentication

Accepts a switch value. This parameter is separate from WindowsAuthentication.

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

### System.String

String parameters, such as Name, SamAccountName, and LdapFilter, accept pipeline input by property name. ScriptFilePath doesn't.

### System.String[]

String array parameters, such as SearchContainers and IncludeRecipients, accept input by property name.

### System.Int32

DomainExpiration, ExpirationRange, and Port accept input by property name.

### System.Management.Automation.SwitchParameter

IsPasswordExpiryGroup, WindowsAuthentication, and WindowsAthentication accept input by property name.

## OUTPUTS

### System.String

Returns a status message for each group, and a second message with details if the creation fails or only partly succeeds. If an error occurs, it returns the error message as text. It can also return a message that names the container used because of the identity store's own-container policy, or that says the specified manager doesn't exist.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
- [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md)
- [ConvertTo-StaticGroup](/docs/directorymanager/11.2/managementshell/smartgroup/converttostaticgroup.md)
- [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md)
