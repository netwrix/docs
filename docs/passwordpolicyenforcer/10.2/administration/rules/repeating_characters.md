---
title: "Repeating Characters Rule"
description: "Set the maximum consecutive repeating characters allowed in passwords with the Password Policy Enforcer Repeating Characters rule, and customize its messages."
sidebar_position: 160
---

# Repeating Characters Rule

The Repeating Characters rule rejects passwords that contain excessive character repetition.
Reducing character repetition can increase resistance to both brute-force and dictionary cracking
algorithms. The Repeating Characters rule isn't case sensitive, so "mypaSssSword" contains four
consecutive repeating characters (SssS).

![ppe_rules_21](/images/passwordpolicyenforcer/10.2/administration/ppe_rules_21.webp)

- Select the **Enabled** checkbox to enable the Repeating Characters rule.
- Choose the maximum number of consecutive repeating characters that passwords can contain from the
  **consecutive repeating characters** dropdown list.
- Click the **Messages** tab to customize the Password Policy Client rule inserts.
