---
title: "Using Password Reset with Password Policy Enforcer"
description: "Learn how Password Reset integrates with Password Policy Enforcer to show users the password policy and rejection messages when they choose a new password."
sidebar_position: 1
---

# Using Password Reset with Password Policy Enforcer

Password Policy Enforcer is a configurable password filter that enforces granular password policies
with many advanced features. Password Policy Enforcer helps to secure your network by ensuring that
users choose strong passwords.

![using_npr_with_password_policy](/images/passwordreset/3.3/evaluation/using_npr_with_password_policy.webp)

Password Reset can integrate with Password Policy Enforcer to help users choose a compliant
password. Password Reset displays the Password Policy Enforcer password policy message when a user
is prompted for their new password, and the Password Policy Enforcer rejection message if the new
password doesn't comply with the password policy.

![using_npr_with_password_policy_1](/images/passwordreset/3.3/evaluation/using_npr_with_password_policy_1.webp)

Select the **Password Policy Enforcer integration** checkbox in the General tab of the Password
Reset Configuration Console if you have installed and configured Password Policy Enforcer. See the
[Password Policy Enforcer documentation](pathname:///docs/passwordpolicyenforcer/12_1/) to install and configure Password Policy Enforcer if you aren't using it.

A Password Reset license doesn't include a Password Policy Enforcer license. See the Password Policy Enforcer documentation for additional information.
