---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-IdentityStore
description: "Changes the settings of an identity store, such as roles, group lifecycle, history, password options, and authentication."
keywords:
  - Set-IdentityStore
  - modify identity store
  - group lifecycle policy
  - security roles
  - password policy
  - Management Shell cmdlet
sidebar_position: 160
---

# Set-IdentityStore

## SYNOPSIS

Changes the settings of an identity store.

## SYNTAX

### Secure credential

```
Set-IdentityStore -IdentityStoreName <string> -Credential <pscredential> [-NewName <string>]
 [-StoreDescription <string>] [-StoreEnabled <bool>] [-RoleOperation <string>] [-RoleName <string>]
 [-RoleDescription <string>] [-RolePriority <string>] [-RoleCriteriaScope <CriteriaScope>]
 [-RoleCriteriaDN <string>] [-RoleCriteriaOperator <JoiningOperator>]
 [-RoleCriteriaFilters <string[][]>] [-RolePermissions <string[]>] [-RoleNameToCopy <string>]
 [-DefaultAllowRolePermissions] [-RoleReadonly] [-RoleSystemOnly] [-RoleDisabled]
 [-GroupExpiryQuantity <string>] [-GroupExpiryUnit <ExpirationPolicyUnit>]
 [-GlmContainersPolicy <GLContainersPolicy>] [-GlmContainers <string[]>]
 [-GlmContainersOperation <string>] [-EnableSecurityGroupsExpiry] [-DisableSecurityGroupsExpiry]
 [-EnableExpiredGroupDeletion] [-ExpiredGroupsDeletionInterval <string>]
 [-DisableExpiredGroupDeletion] [-EnableGUSLifecycle]
 [-GroupExtensionPolicy <GUSGroupExtensionPolicy>] [-GroupLifeDays <string>] [-DisableGUSLifecycle]
 [-EnableGroupAttestation] [-DisableGroupAttestation] [-DefaultApprover <string>]
 [-GlmNotifyOwnersXDaysBeforeOperation <string>] [-GlmNotifyOwnersXDaysBefore <string[]>]
 [-GlmEnableNotificationOfTodaysExpiry] [-GlmDisableNotificationOfTodaysExpiry]
 [-PrefixOperation <string>] [-Prefixes <string[]>] [-HistoryTrackingOption <TrackHistory>]
 [-HistoryActionsOperation <string>] [-HistorySelectedActions <HistoryAction[]>]
 [-HistoryRetention <KeepHistory>] [-FileLoggingEvent <string>] [-WindowsLoggingEvent <string>]
 [-MaximumMembersPerGroup <string>]
 [-WhenGroupMembershipThresholdReach <OutOfBoundsThresholdReachedAction>]
 [-EnableOrphanGroupsDeletion] [-DisableOrphanGroupsDeletion] [-EnableOutOfBoundsAlerts]
 [-DisableOutOfBoundsAlerts] [-MembershipCountThreshold <string>]
 [-MembershipPercentageThreshold <string>] [-ProfileValidationGroupDN <string>]
 [-RegularProfileValidationLifecycle <string>] [-EnableNewProfileValidationLifecycle]
 [-DisableNewProfileValidationLifecycle] [-NewProfileValidationLifecycle <string>]
 [-ProfileValidationReminderOperation <string>] [-ProfileValidationReminders <string[][]>]
 [-ProfileValidationExtensionPeriod <string>] [-EnableAttributeUpdation] [-DisableAttributeUpdation]
 [-ProfileValidationAttributeName <string>] [-ProfileValidationAttributeValue <string>]
 [-EnableValidationDateRemoval] [-DisableValidationDateRemoval]
 [-ValidationDateRemovalInterval <string>] [-EnrollmentEnabled <bool>]
 [-AuthenticationTypeOperation <string>] [-AuthenticationType <string[]>]
 [-QuestionOperation <string>] [-SecurityQuestions <string[]>]
 [-PasswordExceptionOperation <string>] [-PasswordExceptions <string[][]>]
 [-PasswordRuleOperation <string>] [-PasswordRules <string[]>]
 [-DisallowingPasswordExceptionFilePath <string>] [-EnableSWAuthenticationViaSecurityQuestions]
 [-DisableSWAuthenticationViaSecurityQuestions] [-SWAQuestionsOperation <string>]
 [-SWAQuestions <string[][]>] [-EnableSWAuthenticationViaMobile] [-DisableSWAuthenticationViaMobile]
 [-SWAMobileAttribute <string>] [-EnableSWAuthetnicationViaEmail] [-DisableSWAuthenticationViaEmail]
 [-SWEmailAttribute <string>] [-SWAuthenticationFactor <string>]
```

### Plain text

```
Set-IdentityStore -IdentityStoreName <string> -UserName <string> [-NewName <string>]
 [-StoreDescription <string>] [-Password <string>] [-StoreEnabled <bool>] [-RoleOperation <string>]
 [-RoleName <string>] [-RoleDescription <string>] [-RolePriority <string>]
 [-RoleCriteriaScope <CriteriaScope>] [-RoleCriteriaDN <string>]
 [-RoleCriteriaOperator <JoiningOperator>] [-RoleCriteriaFilters <string[][]>]
 [-RolePermissions <string[]>] [-RoleNameToCopy <string>] [-DefaultAllowRolePermissions]
 [-RoleReadonly] [-RoleSystemOnly] [-RoleDisabled] [-GroupExpiryQuantity <string>]
 [-GroupExpiryUnit <ExpirationPolicyUnit>] [-GlmContainersPolicy <GLContainersPolicy>]
 [-GlmContainers <string[]>] [-GlmContainersOperation <string>] [-EnableSecurityGroupsExpiry]
 [-DisableSecurityGroupsExpiry] [-EnableExpiredGroupDeletion]
 [-ExpiredGroupsDeletionInterval <string>] [-DisableExpiredGroupDeletion] [-EnableGUSLifecycle]
 [-GroupExtensionPolicy <GUSGroupExtensionPolicy>] [-GroupLifeDays <string>] [-DisableGUSLifecycle]
 [-EnableGroupAttestation] [-DisableGroupAttestation] [-DefaultApprover <string>]
 [-GlmNotifyOwnersXDaysBeforeOperation <string>] [-GlmNotifyOwnersXDaysBefore <string[]>]
 [-GlmEnableNotificationOfTodaysExpiry] [-GlmDisableNotificationOfTodaysExpiry]
 [-PrefixOperation <string>] [-Prefixes <string[]>] [-HistoryTrackingOption <TrackHistory>]
 [-HistoryActionsOperation <string>] [-HistorySelectedActions <HistoryAction[]>]
 [-HistoryRetention <KeepHistory>] [-FileLoggingEvent <string>] [-WindowsLoggingEvent <string>]
 [-MaximumMembersPerGroup <string>]
 [-WhenGroupMembershipThresholdReach <OutOfBoundsThresholdReachedAction>]
 [-EnableOrphanGroupsDeletion] [-DisableOrphanGroupsDeletion] [-EnableOutOfBoundsAlerts]
 [-DisableOutOfBoundsAlerts] [-MembershipCountThreshold <string>]
 [-MembershipPercentageThreshold <string>] [-ProfileValidationGroupDN <string>]
 [-RegularProfileValidationLifecycle <string>] [-EnableNewProfileValidationLifecycle]
 [-DisableNewProfileValidationLifecycle] [-NewProfileValidationLifecycle <string>]
 [-ProfileValidationReminderOperation <string>] [-ProfileValidationReminders <string[][]>]
 [-ProfileValidationExtensionPeriod <string>] [-EnableAttributeUpdation] [-DisableAttributeUpdation]
 [-ProfileValidationAttributeName <string>] [-ProfileValidationAttributeValue <string>]
 [-EnableValidationDateRemoval] [-DisableValidationDateRemoval]
 [-ValidationDateRemovalInterval <string>] [-EnrollmentEnabled <bool>]
 [-AuthenticationTypeOperation <string>] [-AuthenticationType <string[]>]
 [-QuestionOperation <string>] [-SecurityQuestions <string[]>]
 [-PasswordExceptionOperation <string>] [-PasswordExceptions <string[][]>]
 [-PasswordRuleOperation <string>] [-PasswordRules <string[]>]
 [-DisallowingPasswordExceptionFilePath <string>] [-EnableSWAuthenticationViaSecurityQuestions]
 [-DisableSWAuthenticationViaSecurityQuestions] [-SWAQuestionsOperation <string>]
 [-SWAQuestions <string[][]>] [-EnableSWAuthenticationViaMobile] [-DisableSWAuthenticationViaMobile]
 [-SWAMobileAttribute <string>] [-EnableSWAuthetnicationViaEmail] [-DisableSWAuthenticationViaEmail]
 [-SWEmailAttribute <string>] [-SWAuthenticationFactor <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-IdentityStore overwrites settings of an identity store, including its saved service account, and it can delete security roles, list entries, and questions. You can change the name, description, and state of the store, and its security roles, group lifecycle, group name prefixes, history, logging, group membership limits, profile validation, authentication, security questions, and password options.

Every time you run the command, you must supply the service account with Credential, or with UserName and Password. The command tests the connection with these values. If the test fails, it doesn't update the store. Otherwise, it saves the credential and replaces the stored connection settings with the values from the credential and the parameters for the store type.

The parameters for the store type are dynamic. They depend on the type of the store that IdentityStoreName identifies:

- Active Directory: Domain.
- Microsoft Entra ID: Domain and AppId.
- Google Workspace: AdminUsername and P12CertificatePath.

To get schema attribute names for parameters that need them, use Get-SchemaAttributes.

## EXAMPLES

### Example 1: Rename an identity store and change its description

This example renames the AdStore9 Active Directory identity store, which requires Domain, sets its description, and then reads back the store by its new name.

```powershell
$credential = Get-Credential
Set-IdentityStore -IdentityStoreName AdStore9 -Credential $credential -Domain example.com -NewName AdStore9_renamed -StoreDescription 'Primary store'
Get-IdentityStore -IdentityStoreName AdStore9_renamed | Select-Object -Property Name,Description
```

### Example 2: Track selected history actions

This example sets the tracking option of AdStore9 to Selected_Actions, adds additional owner changes, expiration policy changes, and group expiry and renewal to the list of tracked actions, keeps history for the last 120 days, and then reads back the history settings.

```powershell
$credential = Get-Credential
Set-IdentityStore -IdentityStoreName AdStore9 -Credential $credential -Domain example.com -HistoryTrackingOption Selected_Actions -HistoryActionsOperation add -HistorySelectedActions AdditionalOwnerChange,ExpirationPolicyChange,GroupExpireRenew -HistoryRetention Last_120_Days
(Get-IdentityStore -IdentityStoreName AdStore9).HistoryConfiguration
```

### Example 3: Set the group expiration policy

This example sets the default group expiration policy of AdStore9 to 10 months, and then reads back the group lifecycle settings.

```powershell
$credential = Get-Credential
Set-IdentityStore -IdentityStoreName AdStore9 -Credential $credential -Domain example.com -GroupExpiryQuantity 10 -GroupExpiryUnit Months
(Get-IdentityStore -IdentityStoreName AdStore9).GroupLifecycleConfigurations
```

## PARAMETERS

### -AdminUsername

Specifies the user name of the Google Workspace administrator. This dynamic parameter is available, and required, only for Google Workspace identity stores.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -AppId

Specifies the application ID of the Directory Manager application in Microsoft Entra ID. This dynamic parameter is available, and required, only for Microsoft Entra ID identity stores.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -AuthenticationType

Specifies one or more authentication types: Security Questions, SMS Verification, Email Verification, Authenticator, Link Account, PhoneID, YubiKey, or WindowHello. Use it with AuthenticationTypeOperation. SMS Verification requires an SMS configuration, and Email Verification requires an SMTP server. The command also enables or disables the type for each security role of the store that has the type. Disabling a type also turns off its enforcement for those roles, and the command can lower the minimum number of authentication factors of a role to fit the types that remain. You can pipe values to the cmdlet.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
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

### -AuthenticationTypeOperation

Specifies whether to enable or disable the types in AuthenticationType. The accepted values are enable and disbale. To disable a type, enter disbale, spelled this way.

```yaml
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
- enable
- disbale
HelpMessage: ''
```

### -Credential

Specifies the service account of the identity store as a PSCredential object. The command tests the credential and saves it as the service account of the store. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Secure credential
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -DefaultAllowRolePermissions

Grants the new role all permissions except those in RolePermissions. Without this switch, the role is denied all permissions except those in RolePermissions.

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

### -DefaultApprover

Specifies the distinguished name of the user or group that's the default approver. If the value isn't recognized, the command displays a warning and doesn't change the approver. An empty string clears the value.

```yaml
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

### -DisableAttributeUpdation

Turns off the attribute update and clears the saved attribute name and value. Don't use it with EnableAttributeUpdation.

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

### -DisableExpiredGroupDeletion

Turns off deletion of expired groups. Don't use it with EnableExpiredGroupDeletion.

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

### -DisableGroupAttestation

Turns off group attestation. Don't use it with EnableGroupAttestation.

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

### -DisableGUSLifecycle

Turns off the group usage lifecycle. Don't use it with EnableGUSLifecycle.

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

### -DisableNewProfileValidationLifecycle

Turns off the lifecycle for new profile validation. Don't use it with EnableNewProfileValidationLifecycle or NewProfileValidationLifecycle.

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

### -DisableOrphanGroupsDeletion

Turns off deletion of nested orphan groups. Don't use it with EnableOrphanGroupsDeletion.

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

### -DisableOutOfBoundsAlerts

Turns off out-of-bounds alerts. The membership thresholds don't take effect while alerts are off. Don't use it with EnableOutOfBoundsAlerts.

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

### -DisableSecurityGroupsExpiry

Turns off expiry of security groups. Don't use it with EnableSecurityGroupsExpiry.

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

### -DisableSWAuthenticationViaEmail

Turns off second-way authentication through email. Don't use it with EnableSWAuthetnicationViaEmail.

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

### -DisableSWAuthenticationViaMobile

Turns off second-way authentication through a mobile number. Don't use it with EnableSWAuthenticationViaMobile.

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

### -DisableSWAuthenticationViaSecurityQuestions

Turns off second-way authentication through security questions. Don't use it with EnableSWAuthenticationViaSecurityQuestions.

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

### -DisableValidationDateRemoval

Turns off removal of the validation date. Don't use it with EnableValidationDateRemoval.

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

### -DisallowingPasswordExceptionFilePath

Specifies the path of a password exception list file. The file must exist. The command turns on the list and saves the path. An empty string turns off the list and clears the path.

```yaml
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

### -Domain

Specifies the domain of the identity store. This dynamic parameter is available, and required, for Active Directory and Microsoft Entra ID identity stores. It accepts pipeline input by property name only for Active Directory. For Active Directory, a domain in the DOMAIN\user or user@domain form of the user name is used instead of this value.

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

### -EnableAttributeUpdation

Turns on the update of an attribute for profile validation. Specify ProfileValidationAttributeName and ProfileValidationAttributeValue. Don't use it with DisableAttributeUpdation.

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

### -EnableExpiredGroupDeletion

Turns on deletion of expired groups. A deletion interval is required. Don't use it with DisableExpiredGroupDeletion.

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

### -EnableGroupAttestation

Turns on group attestation. Don't use it with DisableGroupAttestation.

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

### -EnableGUSLifecycle

Turns on the group usage lifecycle. An extension policy and a number of days are required. Don't use it with DisableGUSLifecycle.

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

### -EnableNewProfileValidationLifecycle

Turns on the lifecycle for new profile validation. Specify NewProfileValidationLifecycle unless the store already has a value. Don't use it with DisableNewProfileValidationLifecycle.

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

### -EnableOrphanGroupsDeletion

Turns on deletion of nested orphan groups. Don't use it with DisableOrphanGroupsDeletion.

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

### -EnableOutOfBoundsAlerts

Turns on out-of-bounds alerts. Alerts require a configured SMTP server. Don't use it with DisableOutOfBoundsAlerts.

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

### -EnableSecurityGroupsExpiry

Turns on expiry of security groups. Don't use it with DisableSecurityGroupsExpiry.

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

### -EnableSWAuthenticationViaMobile

Turns on second-way authentication through a mobile number. A mobile attribute must be saved already or specified with SWAMobileAttribute. Don't use it with DisableSWAuthenticationViaMobile.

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

### -EnableSWAuthenticationViaSecurityQuestions

Turns on second-way authentication through security questions. The store must have schema-based questions, or you must add them in the same command with SWAQuestionsOperation. Don't use it with DisableSWAuthenticationViaSecurityQuestions.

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

### -EnableSWAuthetnicationViaEmail

Turns on second-way authentication through email. The parameter name is spelled this way. An email attribute must be saved already or specified with SWEmailAttribute. Don't use it with DisableSWAuthenticationViaEmail.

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

### -EnableValidationDateRemoval

Turns on removal of the validation date. When the removal is off, you must also specify ValidationDateRemovalInterval. Don't use it with DisableValidationDateRemoval.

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

### -EnrollmentEnabled

Specifies whether enrollment is enabled: $true or $false.

```yaml
Type: System.Nullable`1[System.Boolean]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ExpiredGroupsDeletionInterval

Specifies the interval, in days, for deletion of expired groups. The command ignores it with DisableExpiredGroupDeletion.

```yaml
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

### -FileLoggingEvent

Specifies the file logging level: All, Debug, Info, Warn, Error, or Off. The command writes logging levels to configuration files in the Management Shell installation folder.

```yaml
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
- All
- Debug
- Info
- Warn
- Error
- Off
HelpMessage: ''
```

### -GlmContainers

Specifies containers for GlmContainersOperation. For add, specify distinguished names of containers in the identity store. The command skips, with a warning, values that aren't recognized or are already in the list.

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

### -GlmContainersOperation

Specifies how to change the group lifecycle container list: add, remove, or remove all. Required when you specify GlmContainers. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -GlmContainersPolicy

Specifies the group lifecycle containers policy: Exclude or Include.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.GLContainersPolicy]
DefaultValue: ''
SupportsWildcards: false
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
- Exclude
- Include
HelpMessage: ''
```

### -GlmDisableNotificationOfTodaysExpiry

Turns off the notification for groups that expire today. Don't use it with GlmEnableNotificationOfTodaysExpiry.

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

### -GlmEnableNotificationOfTodaysExpiry

Turns on the notification for groups that expire today. Don't use it with GlmDisableNotificationOfTodaysExpiry.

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

### -GlmNotifyOwnersXDaysBefore

Specifies one or more numbers of days before expiry: 1, 7, or 30. Use it with GlmNotifyOwnersXDaysBeforeOperation.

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
- '1'
- '7'
- '30'
HelpMessage: ''
```

### -GlmNotifyOwnersXDaysBeforeOperation

Specifies how to change the days on which owners are notified before groups expire: add, remove, or remove all. With add or remove, also specify GlmNotifyOwnersXDaysBefore. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -GroupExpiryQuantity

Specifies the quantity for the default group expiration policy, as a whole number. With GroupExpiryUnit, the quantity must be from 1 to 998. Without GroupExpiryUnit, the value is a number of days, which the command converts to the largest whole unit (years, months, weeks, or days); the converted quantity must be from 1 to 998.

```yaml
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

### -GroupExpiryUnit

Specifies the unit for the default group expiration policy: Never, Days, Weeks, Months, Years, or Indefinite. Use it with GroupExpiryQuantity. To set groups to never expire, specify Never without a quantity. Indefinite with GroupExpiryQuantity also sets groups to never expire. A month counts as 30 days, and a year as 365 days.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.ExpirationPolicyUnit]
DefaultValue: ''
SupportsWildcards: false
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
- Never
- Days
- Weeks
- Months
- Years
- Indefinite
HelpMessage: ''
```

### -GroupExtensionPolicy

Specifies the group usage lifecycle policy: Extend or Reduce the life of a group. The command ignores it with DisableGUSLifecycle.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.GUSGroupExtensionPolicy]
DefaultValue: ''
SupportsWildcards: false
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
- Extend
- Reduce
HelpMessage: ''
```

### -GroupLifeDays

Specifies the number of days for the group usage lifecycle. The command saves the value for both used and unused groups. The command ignores it with DisableGUSLifecycle.

```yaml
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

### -HistoryActionsOperation

Specifies how to change the list of tracked actions: add, remove, or remove all. Use it with HistorySelectedActions, and with HistoryTrackingOption set to Selected_Actions. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -HistoryRetention

Specifies how long history is kept: All, Last_30_Days, Last_60_Days, Last_90_Days, Last_120_Days, Last_6_Months, Last_1_Year, Last_2_Years, or Last_5_Years.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.KeepHistory]
DefaultValue: ''
SupportsWildcards: false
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
- All
- Last_30_Days
- Last_60_Days
- Last_90_Days
- Last_120_Days
- Last_6_Months
- Last_1_Year
- Last_2_Years
- Last_5_Years
HelpMessage: ''
```

### -HistorySelectedActions

Specifies the actions to add or remove: OwnershipChange, AdditionalOwnerChange, ExpirationPolicyChange, GroupExpireRenew, QueryChange, SecurityTypeChange, ObjectCreated, ObjectDeleted, IdentityStoreHistory, SecurityRolesHistory, or WorkflowsHistory. Use it with HistoryActionsOperation.

```yaml
Type: Imanami.Groups.Management.Commands.NewCommands.Common.Enums.HistoryAction[]
DefaultValue: ''
SupportsWildcards: false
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
- OwnershipChange
- AdditionalOwnerChange
- ExpirationPolicyChange
- GroupExpireRenew
- QueryChange
- SecurityTypeChange
- ObjectCreated
- ObjectDeleted
- IdentityStoreHistory
- SecurityRolesHistory
- WorkflowsHistory
HelpMessage: ''
```

### -HistoryTrackingOption

Specifies what history tracks: Nothing, All_Actions, or Selected_Actions.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.TrackHistory]
DefaultValue: ''
SupportsWildcards: false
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
- Nothing
- All_Actions
- Selected_Actions
HelpMessage: ''
```

### -IdentityStoreName

Specifies the name of the identity store to change. The name isn't case-sensitive.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -MaximumMembersPerGroup

Specifies the default maximum number of members in a group, as a whole number.

```yaml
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

### -MembershipCountThreshold

Specifies the minimum membership count for out-of-bounds alerts, as a whole number.

```yaml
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

### -MembershipPercentageThreshold

Specifies the percentage of membership change for out-of-bounds alerts, from 1 to 100.

```yaml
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

### -NewName

Specifies a new name for the identity store. The name must not belong to another identity store.

```yaml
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

### -NewProfileValidationLifecycle

Specifies the validation lifecycle for new profiles in days, from 1 to 100.

```yaml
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

### -P12CertificatePath

Specifies the path of the .p12 certificate file. This dynamic parameter is available, and required, only for Google Workspace identity stores.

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
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Password

Specifies the service account password in plain text. Required when you use UserName. To avoid plain text, use Credential.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain text
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PasswordExceptionOperation

Specifies how to change the password exceptions: add, remove, or remove all. Use it with PasswordExceptions. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -PasswordExceptions

Specifies password exceptions as arrays of two strings: a type and a value. The types are equals, startswith, endswith, contains, and regexp. Enter the type in lowercase. For example: @('contains','123R'). For remove, you can specify only a type to remove all exceptions of that type. Use it with PasswordExceptionOperation.

```yaml
Type: System.String[][]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -PasswordRuleOperation

Specifies how to change the password rules: add, remove, or remove all. Use it with PasswordRules. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -PasswordRules

Specifies regular expressions that are the password rules to add or remove. Use it with PasswordRuleOperation.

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

### -Prefixes

Specifies the prefixes to add or remove. Required when PrefixOperation is add or remove. Use it with PrefixOperation.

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

### -PrefixOperation

Specifies how to change the group name prefixes: add, remove, or remove all. Use it with Prefixes. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -ProfileValidationAttributeName

Specifies the attribute to update. It must be a single-valued text attribute in the identity store schema. The attributes cn and userAccountControl, and names that start with IMG, IMSG, or X, aren't allowed. Specify it together with ProfileValidationAttributeValue, because the command replaces both saved values.

```yaml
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

### -ProfileValidationAttributeValue

Specifies the value to write to the attribute. Specify it together with ProfileValidationAttributeName.

```yaml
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

### -ProfileValidationExtensionPeriod

Specifies the profile validation extension period in days, from 1 to 7.

```yaml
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

### -ProfileValidationGroupDN

Specifies the distinguished name of the group that profile validation applies to. The value must identify a group. An empty string clears the group.

```yaml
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

### -ProfileValidationReminderOperation

Specifies how to change the profile validation reminders: add or remove. Use it with ProfileValidationReminders.

```yaml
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
- add
- remove
HelpMessage: ''
```

### -ProfileValidationReminders

Specifies reminders as arrays of two values: a name and a number of days from 0 to 100. For example: @('fourth',45). For add, each name and number of days must be unique. For remove, the command removes reminders that match either a name or a number of days.

```yaml
Type: System.String[][]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -QuestionOperation

Specifies how to change the security questions: add, remove, or remove all. Use it with SecurityQuestions. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -RegularProfileValidationLifecycle

Specifies the regular profile validation lifecycle in days, from 1 to 100.

```yaml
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

### -RoleCriteriaDN

Specifies the distinguished name of the group or container that's the criteria of the new role. Use it with RoleCriteriaScope.

```yaml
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

### -RoleCriteriaFilters

Specifies client filters for the new role. Each filter is an array of three strings: the filter basis (name or type), the operator ("is exactly" or "is not"), and a client name or client type that's available for the identity store. For example: `@('type','is not','managementshell')`.

```yaml
Type: System.String[][]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -RoleCriteriaOperator

Specifies how the criteria filters of the new role are combined: And or Or.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.JoiningOperator]
DefaultValue: And
SupportsWildcards: false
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
- Or
- And
HelpMessage: ''
```

### -RoleCriteriaScope

Specifies the type of object that's the criteria of the new role: Group or Container. Required when RoleOperation is add and you don't specify RoleNameToCopy.

```yaml
Type: System.Nullable`1[Imanami.GroupID.DataTransferObjects.Enums.CriteriaScope]
DefaultValue: ''
SupportsWildcards: false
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
- Group
- Container
HelpMessage: ''
```

### -RoleDescription

Specifies a description for the new role.

```yaml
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

### -RoleDisabled

Creates the new role as disabled.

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

### -RoleName

Specifies the name of the security role. Required with RoleOperation. For add, the name must be unique in the identity store.

```yaml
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

### -RoleNameToCopy

Specifies an existing role to copy. The new role takes the name from RoleName and the priority from RolePriority, and copies its other settings from this role.

```yaml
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

### -RoleOperation

Specifies the security role operation: add, remove, or remove all. Enter the value in lowercase. add creates a role, remove deletes the role that RoleName names, and remove all deletes all roles of the store. You must specify RoleName with every value. Put quotation marks around remove all.

```yaml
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
- add
- remove
- remove all
HelpMessage: ''
```

### -RolePermissions

Specifies role permission names. Without DefaultAllowRolePermissions, the new role is granted only these permissions. With DefaultAllowRolePermissions, the new role is granted all permissions except these. To get the names, use Get-RolePermissionNames.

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

### -RolePriority

Specifies the priority of the new role, from 1 to 99. Required when RoleOperation is add. The priority must be unique in the identity store.

```yaml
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

### -RoleReadonly

Marks the new role as read-only.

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

### -RoleSystemOnly

Marks the new role as system only.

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

### -SecurityQuestions

Specifies the text of the security questions to add or remove. Use it with QuestionOperation.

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

### -StoreDescription

Specifies a new description for the identity store.

```yaml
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

### -StoreEnabled

Specifies whether the identity store is enabled: $true or $false.

```yaml
Type: System.Nullable`1[System.Boolean]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SWAMobileAttribute

Specifies the schema attribute for second-way authentication through a mobile number. The attribute must exist in the schema.

```yaml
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

### -SWAQuestions

Specifies schema-based questions. For add, specify arrays of two strings: the question and a schema attribute. For example: @('Question text','info'). The command skips, with a warning, a question whose attribute doesn't exist or that duplicates a question or attribute. For remove, you can also specify only the question text or the attribute. Use it with SWAQuestionsOperation.

```yaml
Type: System.String[][]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SWAQuestionsOperation

Specifies how to change the schema-based security questions: add or remove. Use it with SWAQuestions.

```yaml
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
- add
- remove
HelpMessage: ''
```

### -SWAuthenticationFactor

Specifies the minimum number of second-way authentication factors. The value must be at least 1 and can't exceed the number of enabled second-way methods. If no method is enabled, the maximum is 1.

```yaml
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

### -SWEmailAttribute

Specifies the schema attribute for second-way authentication through email. The attribute must exist in the schema.

```yaml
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

### -UserName

Specifies the service account user name. The command saves it as the service account of the store. Use it with Password.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: Plain text
  Position: Named
  IsRequired: true
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ValidationDateRemovalInterval

Specifies the number of days after which the validation date is removed, as a whole number. Specifying the interval turns the removal on.

```yaml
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

### -WhenGroupMembershipThresholdReach

Specifies the action when a group reaches the maximum number of members: PreventUpdation (prevent the membership update) or NestIntoChildGroups.

```yaml
Type: System.Nullable`1[Imanami.Groups.Management.Commands.NewCommands.Common.Enums.OutOfBoundsThresholdReachedAction]
DefaultValue: ''
SupportsWildcards: false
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
- PreventUpdation
- NestIntoChildGroups
HelpMessage: ''
```

### -WindowsLoggingEvent

Specifies the Windows logging level: FailureAudit, SuccessAudit, Info, Warn, or Error.

```yaml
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
- FailureAudit
- SuccessAudit
- Info
- Warn
- Error
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String[]

You can pipe authentication type names to the AuthenticationType parameter. An object can also supply them through an AuthenticationType property. For an Active Directory store, an object can supply Domain through a Domain property.

## OUTPUTS

### System.String

Returns a message that states that the identity store has been updated. Some conditions also produce warnings. If the command fails while it runs, it writes the error message to the output as text.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
- [New-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/newidentitystore.md)
- [Set-History](/docs/directorymanager/11.2/managementshell/identitystore/sethistory.md)
- [Set-GroupNamePrefixes](/docs/directorymanager/11.2/managementshell/identitystore/setgroupnameprefixes.md)
- [Get-IdentityStoreAuthenticationTypes](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreauthenticationtypes.md)
- [Get-RolePermissionNames](/docs/directorymanager/11.2/managementshell/identitystore/getrolepermissionnames.md)
- [Get-SchemaAttributes](/docs/directorymanager/11.2/managementshell/identitystore/getschemaattributes.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
