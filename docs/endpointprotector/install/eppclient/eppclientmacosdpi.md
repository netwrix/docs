---
title: "Install the EPP Client on macOS with DPI and VPN"
description: "Install the Endpoint Protector Client on macOS when Deep Packet Inspection and VPN Traffic Intercept are active."
sidebar_position: 20
---

# Install the EPP Client on macOS with DPI and VPN

To install on macOS with Deep Packet Inspection and VPN Traffic Intercept active, complete the following steps:

**Step 1 –** Open the Endpoint Protector Server.

**Step 2 –** Go to the **System configuration** section, select **Client Software** and then download
the macOS EPP Client.

**Step 3 –** Decompress the downloaded file.

![Installation on macOS with Deep Packet Inspection and VPN Traffic Intercept Active](../../admin/systemconfiguration/ClientSoftwarePage.webp)

**Step 4 –** Open the **.pkg** file, follow the installation steps, and grant the requested
permissions.

**Step 5 –** After the installation is complete, go to **System Preferences** > **Security &
Privacy** > **Privacy tab** > **Full Disk Access**. Search for Endpoint Protector Client, select the
checkbox, and then **save** the changes.

![Grant permission to the Endpoint Protector Client](eppagentpermisions.webp)

**Step 6 –** Open the Endpoint Protector Server and activate Deep Packet Inspection by navigating to
**Device Control** > **Users/Computer/Group/Global Settings** > **Manage Settings** > **Endpoint
Protector Client** > **Deep Packet Inspection**.

![Activating Deep Packet Inspection](../../admin/systemconfiguration/dpion.webp)

:::note
To learn about Deep Packet Inspection and its configurable options, see the [documentation section for DPI](/docs/endpointprotector/configuration/cap_module/deeppacket.md).
:::

**Step 7 –** Go to the **System Configuration** section, then **System Settings** > **Deep Packet
Inspection Certificate**, and download the **CA Certificate**.

![Download the Client CA Certificates](../../admin/dpicertificate.webp)

**Step 8 –** Open the **Keychain Access** application from your macOS and select **System**.

![Open the Keychain Access application from your macOS and select System](../../admin/keychainaccess.webp)

**Step 9 –** Decompress the downloaded **ClientCerts** file.

**Step 10 –** Select **cacert.pem** file and drag and drop it on **System > Keychain Access**.

![Select cacert.pem file and drag and drop it on Keychain Access, System](../../admin/clientcerts.webp)

**Step 11 –** Double-click the **X** on the newly added certificate and on the Trust section, select
**Always Trust**.

![On the newly added certificate and on the Trust section, select Always Trust.](../../admin/keychainaccesstwo.webp)

**Step 12 –** **Save** the changes.

**Step 13 –** Activate **Intercept VPN Traffic**.

**Step 14 –** Select one option for **EPP behavior when network extension is disabled**.

- Temporarily Disable Deep Packet Inspection – this option temporarily disables Deep Packet
  Inspection
- Block Internet Access – this option ends the Internet connection until the end user approves
  the Endpoint Protector Proxy Configuration after restarting the computer.

![Activate Intercept VPN Traffic](../../admin/systemconfiguration/interceptvpntraffic.webp)

**Step 15 –** **Save** the changes.

**Step 16 –** The following pop-up displays, informing the end user that macOS blocked a System
Extension and that the user must allow it.

![System Extension is blocked and needs to be allowed](../../admin/systemextensionblocked.webp)

**Step 17 –** Go to **System Preferences** > **Security and Privacy** > select the **General tab**
and **allow** the Endpoint Protector Client Extension.

![select the General tab and allow the Endpoint Protector Client Extension](../../admin/generaltabios.webp)

**Step 18 –** **Allow** the Endpoint Protector Proxy Configuration from the pop-up window.

![proxypop-up](../../admin/proxypop-up.webp)

The macOS Endpoint Protector Client installation is now complete.

### Verify the network extension

If a Deep Packet Inspection policy or a DPI domain deny list reached the Mac but websites still load, the macOS network extension that DPI depends on might not be approved yet. Without it, DPI doesn't intercept the traffic.

**Step 1 –** Open **Terminal** and run `systemextensionsctl list`. The Endpoint Protector extension (`com.cososys.eppclient`) must show **activated enabled**. The state **activated waiting for user** means that macOS is still waiting for the approval.

**Step 2 –** On newer macOS versions, go to **System Settings** > **General** > **Login Items & Extensions** > **Network Extensions**, and allow the Endpoint Protector transparent proxy. Enter the administrator credentials if prompted. On older versions, follow Steps 17 and 18.

**Step 3 –** Run `systemextensionsctl list` again to confirm the state, and then test in the browser.

:::tip
A DPI domain deny list entry blocks only that domain. To block its subdomains as well, add an entry with a wildcard, for example `*.example.com`.
:::

:::note
If EPPNotifier isn't visible or notifications don't display after you install or
upgrade the Endpoint Protector Client on macOS, restart your machine. If you install and then uninstall the Endpoint Protector Client on
macOS, you may still see EPPNotifier in the Notification settings. To remove it from the list,
right-click and select "Reset notifications."
:::

## Uninstall the EPP Client on macOS

To uninstall the EPP Client from a Mac, run the `remove-epp` executable from the EPP Client installation kit.

**Step 1 –** Open **Terminal** and go to the installation kit folder.

**Step 2 –** Run `sudo ./remove-epp`.

**Step 3 –** Enter your administrator password when prompted. If an uninstall protection password is set, enter it when prompted. For more information, see [Security Password for Uninstall Protection](/docs/endpointprotector/admin/systemconfiguration/systemsecurity.md#security-password-for-uninstall-protection).

The uninstaller reports the uninstall to the EPP Server, stops the EPP Client, and removes its components, including its system extension.

:::note
Installation kits for older EPP Client versions contain `remove-epp.command` instead of `remove-epp`. Run it the same way. If you don't have the installation kit, contact Netwrix Support.
:::
