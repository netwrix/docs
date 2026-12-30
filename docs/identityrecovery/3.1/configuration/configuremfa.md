---
title: "Configure Multi-Factor Authentication"
description: "Learn how to enable or disable multi-factor authentication for your Identity Recovery account using an authenticator app such as Google Authenticator."
sidebar_position: 25
---

# Configure Multi-Factor Authentication

You can configure multi-factor authentication (MFA) for your Identity Recovery account
to add another layer of security when signing into the application.

:::note
MFA supports only authenticator apps. As a prerequisite to enabling MFA, install
an authenticator app—such as Google Authenticator or Microsoft Authenticator—on your phone.
:::


## Enable Authenticator for MFA

![Enable MFA page](/images/identityrecovery/3.1/product/mfa_enable.png)

**Step 1 –** In the Recovery Console, click your profile icon in the top right corner of the page
and select **Manage 2FA**. The MFA page opens.

**Step 2 –** Click the **Add authenticator app** button. The Configure authenticator app page
opens and shows the instructions for setting up the app.

![Configure authenticator app page](/images/identityrecovery/3.1/product/mfa_authenticator.png)

**Step 3 –** Open the authenticator app on your phone and scan the QR code with it. The app creates
a new account for the Recovery application and displays a verification code under the account
name.

**Step 4 –** Enter this code in the Verification Code field on the Configure authenticator app page
and click **Verify**. The page displays a confirmation message on success.

The authenticator app generates a new code every 30 seconds. Each code expires after 30 seconds.

**Step 5 –** Click **Close**.

The system has enabled MFA for your account. Now you must authenticate your account using the
Authenticator app every time you sign into Identity Recovery. See the
[Sign In](/docs/identityrecovery/3.1/install/login.md#sign-in) topic for additional information.

## Disable Authenticator for MFA

![Disable MFA page](/images/identityrecovery/3.1/product/mfa_disable.png)

**Step 1 –** In the Recovery Console, click your profile icon in the top right corner of the page
and select **Manage 2FA**. The MFA page opens.

**Step 2 –** Click **Disable 2FA**. A confirmation message appears. Click **Disable 2FA** to
disable multi-factor authentication or **Cancel** to leave it enabled.

When you disable MFA, the page displays a confirmation message with an option to enable it
again.
