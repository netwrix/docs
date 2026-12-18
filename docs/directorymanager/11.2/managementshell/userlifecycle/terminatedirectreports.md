---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/userlifecycle/terminatedirectreports
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Terminate-DirectReports
description: "Terminates the direct reports that you specify for a manager in the connected identity store."
keywords:
  - Terminate-DirectReports
  - terminate users
  - direct reports
  - user lifecycle
  - Directory Manager PowerShell
sidebar_position: 40
---

# Terminate-DirectReports

## SYNOPSIS

Terminates direct reports of a manager.

## SYNTAX

### __AllParameterSets

```
Terminate-DirectReports -DirectReports <string[]> -Manager <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Terminate-DirectReports disables the accounts of direct reports of the manager that you specify, and can clear their manager.

Each user must be a current direct report of that manager. The command skips a user who is already disabled or has a pending termination request. It returns status objects that report the result and the users that it couldn't process.

## EXAMPLES

### Example 1: Terminate two direct reports

This example terminates two direct reports of a manager, and then reads the account state of one of them. In Active Directory, the account is disabled when the userAccountControl value includes the flag 2 (ACCOUNTDISABLE).

```powershell
Terminate-DirectReports -DirectReports "mlee","tbrown" -Manager "jsmith"
Get-User -Identity "mlee" -AttributesToLoad userAccountControl,manager
```

### Example 2: Terminate a direct report with another account

This example runs the command as another account in identity store 2, specifies users by distinguished name, and then reads the account state.

```powershell
$credential = Get-Credential
Terminate-DirectReports -DirectReports "CN=Maria Lee,OU=Sales,DC=example,DC=com" -Manager "CN=John Smith,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-User -Identity "CN=Maria Lee,OU=Sales,DC=example,DC=com" -AttributesToLoad userAccountControl,manager -IdentityStoreId 2 -Credential $credential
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

### -DirectReports

Specifies the direct reports to terminate. Enter the distinguished name, GUID, SID, sAMAccountName, or name of each user.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Reports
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

### -Manager

Specifies the current manager of the direct reports. Enter the distinguished name, GUID, SID, sAMAccountName, or name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ManagerId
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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String[]

You can pipe objects that have a DirectReports or Reports property and a Manager or ManagerId property.

### System.String

By property name, Manager binds from a Manager or ManagerId property.

## OUTPUTS

### Imanami.Groups.Management.Common.AttributeList+Status

Status objects with the status, message, and identity properties. The command returns one object for each user that it skips, and one object for the result of the request or for a failure. The status of the request result is a MessageType name, such as Successed, PartiallySuccessed, WorkflowTriggered, or Failed, and that object has no identity value. Skipped users and input failures have the Failed status. For a skipped user, the identity property contains the object GUID of the user. A permission failure has the Restricted status, with the manager as its identity.

## NOTES

You must connect to an identity store before you run this cmdlet.

Your Directory Manager role must have the permission to manage any profile. If you specify yourself as the manager, the permission to manage your own profile is also sufficient.

## RELATED LINKS

- [Transfer-DirectReports](/docs/directorymanager/11.2/managementshell/userlifecycle/transferdirectreports.md)
- [Reinstate-User](/docs/directorymanager/11.2/managementshell/userlifecycle/reinstateuser.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
