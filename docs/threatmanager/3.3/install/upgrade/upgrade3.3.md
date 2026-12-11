---
title: "Upgrade Threat Manager from 3.2 to 3.3"
description: "Upgrade Netwrix Threat Manager 3.2 to 3.3 by updating PostgreSQL and running the installer, then optionally move to PostgreSQL 18."
sidebar_position: 40
---

# Upgrade Threat Manager from 3.2 to 3.3

:::note
Threat Manager 3.3 requires new Microsoft Entra ID application permissions. After upgrading,
update the credential used for Entra ID Sync. See
[Application Permissions for Entra ID Sync](/docs/threatmanager/3.3/requirements/permissions/entraidsync.md)
for the full permissions list.
:::

The upgrade process from Threat Manager 3.2 to 3.3 involves the following steps:

- Upgrade PostgreSQL

- Install Threat Manager 3.3

- (Optional) Upgrade PostgreSQL 14 to PostgreSQL 18

For instructions on migrating the Threat Manager database from PostgreSQL 14 to PostgreSQL 18,
see the [Upgrade PostgreSQL 14 to 18](/docs/threatmanager/3.3/migration/upgrade_pg14_to_pg18.md) topic.

## Upgrade PostgreSQL

To upgrade from PostgreSQL 14.13.x to 14.20.x:

**Step 1 –** Run `Netwrix_Setup.exe` as an administrator. The Netwrix Setup Launcher window is
displayed.

![Netwrix Threat Manager Setup window](/images/threatmanager/3.3/intsall/upgrade/setup-launcher.webp)

**Step 2 –**  Click **PostgreSQL Setup** to upgrade the PostgreSQL version. The Netwrix PostgreSQL Setup wizard opens.

![Netwrix PostgreSQL Setup wizard](/images/threatmanager/3.3/intsall/upgrade/postgres-initial.webp)

**Step 3 –**  Click **PostgreSQL Setup** to upgrade the PostgreSQL version. The Netwrix PostgreSQL Setup wizard opens.

![Netwrix PostgreSQL Setup wizard on the EULA page](/images/threatmanager/3.3/intsall/upgrade/postgres-eula.webp)

**Step 4 –** Read the End User License Agreement and select the checkbox to accept the license agreement. Click Next.

**Step 5 –** The installation begins and the installer displays a Setup Progress window. Click Exit
when the installation is successful to close the wizard.

PostgreSQL has been upgraded.

:::note
If you have any antivirus or Endpoint Detection and Response (EDR) software installed on
your machine, ensure you have excluded all of the files from the following directories from all
antivirus scans:
:::


- \Program Files\Stealthbits\PostgreSQL14
- \ProgramData\Stealthbits\PostgreSQL14
- \Program Files\Stealthbits\StealthDEFEND

PostgreSQL may fail to start or behave unexpectedly when monitored by any tool.

## Install Threat Manager 3.3

**Step 1 –** Click the Netwrix Threat Manager **Setup** button on the Netwrix Threat Manager setup
window. The following window is displayed:

![Install Threat Manager 3.3 Page](/images/threatmanager/3.3/intsall/upgrade/ntm-initial.webp)

**Step 2 –** Click **Install**.

![Install Netwrix Threat Manager 3.3 page](/images/threatmanager/3.3/intsall/upgrade/ntm-eula.webp)

**Step 3 –** Review and accept the licensing agreement on the End User License Agreement page, and
then click **Next**.

![Threat Manager 3.3 Default Setup Folder](/images/threatmanager/3.3/intsall/upgrade/ntm-location.webp)

**Step 4 –** By default, the installation directory is set to:

**C:\Program Files\STEALTHbits\StealthDEFEND\**

Enter a new path or use the Browse button to modify as desired. Click **Next**.

![Connect to a Threat Manager Database page](/images/threatmanager/3.3/intsall/upgrade/ntm-db.webp)

**Step 5 –** On the database page, ensure the host and port are set correctly.

:::note
If installing on the same server where the PostgreSQL database application was installed,
this information will be accurate by default. The default database name is stealthdefend; however,
it can be modified as desired.
:::


**Step 6 –** Click **Test** to validate the connection information.

**Step 7 –** After successful validation, click **Next**.

![Firewall Rules Page of Threat Manager Installation wizard](/images/threatmanager/3.3/intsall/upgrade/ntm-opts.webp)

**Step 8 –** By default, the installer will Create Inbound Windows Firewall Rules. Deselect the
checkbox if you don't want the installer to automatically create these rules, because you have
already created them. The installer will also by default install AD and Entra PowerShell modules. Click **Next**.

![Threat Manager Installation Progress page](/images/threatmanager/3.3/intsall/upgrade/ntm-progress.webp)

**Step 9 –** The installation process will begin and the Setup wizard will display the progress.

![Threat Manager 3.3 Installed Successfully page](/images/threatmanager/3.3/intsall/upgrade/ntm-success.webp)

**Step 10 –** Click **Exit** when the installation completes successfully. The Netwrix Threat
Manager Setup wizard closes.

**Step 11 –** Now that both components have been installed, close the Netwrix Threat Manager Setup
Launcher.

Threat Manager 3.3 is now installed, and the database has been upgraded.

:::info
After successfully upgrading to the latest Threat Manager version, clear your
browser cache for better performance and user experience.

:::

## Upgrade PostgreSQL 14 to PostgreSQL 18 (Optional)

PostgreSQL 14 reaches end-of-life on November 12, 2026. After upgrading to Threat Manager 3.3, you
may optionally migrate your database to PostgreSQL 18. See the
[Upgrade PostgreSQL 14 to 18](/docs/threatmanager/3.3/migration/upgrade_pg14_to_pg18.md) topic for
full instructions.
