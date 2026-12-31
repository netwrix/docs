---
title: "Log into the Recovery Console"
description: "Learn how to open the Identity Recovery Recovery Console locally or remotely, sign in with Domain\\Username credentials, and verify with MFA."
sidebar_position: 40
---

# Log into the Recovery Console

When Identity Recovery is installed, the following icon is displayed on the desktop.

![Recovery Desktop Icon](/images/identityrecovery/3.1/product/shortcut.png)

## Access the Recovery Console Locally

Administrator and non-administrator users can access the Recovery Console on the Identity Recovery server using either of the following methods:

- Click the desktop icon
- Type `http://localhost:3005` in a web browser and press Enter

:::note
If the port number and web protocol was changed from default during the installation
process, use the port and protocol configured from the install.
:::


## Access the Recovery Console Remotely

To access the Recovery Console remotely, open a web browser. Enter the host name or IP address of
the Identity Recovery application server followed by web port number into the address bar. For example:

- http://[ServerName]:3005

:::note
If the port number and web protocol was changed from default during the installation
process, use the port and protocol configured from the install.
:::


## Sign In

On [First Launch](/docs/identityrecovery/3.1/install/firstlaunch.md) of the Recovery Console, the administrator must add users who can sign into the application and use it.

**Step 1 –** Launch the Recovery Console.

:::note
The URL may need to be added to the browser's list of trusted sites.
:::


![Recovery for Active Directory - Login page](/images/identityrecovery/3.1/product/login.png)

**Step 2 –** Enter your credentials in the Username and Password fields. The format of the username
depends on whether the Identity Recovery server is joined to a domain:

- Domain-joined server – Enter the username in the `Domain\Username` format.
- Server not joined to a domain – Enter the name of a local Windows account on the Identity Recovery
  server. Identity Recovery checks the credentials against the local account database.

**Step 3 –** Click Log in.

If you have enabled multi-factor authentication (MFA) for your account, the following is displayed:

![MFA at Login](/images/identityrecovery/3.1/install/loginmfa.webp)

**Step 4 –** Launch the Authenticator app on your phone to get the verification code generated for
the Recovery application account.

**Step 5 –** Enter the code in the Authentication code field and click **Verify**.

The Recovery Console opens.

## Account Lockout

Identity Recovery locks an account after repeated failed sign-in attempts. By default, the account is locked after 3 failed attempts and stays locked for 5 minutes. The Recovery Console then displays the Lockout page with the message "This account has been locked out." and the number of minutes to wait. Each sign-in attempt that you make while the account is locked restarts the wait.

To change the thresholds, add the following keys at the top level of the `appsettings.json` file in the `Web` folder of the Identity Recovery installation directory:

| Key | Description | Default |
| --- | --- | --- |
| `NumberOfAllowedAttempts` | The number of failed sign-in attempts that locks the account | 3 |
| `LockoutTimeInMinutes` | The number of minutes the account stays locked | 5 |

If a key is missing, zero, or negative, Identity Recovery uses the default value. For example, to lock an account for 15 minutes after 5 failed attempts, add these keys:

```json
"NumberOfAllowedAttempts": 5,
"LockoutTimeInMinutes": 15
```

Save the file, then restart the **Netwrix Recovery Web Console** service to apply the change.

## Change the Web Console Host, Port, or Protocol

To change the address of the Recovery Console after installation, see [Edit Web Console Settings After Installation](/docs/identityrecovery/3.1/install/application.md#edit-web-console-settings-after-installation).
