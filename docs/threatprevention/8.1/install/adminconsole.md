---
title: "Administration Console Remote Install"
description: "Install the Netwrix Threat Prevention Administration Console on a remote workstation and copy the ca-crt.pem certificate so it can reach Enterprise Manager."
sidebar_position: 50
---

# Administration Console Remote Install

Threat Prevention supports the deployment of remote Administration Console, enabling you to install
additional consoles on standalone machines, like administrator or user workstations. In this way,
users can launch the Administration Console on their workstations, as an alternate to using it on
the Enterprise Manager server only.

To install the Administration Console on a remote machine:

**Step 1 –** From the Threat Prevention Installer package, run the server executable
(threatprevention-server-8.1.x.xxx.msi). The Netwrix Threat Prevention Server Setup wizard opens.

![Threat Prevention Server Setup wizard - Welcome page](/images/threatprevention/8.1/install/welcome.webp)

**Step 2 –** On the Welcome page, click **Next** to begin the installation. One of the following
happens:

- If the installer detects .NET Framework 4.7.2 or later version installed on the machine, it
  proceeds with the installation.
- If it doesn't detect .NET Framework 4.7.2 or later version, the wizard displays a message
  informing you to install it.

  ![.NET Framework Required](/images/threatprevention/8.1/install/netrequired.webp)

  You can either exit the wizard and install it manually or walk through the wizard until its last
  page and install it as part of the Threat Prevention installation process.

When you click Next, the End-User License Agreement page opens.

![Threat Prevention Server Setup wizard - End-User License Agreement page](/images/threatprevention/8.1/install/licenseagreement.webp)

**Step 3 –** On the End-User License Agreement page, select the **I accept the terms in the License
Agreement** checkbox and click **Next**.

![Threat Prevention Server Setup wizard - Custom Setup page](/images/threatprevention/8.1/install/customsetup_1.webp)

**Step 4 –** The Custom Setup page displays the Threat Prevention components that are available to
install.

:::note
EPE Rest Site is available if Internet Information Services (IIS) is installed on the
machine.
:::


By default, Enterprise Manager and Administration Console are selected for installation. However,
you can choose to select or deselect a component for installation.

- To select a component – Click the red cross next to a component name and select the **Entire
  feature will be installed on local hard drive** option. An icon representing a hard drive appears
  for the component.
- To deselect a component – Click the icon next to a component name and select the **Entire
  feature will be unavailable** option. A red cross appears for the component.

As you have to install the Administration Console only, deselect the Enterprise Manager and EPE Rest
Site components.

**Step 5 –** When you select the Win Console option, the page displays the location where the wizard
installs the Administration Console. By default, the wizard installs the Threat Prevention
infrastructure components to the `C:\Program Files\Netwrix\Netwrix Threat Prevention\` directory.

_(Optional)_ Click **Browse…** to change the installation location. The Change destination folder
page opens.

![Threat Prevention Server Setup wizard - Change Destination Folder page](/images/threatprevention/8.1/install/changedestinationfolder.webp)

> - Use the Look in field to select the installation folder you want.
> - When the Folder name box is set as desired, click **OK**.

The wizard returns to the Custom Setup page. You can use the **Reset** button to revert to the
default settings on the Custom Setup page. Click **Next** to proceed.

![Threat Prevention Server Setup wizard - Enterprise Manager Location Information page](/images/threatprevention/8.1/install/emlocationforremoteconsole.webp)

**Step 6 –** On the Enterprise Manager Location Information page, the host name or IP address for
the Enterprise Manager server is pre-populated. Enter the ports for the Enterprise Manager service
to communicate with the other Threat Prevention components.

- Enterprise Manager port for Console and PowerShell API Communications – 3740

:::note
As a requirement for using custom managed certificates, you must provide the Enterprise
Manager server DNS name, hostname, or FQDN (instead of the IP address) when installing the
following:
:::


- Threat Prevention server
- Remote instance of the Administration Console
- Agent

See the
[Administration Console and Agent Not Communicating with the Enterprise Manager ](/docs/threatprevention/8.1/troubleshooting/enterprisemanagercommunication.md)topics
for additional information.

Checking the **Create Windows Firewall Rules** box automatically sets the Windows firewall rules
needed to open these ports on the server during the installation process. If you use a third party
firewall, uncheck this option and manually create the necessary firewall rules. See the
[Firewall Ports](/docs/threatprevention/8.1/requirements/ports.md) topic for additional information.

After you configure the settings, click **Next**.

![Threat Prevention Server Setup wizard - Ready to Install page](/images/threatprevention/8.1/install/readytoinstall.webp)

**Step 7 –** On the Ready to Install Netwrix Threat Prevention Server page, click **Install**. When
it finishes, the Completed the Netwrix Threat Prevention Server Setup Wizard page opens.

![Threat Prevention Server Setup wizard – Completed page](/images/threatprevention/8.1/install/complete.webp)

If .NET Framework 4.7.2 isn't installed, the Completed the Netwrix Threat Prevention Server Setup
Wizard page displays the **Run .NET installation package** checkbox. Check it and click **Finish**
to install it.

![Option to install .Net Framework on Complete page](/images/threatprevention/8.1/install/installnet.webp)

You can also choose to skip the built-in download of .NET Framework 4.7.2 and install it manually.

**Step 8 –** Click Finish on the Completed the Netwrix Threat Prevention Server Setup Wizard page.

![Threat Prevention Admin Console desktop icon](/images/threatprevention/8.1/install/winconsoleicon.webp)

The wizard has installed the Administration Console, and the Windows Console icon is now on the desktop.

**Step 9 –** To enable the remote Administration Console to communicate with the Enterprise Manager,
you must manually copy the ca-crt.pem file from the CertsInfo folder on the Threat Prevention server
to the CertsInfo folder on the machine where you installed the Administration Console:

CertsInfo folder path on the Threat Prevention server:

`...\Netwrix\Netwrix Threat Prevention\SIEnterpriseManager\CertsInfo\`

CertsInfo folder path on the remote Administration Console machine:

`…\Netwrix\Netwrix Threat Prevention\SIWinConsole\CertsInfo\`

:::warning
Never copy all files from the Certsinfo folder on the server to a machine where the
Enterprise Manager isn't installed. Doing so exposes the Enterprise Manager private keys, which
undermines security.
:::


You can now launch the remote Administration Console.
