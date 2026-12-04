---
title: "Get-PPEServerVersion"
description: "Use the Get-PPEServerVersion cmdlet to return the Password Policy Enforcer server version, with the -DC parameter to target a domain controller or -Local."
sidebar_position: 140
---

# Get-PPEServerVersion

The **Get-PPEServerVersion** cmdlet returns the Password Policy Enforcer server version.

**SYNTAX**

**Get-PPEServerVersion** [__-DC__] `<_string_>`] [`<_CommonParameters_>`]

**PARAMETERS**

**-DC** `<_string_>`

Name of the domain controller running the PPE Server. If you don't specify one, PPE uses the current
domain controller.

**-Local** `<_SwitchParameter_>`

Connect to PPE Server installed locally. Can also use **-L** or **-l**.

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLE**

PS C:\> Get-PPEServerVersion -DC NT-DC03.NWXTECH.COM

**Version: 12.0.0.78**
