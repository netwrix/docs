---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/membership/setobject
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-Object
description: "Changes common attributes, such as department, description, or custom attributes, on a user, group, or contact."
keywords:
  - Set-Object
  - modify directory object
  - custom attributes
  - Directory Manager PowerShell
sidebar_position: 50
---

# Set-Object

## SYNOPSIS

Changes attributes of a user, group, or contact.

## SYNTAX

### __AllParameterSets

```
Set-Object [-Identity <string>] [-Department <string>] [-Company <string>] [-Assistant <string>]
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

Set-Object overwrites the current value of each attribute that you specify on a user, group, or contact. Attributes that you don't specify keep their values. To clear a text attribute such as a custom attribute, pass an empty string.

Identify the object with Identity and specify at least one attribute parameter. If you specify no attribute, the command returns the text "Please provide an attribute" and changes nothing. If a workflow applies to the change, the command reports that the request was triggered.

## EXAMPLES

### Example 1: Change a user's department and company

This example sets the department and company of a user and then reads them back.

```powershell
$user = "CN=Sonia Iqbal,OU=Users,DC=example,DC=com"
Set-Object -Identity $user -Department "Recruiting" -Company "Example"
Get-Object -Identity $user -AttributesToLoad "department","company"
```

### Example 2: Change a group's description and notes

This example sets the description and notes of a group and then reads them back.

```powershell
$group = "CN=Event Management,OU=Recruiting,DC=example,DC=com"
Set-Object -Identity $group -Description "Event planning team" -Notes "Reviewed by HR"
Get-Object -Identity $group -AttributesToLoad "description","info"
```

### Example 3: Set one custom attribute and clear another

This example sets custom attribute 1, clears custom attribute 2 with an empty string, and then reads both attributes.

```powershell
$user = "CN=Sonia Iqbal,OU=Users,DC=example,DC=com"
Set-Object -Identity $user -CustomAttribute1 "EMEA" -CustomAttribute2 ""
Get-Object -Identity $user -AttributesToLoad "extensionAttribute1","extensionAttribute2"
```

## PARAMETERS

### -AdministrativeNotes

Specifies the administrative notes. The command writes it to the adminDescription attribute.

```yaml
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

Specifies the alias of the object. On an Exchange messaging system, the value must follow the Exchange alias rules.

```yaml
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

Specifies the assistant. The command writes it to the assistant attribute.

```yaml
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

### -Company

Specifies the company. The command writes it to the company attribute.

```yaml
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

Specifies the value of custom attribute 1. The command writes it to the extensionAttribute1 attribute.

```yaml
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

Specifies the value of custom attribute 10. The command writes it to the extensionAttribute10 attribute.

```yaml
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

Specifies the value of custom attribute 11. The command writes it to the extensionAttribute11 attribute.

```yaml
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

Specifies the value of custom attribute 12. The command writes it to the extensionAttribute12 attribute.

```yaml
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

Specifies the value of custom attribute 13. The command writes it to the extensionAttribute13 attribute.

```yaml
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

Specifies the value of custom attribute 14. The command writes it to the extensionAttribute14 attribute.

```yaml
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

Specifies the value of custom attribute 15. The command writes it to the extensionAttribute15 attribute.

```yaml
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

Specifies the value of custom attribute 2. The command writes it to the extensionAttribute2 attribute.

```yaml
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

Specifies the value of custom attribute 3. The command writes it to the extensionAttribute3 attribute.

```yaml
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

Specifies the value of custom attribute 4. The command writes it to the extensionAttribute4 attribute.

```yaml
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

Specifies the value of custom attribute 5. The command writes it to the extensionAttribute5 attribute.

```yaml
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

Specifies the value of custom attribute 6. The command writes it to the extensionAttribute6 attribute.

```yaml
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

Specifies the value of custom attribute 7. The command writes it to the extensionAttribute7 attribute.

```yaml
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

Specifies the value of custom attribute 8. The command writes it to the extensionAttribute8 attribute.

```yaml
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

Specifies the value of custom attribute 9. The command writes it to the extensionAttribute9 attribute.

```yaml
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

Specifies a delimiter string.

```yaml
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

Specifies the department. The command writes it to the department attribute.

```yaml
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

Specifies the description of the object.

```yaml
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

Specifies the display name. It can't begin or end with a space.

```yaml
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

### -EmailAddress

Specifies the email address of the object.

```yaml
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

Specifies the web page. The command writes it to the wWWHomePage attribute.

```yaml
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

Specifies the object to change. Use a distinguished name, GUID, SID, SAM account name, or name. The value can't be empty or only spaces. Include this parameter in every command.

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

### -Notes

Specifies notes. The command writes it to the info attribute.

```yaml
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

### -SimpleDisplayName

Specifies the simple display name.

```yaml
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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe a string to Identity, including by property name. Delimiter accepts pipeline input by property name.

## OUTPUTS

### System.String

The command returns status text. On success, it returns a line that begins with Status. For a group, the line ends with "Upgrade is Successful". For a user or contact, it ends with "Update is Successful". When a workflow is triggered or the update fails, the command returns lines that begin with Message and Status. It also returns error messages as text.

### System.Dynamic.ExpandoObject

After it updates a group successfully, the command also returns the group object, with names shown for values such as members and additional owners.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management or group management license is required.

## RELATED LINKS

- [Get-Object](/docs/directorymanager/11.2/managementshell/membership/getobject.md)
- [Set-User](/docs/directorymanager/11.2/managementshell/user/setuser.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Set-Contact](/docs/directorymanager/11.2/managementshell/contact/setcontact.md)
