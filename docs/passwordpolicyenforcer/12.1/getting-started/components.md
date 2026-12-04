---
title: "Password Policy Enforcer Components"
description: "Learn what each Password Policy Enforcer component does: the Password Policy Server, Configuration Console, Mailer Service, Password Policy Client, and PPE Web."
sidebar_position: 20
---

# Password Policy Enforcer Components

Netwrix Password Policy Enforcer (PPE) has five components. Install the server components on every domain controller, and add the optional components you need.

## Password Policy Server (PPS)

The Password Policy Server (PPS) enforces the password policy. Install it on all the domain controllers to enforce a password policy for Active Directory user accounts. You can also install the PPS on individual servers and workstations to enforce a password policy for local user accounts on those computers.

## Configuration Console

The Configuration Console configures PPE. You will typically install this on your own computer or a management server, but you can also install it on the domain controllers. The Configuration Console also includes some PowerShell cmdlets. The cmdlets are optional.

## Mailer Service

This component sends email from Password Policy Enforcer to your mail server. Although not required, this component supports several PPE features, so you'll most likely want to install it on one server in the domain.

## Password Policy Client (PPC)

The Password Policy Client shows users the password policy rules and which rules their password doesn't comply with, so they can choose a compliant password. This component is optional. You'll typically only install it on users' computers, virtual desktops, and Remote Desktop Session Hosts.

## Password Policy Enforcer Web

Password Policy Enforcer Web is an optional component that runs on Microsoft Internet Information Services (IIS). It has similar features to the Password Policy Client, but via a web interface. Use Password Policy Enforcer Web if you prefer not to install the Password Policy Client, or if you want to integrate Active Directory password changes into your own applications.

:::note
The [Similarity rule](../policies/rules/similarity_rule.md) only works when users change passwords from the [Password Policy Client](../password-policy-client/password_policy_client.md), [Password Policy Enforcer Web](../user-guide/web_overview.md), or Netwrix Password Reset.
:::

See the [system requirements](../requirements/requirements.md) for each component.
