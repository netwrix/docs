---
title: "Enterprise Password Enforcer"
description: "Learn how Threat Prevention blocks breached and well-known passwords, explains failed changes to users, and supports Entra ID writeback."
sidebar_position: 20
---

# Enterprise Password Enforcer

Attackers often use dictionaries of previously breached passwords or knowledge of well-known
passwords to compromise accounts. To mitigate this risk and the likelihood of generic or known
passwords used in organizations, Threat Prevention Enterprise Password Enforcer (EPE) proactively
prevents their usage when users set passwords (even when they meet complexity requirements).

The zip file for Threat Prevention installation includes an optional module, EPE User Feedback. It
provides feedback to end users on the Windows login screen for why Threat Prevention rejected their
pending password change. It lists the failed complexity requirements set up in the Password
Rules policy (see the
[Password Rules Filter](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/passwordenforcement/passwordenforcement.md#password-rules-filter) of
the Password Enforcement event type). The user can use this information to create a new password
that passes the complexity requirements of the organization.

You can choose a method to deploy the EPE User Feedback module; however, Netwrix suggests logon
scripts for deploying this zero configuration msi. Before deploying the EPE User Feedback
module, you must select the Enable EPE User Feedback Module checkbox in the
[EPE Settings Window](/docs/threatprevention/8.1/configuration/epesettings.md). See the
[EPE User Feedback Module](/docs/threatprevention/8.1/install/epeuserfeedback.md) topic for additional information.

:::note
The Password Enforcement module is available under all licenses for monitoring weak
passwords. However, you need the Enterprise Password Enforcer solution license to block weak
passwords.
:::


The following event type is available for Enterprise Password Enforcer:

- [Password Enforcement Event Type](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/passwordenforcement/passwordenforcement.md)

## Enforce Password Reset with Microsoft Entra ID Password Writeback

You can use Threat Preventionto enforce password policies for passwords reset from Microsoft Entra
ID and O365 by enabling password writeback in Microsoft Entra ID. See the
[How does self-service password reset writeback work in Microsoft Entra ID?](https://docs.microsoft.com/en-us/azure/active-directory/authentication/concept-sspr-writeback)
Microsoft knowledge base article for additional information on password writeback in Microsoft Entra
ID. Password writeback sends all new passwords from Microsoft Entra ID to an available, on-premises
domain controller to check with Threat Prevention. This happens while the user is resetting their
password. See the
[Tutorial: Enable Microsoft Entra self-service password reset writeback to an on-premises environment](https://docs.microsoft.com/en-us/azure/active-directory/authentication/tutorial-enable-sspr-writeback)
and
[How it works: Microsoft Entra self-service password reset](https://docs.microsoft.com/en-us/azure/active-directory/authentication/concept-sspr-howitworks#how-it-works-microsoft-entra-self-service-password-reset) Microsoft
knowledge base articles for additional information on password writeback for Microsoft Entra ID.
