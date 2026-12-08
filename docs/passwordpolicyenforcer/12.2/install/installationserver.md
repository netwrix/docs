---
title: "Install the Server Components"
description: "Install the Password Policy Enforcer server components with the Setup wizard or the command line."
sidebar_position: 10
---

# Install the server components

The Password Policy Enforcer (PPE) server installer includes the following components:
- **Password Policy Server (PPS)** — also known as the _PPE Service for DCs_. You typically install this component on all the domain controllers in a domain. See [Domain and Local Policies](../configuration/domain_and_local_policies.md) if your domain includes read-only domain controllers, or if you intend to enforce password policies for local user accounts.
- **[Configuration Console](../configuration/configconsole.md)** — Graphical and command-line tools to configure PPE. Install this component on any computer that you want to configure PPE from. This could be a domain controller, a management server, or your computer.
- **Mailer Service** — Sends email on behalf of PPE. You typically install it on one server in the domain.

:::note
The [components overview](../getting-started/components.md) has more information about these components, and the [system requirements](../requirements/requirements.md) list what each one needs.
:::

## Manual installation

To manually install one or more server components:

1. Run **Netwrix_PPE_Server_12.2.0.53_x64.msi**. The Setup wizard opens.

2. Click **Next**.

3. Review the End-User License Agreement, select the checkbox to accept the Agreement, then click **Next**.

4. Select one or more components to install, then click **Next**.

5. Review your selections, then click **Install**.

6. Click **Finish** when installation is complete. If the installer prompts you to restart the computer, then restart before using the installed components.

## Automated deployment

If you have many domain controllers, use a software deployment tool or [Group Policy](installationgpm.md) to automate the deployment. You can also run msiexec to install from the command line. For example, run this command with elevated permissions to silently install only the PPS component and immediately restart the computer:

 ```batch
msiexec /i Netwrix_PPE_Server_12.2.0.53_x64.msi ADDLOCAL=FeatureServerPPE /q
```

The ADDLOCAL argument tells msiexec which components to install. `ADDLOCAL=FeatureServerPPE,FeatureConsole,FeaturePPEMailerServer` installs all the server components.

In order to utilize the Windows notifications functionality, it is necessary to install the designated components on both the Server and Client end:

* Server:
   * `msiexec /i Netwrix_PPE_Server_12.2.0.53_x64.msi ADDLOCAL=FeatureWindowsNotifications /q`
* Client:
   * for AD environment users:
      * `msiexec /i Netwrix_PPE_Client_12.2.0.53_x64.msi ADDLOCAL=FeatureClient /q`
   * for hybrid AD/Entra ID environment users:
      * `msiexec /i Netwrix_PPE_Client_12.2.0.53_x64.msi ADDLOCAL=FeatureWindowsNotificationsClient /q`

:::tip
Add an exclusion for `%ProgramFiles%\Netwrix\Password Policy Enforcer\PPE.DLL` to exclude PPE from antivirus or other security software. This is optional.
:::

## Uninstalling

You can uninstall, repair, or change the installed server components from the **Installed apps** page in Windows Settings, or the **Uninstall or change a program** page in Control Panel. You can also run msiexec to uninstall from the command line. For example, run this command with elevated permissions to silently uninstall all the PPE server components without restarting the computer:

```batch
msiexec /x Netwrix_PPE_Server_12.2.0.53_x64.msi /q /norestart
```
Use the REMOVE argument to remove individual components. For example, `REMOVE=FeaturePPEMailerServer`
