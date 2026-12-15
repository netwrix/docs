---
title: "First and Last Character Rules"
description: "Configure Password Policy Enforcer First and Last Character rules to reject passwords that begin or end with unacceptable character sets."
sidebar_position: 120
---

# First and Last Character Rules

The First and Last Character rules reject passwords that don't begin or end with an appropriate
character. These rules are typically used to ensure password compatibility with other systems.

|                                                                                                                           |                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| ![ppe_rules_15](/images/passwordpolicyenforcer/10.2/administration/ppe_rules_15.webp) | ![ppe_rules_16](/images/passwordpolicyenforcer/10.2/administration/ppe_rules_16.webp) |

Select the **Enabled** checkbox to enable the First or Last Character rule.

Select the **begin** (First Character rule) or **end** (Last Character rule) option if you want to
specify the **acceptable** character sets.

Select the **not begin** (First Character rule) or **not end** (Last Character rule) option if you
want to specify the **unacceptable** character.

Choose one or more character sets by selecting the check boxes beside the character set names.

:::note
Click the Messages tab to customize the Password Policy Client rule inserts. The First and
Last Character rules use custom character set definitions from the Character rules, even if the
Character rules are disabled.

:::
