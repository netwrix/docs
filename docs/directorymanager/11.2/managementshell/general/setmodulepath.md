---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/setmodulepath
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-ModulePath
description: "Sets the service URLs for the Management Shell session from the appsettings.json file in a folder that you specify."
keywords:
  - Set-ModulePath
  - appsettings.json
  - data service URL
  - security service URL
  - Directory Manager PowerShell
---

# Set-ModulePath

## SYNOPSIS

Sets the service URLs that the Management Shell session uses from the appsettings.json file in a folder.

## SYNTAX

### __AllParameterSets

```
Set-ModulePath [-ModulePath <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Set-ModulePath overwrites the data service URL and the security service URL of the current Management Shell session. It reads the DataServiceUrl and Authority values from the appsettings.json file in the folder that you specify. The command doesn't change the file or any data in the identity store.

The session remembers the folder. If you run the command again without ModulePath, it reads the file in the same folder again. If no folder has been set in the session, specify ModulePath.

The Management Shell Core startup script runs this command with its own folder after it imports the module and before it connects to an identity store.

## EXAMPLES

### Example 1: Set the module folder

This example reads the service URLs from the appsettings.json file in a sample module folder.

```powershell
Set-ModulePath -ModulePath "C:\ManagementShell"
```

### Example 2: Read the same file again

This example reads the service URLs again from the folder that you set earlier in the session.

```powershell
Set-ModulePath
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

### -ModulePath

Specifies the folder that contains the appsettings.json file. Specify the folder, not the file. Required if no folder has been set in the session.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- Path
ParameterSets:
- Name: (All)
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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### None

This cmdlet returns no output.

## NOTES

The folder must contain an appsettings.json file.

## RELATED LINKS

- [Connect-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystoreconnection/connectidentitystore.md)

