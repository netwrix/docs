---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setoptions
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Options
description: "Changes configuration settings of the connected Directory Manager identity store."
keywords:
  - Set-Options
  - identity store settings
  - configuration options
  - identity store
  - Management Shell
---

# Set-Options

## SYNOPSIS

Changes configuration settings of the connected identity store.

## SYNTAX

### __AllParameterSets

```
Set-Options [-CleanupApprovedRequests <string>] [-CleanupDeniedRequests <string>]
 [-CleanupPendingRequests <string>] [-DefaultGroupDeletionTimeAfterExpiry <int>]
 [-DefaultUnusedGroupsExpirationTime <int>] [-DefaultExpirationPolicy <int>]
 [-DefaultMaximumNumberOfMembers <int>] [-DefaultMaximumNumberOfMembersToDisplay <int>]
 [-DefaultNumberOfOwnersToDisplay <int>] [-DefaultReportToMessageOrginator <string>]
 [-DefaultReportToOwner <string>] [-DefaultRequestDeletionTime <int>]
 [-DefaultStartWithGlobalCatalogInQueryDesigner <string>] [-DeleteEmpty <string>]
 [-DeleteNestedOrphanGroups <string>] [-DynastyManagerAsMember <string>]
 [-DeleteExpiredGroups <string>] [-ExpireUnusedGroups <string>]
 [-GroupUsageLifecycleEnabled <string>] [-DeleteRequests <string>] [-EnforceOutOfBounds <string>]
 [-ExcludeOUs <string>] [-FromEmailAddress <string>] [-GenerateOnedayToExpiryReport <string>]
 [-GenerateSevenDaysToExpiryReport <string>] [-GenerateThirtyDaysToExpiryReport <string>]
 [-IncludeExcludeOUs <List`1[string]>] [-GroupNamePrefixes <List`1[string]>]
 [-HideMembership <string>] [-DisplayNestedOwnership <string>] [-InheritedAttrs <List`1[string]>]
 [-MaximumMembersToDisplay <int>] [-MaximumOwnersToDisplay <int>] [-MinimumOwnersToDisplay <int>]
 [-NumberOfOwnersToDisplay <int>] [-OutOfBoundsAlertEnabled <string>] [-OutOfBoundsMinimum <int>]
 [-OutOfBoundsPercentage <int>] [-PageSize <int>] [-SmartDLNotes <string>] [-SmtpServer <string>]
 [-SupportEmail <string>] [-SupportURL <string>] [-UpdateChildren <string>]
 [-DefaultGroupApprover <string>] [-ConfiguredExchange <int>] [-EmailProviderDomain <string>]
 [-PasswordCenterSupportURL <string>] [-KeepHistoryOption <int>] [-PasswordPortalUrl <string>]
 [-SmtpUserName <string>] [-SmtpPassword <string>] [-UseSmtpUserAuthentication <string>]
 [-SmtpSSLEnabled <string>] [-SmtpPort <int>] [-IsSecurityGroupExpirationPluginEnabled <string>]
 [-ChangeTrackerActions <List`1[string]>] [-GUsExtendGroupsLife <bool>]
 [-GUsReduceGroupsLife <bool>] [-GUsUnusedGroupsTime <int>] [-GUsusedGroupsTime <int>]
 [-GLmGroupDeletionInterval <int>] [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Set-Options changes the configuration settings of the connected identity store that you specify. For a single-value setting, the value you specify overwrites the stored value. Specify at least one setting.

Many settings are string parameters that accept True or False. Pass them as 'True' or 'False'.

## EXAMPLES

### Example 1: Set the support contact settings

This example sets the support email address and support URL, and then reads them back.

```powershell
Set-Options -SupportEmail 'helpdesk@example.com' -SupportURL 'https://support.example.com'
Get-Options -Options SupportEmail, SupportURL
```

### Example 2: Remove old workflow requests

This example turns on the removal of old workflow requests, sets the age to 45 days, and then reads back both settings.

```powershell
Set-Options -DeleteRequests 'True' -DefaultRequestDeletionTime 45
Get-Options -Options DeleteRequests, DefaultRequestDeletionTime
```

## PARAMETERS

### -ChangeTrackerActions

A list of actions for history tracking.

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -CleanupApprovedRequests

Whether to remove old approved workflow requests. Specify True or False.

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

### -CleanupDeniedRequests

Whether to remove old denied workflow requests. Specify True or False.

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

### -CleanupPendingRequests

Whether to remove old pending workflow requests. Specify True or False.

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

### -ConfiguredExchange

The number that identifies the messaging system Directory Manager uses to create email addresses for mail-enabled objects. Values include 2013, 2016, and 2019 for those Exchange versions, 0 for an Active Directory-only domain, 1 for the latest installed Exchange version, and 2 for another messaging system.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Credential

Credentials of a user account under which to run the cmdlet. Use it with IdentityStoreId. Create the object with Get-Credential.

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

### -DefaultExpirationPolicy

The default number of days after which new groups expire. A value of 0 means groups never expire.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultGroupApprover

The default approver who receives notifications for groups without owners. The value is stored as you type it. Get-Options setting name: DefaultGroupOwner.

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

### -DefaultGroupDeletionTimeAfterExpiry

The default number of days after expiry before a group is deleted.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultMaximumNumberOfMembers

The default maximum number of members for a group.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultMaximumNumberOfMembersToDisplay

The default maximum number of members to display.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultNumberOfOwnersToDisplay

The default number of owners to display.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultReportToMessageOrginator

The default for sending reports to the message originator. Enter the parameter name as spelled here. Specify True or False.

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

### -DefaultReportToOwner

The default for sending reports to the owner. Specify True or False.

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

### -DefaultRequestDeletionTime

The age in days after which old workflow requests are deleted.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultStartWithGlobalCatalogInQueryDesigner

Whether Query Designer starts with the global catalog. Specify True or False.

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

### -DefaultUnusedGroupsExpirationTime

The default number of days after which an unused distribution group expires.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DeleteEmpty

Whether to delete empty Dynasty child groups. Specify True or False.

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

### -DeleteExpiredGroups

Whether to delete expired groups automatically. Specify True or False. Get-Options setting name: GLMDeleteExpiredGroup.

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

### -DeleteNestedOrphanGroups

Whether to delete orphan nested groups. Specify True or False.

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

### -DeleteRequests

Whether to remove old workflow requests. Specify True or False.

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

### -DisplayNestedOwnership

Whether to show nested ownership in My Groups. Specify True or False.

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

### -DynastyManagerAsMember

Whether to add the manager of direct reports to the direct reports group. Specify True or False.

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

### -EmailProviderDomain

The domain name of an external email provider. It applies when ConfiguredExchange is 2.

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

### -EnforceOutOfBounds

The out-of-bounds enforcement setting. True nests membership into child groups at the member limit, and False doesn't update the membership. Specify True or False.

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

### -ExcludeOUs

The organizational unit exclusion setting for group expiration. True excludes the organizational units in IncludeExcludeOUs, and False applies expiration only to them. Specify True or False. Get-Options setting name: ExcludedOUs.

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

### -ExpireUnusedGroups

Whether to expire distribution groups that don't receive email. It applies to the group usage lifecycle. Specify True or False. Get-Options setting name: GLMExpireUnusedGroup.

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

### -FromEmailAddress

The sender email address for SMTP. Get-Options setting name: SMTPFromEmailAddress.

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

### -GenerateOnedayToExpiryReport

Whether to generate the report of groups that expire in 1 day. Specify True or False.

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

### -GenerateSevenDaysToExpiryReport

Whether to generate the report of groups that expire in 7 days. Specify True or False.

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

### -GenerateThirtyDaysToExpiryReport

Whether to generate the report of groups that expire in 30 days. Specify True or False.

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

### -GLmGroupDeletionInterval

The deletion interval for expired groups, in days.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -GroupNamePrefixes

One or more group name prefixes.

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -GroupUsageLifecycleEnabled

Whether to enable the group usage lifecycle. Specify True or False. Get-Options setting name: GUSIsLifecycleEnabled.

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

### -GUsExtendGroupsLife

The setting to extend the life of groups under the group usage lifecycle. Specify $true or $false. The cmdlet also sets GUsReduceGroupsLife to the opposite value.

```yaml
Type: System.Boolean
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

### -GUsReduceGroupsLife

The setting to reduce the life of groups under the group usage lifecycle. Specify $true or $false. The cmdlet also sets GUsExtendGroupsLife to the opposite value.

```yaml
Type: System.Boolean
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

### -GUsUnusedGroupsTime

The number of days that the group usage lifecycle uses to reduce the life of unused groups.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -GUsusedGroupsTime

The number of days that the group usage lifecycle uses to extend the life of used groups.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -HideMembership

Whether to hide group membership. Specify True or False.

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

### -IdentityStoreId

Identifier of an identity store. Use it with Credential to run the cmdlet in the context of that sign-in.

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

### -IncludeExcludeOUs

One or more organizational units for the exclusion list used by group expiration. See ExcludeOUs. Get-Options setting name: ExcludedOrganizationUnits.

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -InheritedAttrs

One or more attributes that child Dynasties inherit from their parent.

```yaml
Type: System.Collections.Generic.List`1[System.String]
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

### -IsSecurityGroupExpirationPluginEnabled

Whether to enable the security group expiration plug-in. Specify True or False.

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

### -KeepHistoryOption

How long to keep history records: 0 (all), 1 (30 days), 2 (60 days), 3 (90 days), 4 (120 days), 5 (6 months), 6 (1 year), 7 (2 years), or 8 (5 years). Other values cause an error.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -MaximumMembersToDisplay

The maximum number of members to display.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -MaximumOwnersToDisplay

The maximum number of additional owners setting. Get-Options setting name: MaximumAdditionalOwners.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -MinimumOwnersToDisplay

The minimum number of additional owners setting. Get-Options setting name: MinimumAdditionalOwners.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -NumberOfOwnersToDisplay

The number of owners to display.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -OutOfBoundsAlertEnabled

Whether to enable out-of-bounds alerts. Specify True or False.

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

### -OutOfBoundsMinimum

The membership count that works with OutOfBoundsPercentage for out-of-bounds exceptions.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -OutOfBoundsPercentage

The percentage of membership change for out-of-bounds exceptions.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PageSize

The page size for virtual grids.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PageSizeForVirtualGrids
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PasswordCenterSupportURL

The default URL of the online help for Password Center portals.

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

### -PasswordPortalUrl

The password portal URL.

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

### -SecurityToken

A claims principal under whose context the cmdlet runs.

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

### -SmartDLNotes

The notes text for Smart Groups.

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

### -SmtpPassword

The password for SMTP authentication, as a string. Don't enter a password directly into a script or command history.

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

### -SmtpPort

The SMTP server port number.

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
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SmtpServer

The SMTP server name.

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

### -SmtpSSLEnabled

Whether to use SSL for SMTP. Specify True or False.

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

### -SmtpUserName

The user name for SMTP authentication. Get-Options setting name: SMTPUser.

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

### -SupportEmail

The support email address.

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

### -SupportURL

The support URL.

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

### -UpdateChildren

Whether to update the child groups of a Dynasty when the Dynasty is updated. Specify True or False.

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

### -UseSmtpUserAuthentication

Whether to use SMTP user authentication. Specify True or False. Get-Options setting name: SMTPUserAuthenticationEnabled.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe objects with matching property names to the string setting parameters.

### System.Int32

You can pipe objects with matching property names to the numeric setting parameters.

### System.Collections.Generic.List[System.String]

You can pipe objects with matching property names to the list parameters.

### System.Boolean

You can pipe objects with matching property names to GUsExtendGroupsLife and GUsReduceGroupsLife.

## OUTPUTS

### System.String

After the save call, the cmdlet returns one line that starts with Status and one that starts with Message, each followed by :: and the value. A successful save has the status Successed. If you specify no setting that it can save, it returns "Please Enter Settings To Update". If an error occurs while it saves, it returns only the error message as text. A value that a parameter doesn't accept, such as a string other than True or False or a KeepHistoryOption outside 0-8, causes a parameter binding error.

### System.Collections.Generic.List[System.String]

A list object that follows the status lines. It can be empty. To check saved values, use Get-Options.

## NOTES

You must connect to an identity store before you run this cmdlet. The cmdlet changes the connected identity store.

You can't run this cmdlet while you're connected to a Netwrix Directory Manager (GroupID) provider identity store.

## RELATED LINKS

- [Get-Options](/docs/directorymanager/11.2/managementshell/identitystore/getoptions.md)
- [Set-OutOfBoundsSettings](/docs/directorymanager/11.2/managementshell/identitystore/setoutofboundssettings.md)
- [Set-Notifications](/docs/directorymanager/11.2/managementshell/identitystore/setnotifications.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
- [Set-GroupLifecycleOptions](/docs/directorymanager/11.2/managementshell/identitystore/setgrouplifecycleoptions.md)
