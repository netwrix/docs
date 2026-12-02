---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/userlifecycle/transferdirectreports
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Transfer-DirectReports
description: "Starts the transfer of a manager's direct reports in the connected identity store."
keywords:
  - Transfer-DirectReports
  - transfer direct reports
  - user lifecycle
  - Directory Manager PowerShell
sidebar_position: 50
---

# Transfer-DirectReports

## SYNOPSIS

Starts the transfer of a manager's direct reports.

## SYNTAX

### __AllParameterSets

```
Transfer-DirectReports -DirectReports <string[]> -Manager <string> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Transfer-DirectReports starts the transfer of the direct reports that you specify, which can clear the current manager of those users.

Use Manager to specify the current manager. The command has no parameter for a new manager. Each user must be a current direct report of that manager. The command skips a user who already has a transfer request. It returns status objects that report the result and the users that it couldn't process.

## EXAMPLES

### Example 1: Start the transfer of two direct reports

This example starts the transfer of two direct reports of a manager, and then reads the manager of one of them.

```powershell
Transfer-DirectReports -DirectReports "mlee","tbrown" -Manager "jsmith"
Get-User -Identity "mlee" -AttributesToLoad manager
```

### Example 2: Start a transfer with another account

This example runs the command as another account in identity store 2, specifies users by distinguished name, and then reads the manager.

```powershell
$credential = Get-Credential
Transfer-DirectReports -DirectReports "CN=Maria Lee,OU=Sales,DC=example,DC=com" -Manager "CN=John Smith,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-User -Identity "CN=Maria Lee,OU=Sales,DC=example,DC=com" -AttributesToLoad manager -IdentityStoreId 2 -Credential $credential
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

Specifies the direct reports to transfer. Enter the distinguished name, GUID, SID, sAMAccountName, or name of each user.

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

Status objects with the status, message, and identity properties. The command returns one object for each user that it skips, and one object for the result of the request or for a failure. The status of the request result is a MessageType name, such as Successed, PartiallySuccessed, WorkflowTriggered, or Failed, and that object has no identity value. Skipped users and input failures have the Failed status. For a skipped user, the identity property contains the object GUID of the user. A permission failure has the Restricted status.

## NOTES

You must connect to an identity store before you run this cmdlet.

Your Directory Manager role must have the permission to manage any profile. If you specify yourself as the manager, the permission to manage your own profile is also sufficient.

## RELATED LINKS

- [Terminate-DirectReports](/docs/directorymanager/11.2/managementshell/userlifecycle/terminatedirectreports.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
- [Set-User](/docs/directorymanager/11.2/managementshell/user/setuser.md)
