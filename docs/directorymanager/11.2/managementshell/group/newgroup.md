---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/newgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: New-Group
description: "Creates a new unmanaged group in a container in the directory."
keywords:
  - New-Group
  - create unmanaged group
  - group scope
  - SecurityType
  - Directory Manager PowerShell
sidebar_position: 50
---

# New-Group

## SYNOPSIS

Creates a new unmanaged group.

## SYNTAX

### __AllParameterSets

```
New-Group -SamAccountName <string> -Name <string> -OrganizationalUnit <string> -GroupScope <string>
 -Type <string> -SecurityType <string> [-GroupAlias <string>] [-ManagedBy <string[]>]
 [-DisplayName <string>] [-MailEnabled <string>] [-Description <string>]
 [-AdditionalOwners <string[]>] [-NotifyOptOutAdditionalOwners <string[]>] [-Members <string[]>]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

New-Group creates a new unmanaged group in the container that you specify. You set the name, SAM account name, scope, type, and Directory Manager security type of the group. You can also set owners, members, a description, and a display name, and you can mail-enable the group.

Identity store policies can change the result. If a policy requires new objects to be created in the user's own container, and that container is available, the command creates the group there instead of in the container that you specify. If the identity store requires a primary owner and you don't set one with ManagedBy, the connected user becomes the primary owner.

You can view events for this cmdlet in the History area of the Directory Manager portal.

## EXAMPLES

### Example 1: Create a distribution group

This example creates a public, global distribution group and then reads back its name, SAM account name, security type, and groupType value, which holds the scope and type.

```powershell
New-Group -Name "Event Management" -SamAccountName "EventManagement" -OrganizationalUnit "OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -GroupScope "Global Group" -Type "Distribution" -SecurityType "Public"
Get-Group -Identity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" | Select-Object -Property Name,SAMAccountName,Security
Get-Group -Identity "CN=Event Management,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -AttributesToLoad name,groupType | Select-Object -Property name,groupType
```

### Example 2: Create a mail-enabled security group

This example creates a mail-enabled, semi-private, universal security group with a mail alias and a description under another account in the identity store with ID 2. It then reads back the name, description, security type, groupType value (scope and type), and mailNickname value (mail alias).

```powershell
$credential = Get-Credential
New-Group -Name "Enrollment" -SamAccountName "Enrollment" -OrganizationalUnit "OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -GroupScope "Universal Group" -Type "Security" -SecurityType "Semi_Private" -MailEnabled "True" -GroupAlias "Enrollment" -Description "Enrollment team" -IdentityStoreId 2 -Credential $credential
Get-Group -Identity "CN=Enrollment,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential | Select-Object -Property Name,Description,Security
Get-Group -Identity "CN=Enrollment,OU=Local Recruiting,OU=Recruiting,DC=example,DC=com" -AttributesToLoad name,groupType,mailNickname -IdentityStoreId 2 -Credential $credential | Select-Object -Property name,groupType,mailNickname
```

### Example 3: Create a group with owners and members

This example creates a private, global security group with a display name, a primary owner, an additional owner who doesn't receive notifications, and two members. It reads back the name and groupType value (scope and type), and then reads back the values, with names instead of GUIDs for the owners and members.

```powershell
New-Group -Name "Training" -SamAccountName "Training" -OrganizationalUnit "OU=Recruiting,DC=example,DC=com" -GroupScope "Global Group" -Type "Security" -SecurityType "Private" -DisplayName "Training Team" -ManagedBy "CN=John Smith,CN=Users,DC=example,DC=com" -AdditionalOwners "RobinSoto" -NotifyOptOutAdditionalOwners "RobinSoto" -Members "MeganFox","KillenEdward"
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -AttributesToLoad name,groupType | Select-Object -Property name,groupType
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com" -Resolved | Select-Object -Property DisplayName,ManagedBy,AdditionalOwner,Member
```

## PARAMETERS

### -AdditionalOwners

Specifies the additional owners of the group. Identify each one by distinguished name, GUID, SID, SAM account name, or name. Specify several values as an array.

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

### -GroupAlias

Specifies the mail alias of a mail-enabled group. If you omit it, the command uses the value of Name. The command applies it only when MailEnabled is True.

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

### -MailEnabled

Specify True to mail-enable the group. With any other value, or if you omit the parameter, the command creates the group without mail-enabling it. Only universal groups can be mail-enabled.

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

Specifies the primary owner of the group. Identify the owner by distinguished name, GUID, SID, SAM account name, or name.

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

### -Members

Specifies the members to add to the new group. Identify each one by distinguished name, GUID, SID, SAM account name, or name. Specify several values as an array.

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

Specifies the name of the group. The command also uses it as the common name, as the display name if you omit DisplayName, and as the mail alias of a mail-enabled group if you omit GroupAlias.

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

Specifies which of the additional owners in AdditionalOwners don't receive expiry, deletion, and renewal notifications. Identify each one by distinguished name, GUID, SID, SAM account name, or name.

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

### -OrganizationalUnit

Specifies the distinguished name of the container in which to create the group. A policy that creates objects in the user's own container takes precedence over this value.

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

### -SamAccountName

Specifies the SAM account name of the group. The command replaces characters that a SAM account name does not allow.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

By property name, you can pipe values to the single-value parameters, such as Name, SamAccountName, and OrganizationalUnit. You can't pipe a value without a matching property name.

### System.String[]

By property name, you can pipe values to ManagedBy, AdditionalOwners, NotifyOptOutAdditionalOwners, and Members.

## OUTPUTS

### System.String

Status messages. The command returns a line that starts with Status and reports whether the group was created, was created only partially, or failed. For a partial success or a failure, a second line that starts with Message gives the details. The command can also return the text of an error.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Move-Group](/docs/directorymanager/11.2/managementshell/group/movegroup.md)
- [Remove-Group](/docs/directorymanager/11.2/managementshell/group/remove-group.md)
