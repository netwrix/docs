---
title: "Reset User MFA"
description: "Learn how Privilege Secure administrators reset a user's MFA from the Users & Groups page so the user must register a new authenticator at next login."
sidebar_position: 10
---

# Reset User MFA

Privilege Secure allows administrators to reset a user MFA directly from the Users page. Resetting
the user's MFA generates a TOTP secret for the user and force them to register an authenticator.
This option is only available when the Internal MFA option is enabled on the User Details page. See
[Authentication Connector Tab](/docs/privilegesecure/4.2/admin/interface/usersgroups/usergroupapplication/authenticationconnector.md) for additional
information.

**Step 1 –** Navigate to the **Policy** > **Users & Groups** page.

**Step 2 –** Select the user you want or group account.

![Reset MFA for Users and Groups Account](/images/privilegesecure/4.2/accessmanagement/admin/policy/window/usersgroups/usersgroupsresetmfa.webp)

**Step 3 –** Click the **Reset MFA** button.

![Reset MFA for Account Confermation Window](/images/privilegesecure/4.2/accessmanagement/admin/policy/window/usersgroups/usersgroupsresetmfawindow.webp)

**Step 4 –** Click the **Reset MFA** button in the confirmation window.

The user's MFA has been reset and they is prompted to register a new MFA the next time they log
in to Privilege Secure.
