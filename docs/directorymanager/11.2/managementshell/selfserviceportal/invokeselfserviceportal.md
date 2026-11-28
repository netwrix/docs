---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/selfserviceportal/invokeselfserviceportal
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Invoke-SelfServicePortal
description: "Opens a page of a Self-Service portal in a browser."
keywords:
  - Invoke-SelfServicePortal
  - Self-Service portal
  - Management Shell
  - PowerShell cmdlet
unlisted: true
---

# Invoke-SelfServicePortal

## SYNOPSIS

Opens a Self-Service portal page.

## SYNTAX

### __AllParameterSets

```
Invoke-SelfServicePortal -PortalName <string> [-URL <string>]
```

## ALIASES

None.

## DESCRIPTION

Invoke-SelfServicePortal asks Windows to open a page of a Self-Service portal on the computer where you run the command. The command doesn't change any portal settings.

The command builds the address from the IIS URL of the portal, the portal name, and the value of URL. If you omit URL, it opens the root page of the portal. The pages that you can open depend on the functionality mode of the portal:

- General: the root page, myprofile, updatewizard, mygroups, and phonebook.
- GroupManagement: mygroups only.
- IdentityManagement: myprofile only.
- EntitlementManagement: phonebook only.

For a portal in GroupManagement, IdentityManagement, or EntitlementManagement mode, you must specify URL. The portal must exist and be available.

## EXAMPLES

No example is provided for this cmdlet.

## PARAMETERS

### -PortalName

The name of the portal to open. The command matches the whole name and ignores case.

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

### -URL

The portal page to open. This is a page keyword, not a full web address. Accepted values are myprofile, updatewizard, mygroups, and phonebook. The functionality mode of the portal must support the page. If you omit it, the command opens the root page of the portal, which only General mode supports.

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
- myprofile
- updatewizard
- mygroups
- phonebook
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

A message that says the URL was opened in the browser. If an error occurs while the command looks up the portal or processes the request, it writes the error message as a string.

## NOTES

The command works with the portal engine, IIS, and portal files on the computer where you run it.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/getselfserviceportal.md)
- [Get-SspInfo](/docs/directorymanager/11.2/managementshell/selfserviceportal/getsspinfo.md)
