---
title: "Get-PPESsprMail"
description: "Use the Get-PPESsprMail cmdlet to get the password rejection email settings for selected AD OUs in Password Policy Enforcer (PPE)."
sidebar_position: 141
---

# Get-PPESsprMail

The **Get-PPESsprMail** cmdlet returns the rejection email settings for users in the selected AD OUs.

**SYNTAX**

**Get-PPESsprMail** [`<_CommonParameters_>`]

**PARAMETERS**

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLE**

PS C:\> Get-PPESsprMail

```text
Enabled    AllowedOus                RateLimitSeconds LimitedGroups
-------    ----------                ---------------- -------------
True/False OU=ExampleOU,DC=ExampleDC
```
