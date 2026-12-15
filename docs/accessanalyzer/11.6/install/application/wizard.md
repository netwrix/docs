---
title: "Enterprise Auditor Core Installation"
description: "Follow the Enterprise Auditor Setup Wizard steps to install the Enterprise Auditor Console, from saving the license file to choosing a destination folder."
sidebar_position: 20
---

# Enterprise Auditor Core Installation

Save the organization’s Enterprise Auditor license key, received from your Netwrix Sales
Representative, to the server where you'll install Enterprise Auditor. Then, to
install Enterprise Auditor:

:::note
The process explained in this topic assumes that both the downloaded binary and the
license (.lic) file are located on the server which will become the Enterprise Auditor Console.
:::


:::warning
If User Account Control (UAC) is enabled on the server, ensure that you run the installation
package in Administrative/privilege mode.
:::


**Step 1 –** Run the **Netwrixaccessanalyzer.exe** executable to open the Enterprise Auditor
Setup Wizard.

![Setup Wizard Welcome page](/images/accessanalyzer/11.6/install/application/welcome.webp)

**Step 2 –** On the Welcome page, click **Next** to begin the installation.

![ End User License Agreement](/images/accessanalyzer/11.6/install/application/eula.webp)

**Step 3 –** On the End-User License Agreement page, read the End User License Agreement, then check
the **I accept the terms in the License Agreement** box and click **Next**.

![Destinations Folder page](/images/accessanalyzer/11.6/install/application/destination.webp)

**Step 4 –** On the Destination Folder page, click **Change** to select the folder location to
install Enterprise Auditor. The default destination folder is
`C:\Program Files (x86)\STEALTHbits\StealthAUDIT\`. Click **Next** to continue.

|                                                                                                         |     |                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------- | --- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| ![License File page](/images/accessanalyzer/11.6/install/application/license.webp) |     | ![License File page with mapped file](/images/accessanalyzer/11.6/install/application/licensemapped.webp) |
| Default License File Page                                                                               |     | Mapped License File                                                                                                                       |

**Step 5 –** On the License File page, click **Browse** and navigate to your **StealthAUDIT.lic**
file. When the path to the file is visible in the textbox, click **Next**.

:::note
You must store the license file on the Enterprise Auditor Console server before the
installation begins.
:::


![License Features page](/images/accessanalyzer/11.6/install/application/licensefeatures.webp)

**Step 6 –** The License Features page displays a list of all features covered by the imported
license. It also displays the name of the organization which owns the license, the expiration date,
and the host limit. These are the features that Enterprise Auditor will install. Click **Next**.

![Ready to install Netwrix Access Governance page](/images/accessanalyzer/11.6/install/application/ready.webp)

**Step 7 –** On the Ready to install Enterprise Auditor page, click **Install** to begin the
installation.

![Setup Wizard Completed page](/images/accessanalyzer/11.6/install/application/completed.webp)

**Step 8 –** When the installation has completed, click **Finish** to exit the wizard.

You have now installed the Enterprise Auditor Console, and the installer has created two desktop
icons: Enterprise Auditor and Published Reports. Launch the Enterprise Auditor application to complete the
initial configuration.
