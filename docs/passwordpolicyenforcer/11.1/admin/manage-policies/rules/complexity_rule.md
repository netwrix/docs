---
title: "Characters (Complexity) Rule"
description: "Configure the Password Policy Enforcer Complexity rule to reject passwords that lack characters from enough character sets, and set it as mandatory."
sidebar_position: 30
---

# Characters (Complexity) Rule

The Complexity rule rejects passwords that don't contain characters from a variety of character
sets. Using several character types can make passwords more difficult to crack.

![Character Complexity Rule](/images/passwordpolicyenforcer/11.1/administration/charcomplexity.webp)

Select the **Characters (Complexity)** checkbox to enable the Character Complexity rule.

Select the number of required character sets. Passwords are rejected if they don't contain
characters from at least the specified number of character sets.

Select the available character sets. The number of available character sets must be equal to or
greater than the number of required character sets.

Select the **Passwords must always comply with this rule** checkbox to make the Complexity rule
mandatory. Password Policy Enforcer rules are mandatory by default, but can be made optional by
changing the Reject passwords that don't comply with value in the Policy Properties page. A
mandatory rule can still be disabled when a passphrase is used. See the [Passphrase](/docs/passwordpolicyenforcer/11.1/admin/manage-policies/passphrases.md)
topic for additional information.

:::note
The Complexity rule uses custom character set definitions from the Character rules, even
if the Character rules are disabled.
:::


This default character set contains the following:

| Rule        | Default character set                                                    |
| ----------- | ------------------------------------------------------------------------ |
| Alpha Lower | Lowercase alphabetic (a-z)  |
| Alpha Upper | Uppercase alphabetic (A-Z) |
| Alpha       | Uppercase and lowercase alphabetic (a-z & A-Z) |
| Numeric     | Numerals (0-9) |
| Special     | All characters not included above                                        |
| High        | All characters above ANSI 126                                            |
| Custom      | No default characters                                                    |
