---
title: "Set-PPESsprMail"
description: "Use the Set-PPESsprMail cmdlet to set password rejection email settings for all users or selected OUs and security groups in Password Policy Enforcer."
sidebar_position: 211
---

# Set-PPESsprMail

The **Set-PPESsprMail** cmdlet configures rejection emails for all users or users in selected OUs/security groups. It changes only the settings you specify. The subject and text are set per language in the policy.

**SYNTAX**

**Set-PPESsprMail** [**-AllowedOus** `<_string_>`] [**-Enable** `<_int_>`] [**-LimitedGroups** `<_string_>`] [**-RateLimitMinutes** `<_int_>`] [**-RateLimitSeconds** `<_int_>`] [`<_CommonParameters_>`]

**PARAMETERS**

**-AllowedOus** `<_string_>`

Specify the OUs whose users receive rejection emails. {/* TODO: add the accepted format */}

**-Enable** `<_int_>`

{/* TODO: describe the -Enable values */}

**-LimitedGroups** `<_string_>`

Specify the security groups whose users receive rejection emails. {/* TODO: add the accepted format */}

**-RateLimitMinutes** `<_int_>`

{/* TODO: describe -RateLimitMinutes */}

**-RateLimitSeconds** `<_int_>`

{/* TODO: describe -RateLimitSeconds */}

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLES**

PS C:\> Set-PPESsprMail -AllowedOus "Example OU" -Enable 1 -LimitedGroups "ExampleLimitedGroup" -RateLimitMinutes 1

```text
Enabled AllowedOus  RateLimitMinutes LimitedGroups
------- ----------  ---------------- -------------
   True Example OU                 1 ExampleLimitedGroup
```

PS C:\> Set-PPESsprMail -AllowedOus "Example OU" -Enable 1 -LimitedGroups "ExampleLimitedGroup" -RateLimitSeconds 60

```text
Enabled AllowedOus  RateLimitSeconds LimitedGroups
------- ----------  ---------------- -------------
   True Example OU                60 ExampleLimitedGroup
```
